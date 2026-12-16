/**
 * As contas do clube, lidas da folha de cálculo "Contas do clube" no Drive.
 *
 * A primeira folha tem uma linha de cabeçalho e uma linha por categoria:
 *
 *   Ano  | Tipo    | Categoria        | Valor    | Estado
 *   2026 | Receita | Apoios públicos  | 11593,70 | Provisório
 *   2026 | Despesa | Obras nos botes  | 13630,00 | Provisório
 *
 * - Tipo: "Receita" ou "Despesa".
 * - Valor: em euros, positivo, com ou sem casas decimais e símbolo €.
 * - Estado: "Aprovado" (contas aprovadas em Assembleia Geral),
 *   "Provisório" (o ano ainda a decorrer ou por aprovar) ou "Orçamento".
 *   Se um ano tiver estados diferentes, vale o menos definitivo.
 *
 * - Nota (opcional): uma frase que o site mostra junto das contas desse
 *   ano, por exemplo o que falta receber ou pagar. Pode ir numa linha só
 *   com o ano e a nota.
 *
 * As colunas encontram-se pelo nome do cabeçalho, por isso a ordem não
 * importa e pode haver colunas a mais, que o site ignora. Linhas incompletas ou com valores que não se percebem são
 * ignoradas e avisadas no registo do servidor.
 *
 * Sem DRIVE_FOLHA_CONTAS, não há contas: a página mostra que estão por
 * publicar. Não há números de exemplo, para nunca se confundirem com os
 * verdadeiros.
 */

import "server-only";
import { driveConfigurado, exportarCsv, lerDoDrive } from "./drive";

export type Estado = "Aprovado" | "Provisório" | "Orçamento";

export type LinhaDeContas = {
  ano: number;
  tipo: "Receita" | "Despesa";
  categoria: string;
  /** Em cêntimos, para as somas darem certo. */
  centimos: number;
};

export type ContasDoAno = {
  ano: number;
  estado: Estado;
  receitas: { categoria: string; centimos: number }[];
  despesas: { categoria: string; centimos: number }[];
  /** As notas da coluna Nota desse ano, sem repetidas. */
  notas: string[];
};

export type Contas = {
  /** Do ano mais recente para o mais antigo. */
  anos: ContasDoAno[];
  /** Endereço da folha, para quem quiser ver os números na origem. */
  folha?: string;
};

const normalizar = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();

/**
 * CSV como o Google o exporta: vírgulas, aspas e aspas duplicadas. Com
 * outro `separador`, lê também os ficheiros de ponto e vírgula.
 */
export function lerCsv(texto: string, separador = ","): string[][] {
  const linhas: string[][] = [];
  let linha: string[] = [];
  let campo = "";
  let entreAspas = false;

  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (entreAspas) {
      if (c === '"' && texto[i + 1] === '"') {
        campo += '"';
        i++;
      } else if (c === '"') entreAspas = false;
      else campo += c;
    } else if (c === '"') entreAspas = true;
    else if (c === separador) {
      linha.push(campo);
      campo = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && texto[i + 1] === "\n") i++;
      linha.push(campo);
      linhas.push(linha);
      linha = [];
      campo = "";
    } else campo += c;
  }
  if (campo || linha.length) {
    linha.push(campo);
    linhas.push(linha);
  }
  return linhas.filter((l) => l.some((c) => c.trim()));
}

/**
 * "4.060,00 €", "4060,00", "4,060.00" ou "4060" → 406000 cêntimos. Com os
 * dois separadores, o último é o decimal; só com um, é decimal se tiver
 * uma ou duas casas a seguir.
 */
export function lerValor(texto: string): number | null {
  const limpo = texto.replace(/[€\s ]/g, "").replace(/^\+/, "");
  if (!/^-?[\d.,]+$/.test(limpo)) return null;

  const ultimaVirgula = limpo.lastIndexOf(",");
  const ultimoPonto = limpo.lastIndexOf(".");
  let normal: string;

  if (ultimaVirgula >= 0 && ultimoPonto >= 0) {
    const decimal = ultimaVirgula > ultimoPonto ? "," : ".";
    const milhares = decimal === "," ? "." : ",";
    normal = limpo.split(milhares).join("").replace(decimal, ".");
  } else if (ultimaVirgula >= 0 || ultimoPonto >= 0) {
    const sep = ultimaVirgula >= 0 ? "," : ".";
    const partes = limpo.split(sep);
    const ultima = partes[partes.length - 1];
    normal =
      partes.length === 2 && ultima.length <= 2
        ? partes.join(".")
        : partes.join("");
  } else normal = limpo;

  const n = Number(normal);
  return Number.isFinite(n) ? Math.round(n * 100) : null;
}

function lerEstado(texto: string): Estado | null {
  const t = normalizar(texto);
  if (t.startsWith("aprov")) return "Aprovado";
  if (t.startsWith("provis")) return "Provisório";
  if (t.startsWith("orcament")) return "Orçamento";
  return null;
}

const ordemDosEstados: Estado[] = ["Orçamento", "Provisório", "Aprovado"];

/** Agrupa as linhas da folha por ano, já somadas por categoria. */
export function interpretarContas(texto: string): ContasDoAno[] {
  const [cabecalho, ...linhas] = lerCsv(texto);
  if (!cabecalho) return [];

  const coluna = (...nomes: string[]) =>
    cabecalho.findIndex((c) => nomes.includes(normalizar(c)));
  const iAno = coluna("ano");
  const iTipo = coluna("tipo");
  const iCategoria = coluna("categoria", "rubrica");
  const iValor = coluna("valor", "montante", "valor (eur)", "valor (€)");
  const iEstado = coluna("estado");
  const iNota = coluna("nota", "notas", "observacoes", "observacao");
  if ([iAno, iTipo, iCategoria, iValor].some((i) => i < 0)) {
    console.warn(
      "[contas] a folha precisa das colunas Ano, Tipo, Categoria e Valor:",
      cabecalho,
    );
    return [];
  }

  const porAno = new Map<
    number,
    {
      estado: Estado;
      receitas: Map<string, number>;
      despesas: Map<string, number>;
      notas: Set<string>;
    }
  >();

  const doAno = (ano: number, estado: Estado) => {
    let d = porAno.get(ano);
    if (!d) {
      d = {
        estado,
        receitas: new Map(),
        despesas: new Map(),
        notas: new Set(),
      };
      porAno.set(ano, d);
    }
    if (ordemDosEstados.indexOf(estado) < ordemDosEstados.indexOf(d.estado))
      d.estado = estado;
    return d;
  };
  const anoValido = (ano: number) =>
    Number.isInteger(ano) && ano >= 1990 && ano <= 2100;

  for (const [n, l] of linhas.entries()) {
    const ano = Number(l[iAno]?.trim());
    const tipo = normalizar(l[iTipo] ?? "");
    const categoria = (l[iCategoria] ?? "").trim();
    const centimos = lerValor(l[iValor] ?? "");
    const estado =
      (iEstado >= 0 ? lerEstado(l[iEstado] ?? "") : null) ?? "Provisório";

    const nota = iNota >= 0 ? (l[iNota] ?? "").trim() : "";

    // Uma linha só com o ano e a nota.
    if (nota && anoValido(ano) && !tipo && !categoria && !l[iValor]?.trim()) {
      doAno(ano, estado).notas.add(nota);
      continue;
    }

    const receita = tipo.startsWith("rec");
    const despesa = tipo.startsWith("desp");
    if (
      !anoValido(ano) ||
      (!receita && !despesa) ||
      !categoria ||
      centimos === null ||
      centimos < 0
    ) {
      console.warn(`[contas] linha ${n + 2} ignorada:`, l);
      continue;
    }

    const d = doAno(ano, estado);
    if (nota) d.notas.add(nota);
    const mapa = receita ? d.receitas : d.despesas;
    mapa.set(categoria, (mapa.get(categoria) ?? 0) + centimos);
  }

  const ordenar = (m: Map<string, number>) =>
    [...m]
      .map(([categoria, centimos]) => ({ categoria, centimos }))
      .filter((c) => c.centimos > 0)
      .sort((a, b) => b.centimos - a.centimos);

  return [...porAno]
    .map(([ano, d]) => ({
      ano,
      estado: d.estado,
      receitas: ordenar(d.receitas),
      despesas: ordenar(d.despesas),
      notas: [...d.notas],
    }))
    .filter((a) => a.receitas.length + a.despesas.length > 0)
    .sort((a, b) => b.ano - a.ano);
}

export async function obterContas(): Promise<Contas> {
  const folha = process.env.DRIVE_FOLHA_CONTAS;
  if (!driveConfigurado(folha)) return { anos: [] };

  const anos = await lerDoDrive(
    async () => interpretarContas(await exportarCsv(folha)),
    [],
  );
  return {
    anos,
    folha: `https://docs.google.com/spreadsheets/d/${folha}/edit?usp=sharing`,
  };
}
