/**
 * As contas em pormenor de cada ano, lidas de uma pasta do Drive do clube.
 *
 * A pasta (DRIVE_PASTA_CONTAS) tem cinco ficheiros CSV por ano, com o ano
 * no nome. São os que a contabilidade do Clube gera a partir do livro de
 * movimentos, separados por ponto e vírgula e com os decimais por ponto:
 *
 *   livro-2026.csv               uma linha por recebimento ou pagamento
 *   por-pagar-receber-2026.csv   o que é do ano e ainda não foi pago
 *   apoios-2026.csv              os apoios públicos, um por linha
 *   posicao-caixa-2026.csv       as contas de dinheiro, a 1 de janeiro e hoje
 *   obras-botes-2026.csv         as obras dos botes, uma por linha
 *
 * O ficheiro das obras pode trazer também o plano dos anos seguintes: só
 * contam as linhas com o ano do nome do ficheiro na coluna "ano".
 *
 * Um ano só aparece com os cinco ficheiros e sem nenhuma linha por
 * perceber: contas a que falte uma linha dão totais errados com ar de
 * certos, por isso mais vale não as mostrar. O motivo fica no registo do
 * servidor.
 *
 * O livro é público: traz o nome de quem recebeu, mas nunca NIF, IBAN ou
 * morada. Se um ficheiro trouxer uma coluna dessas, ou um IBAN em qualquer
 * célula, o ano inteiro é recusado.
 *
 * As colunas "pdf" e "pdf_talao" do livro trazem as ligações aos
 * comprovativos no arquivo do Clube, no Drive. O site só as mostra: não
 * copia nem abre ficheiros, e a ligação só abre a quem tiver acesso ao
 * arquivo. Uma ligação que não seja do Google Drive recusa o ano.
 *
 * As outras colunas e os outros ficheiros da pasta são ignorados.
 *
 * Sem DRIVE_PASTA_CONTAS não há contas em pormenor: o Portal fica como
 * estava, só com os totais da folha "Contas do clube". Não há números de
 * exemplo. Para ver os painéis no computador antes de partilhar a pasta,
 * CONTAS_PASTA_LOCAL aponta para uma pasta com os mesmos ficheiros.
 */

import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type {
  Apoio,
  Compromisso,
  ContaDeDinheiro,
  ContasEmPormenor,
  Movimento,
  Obra,
} from "./apuramento";
import { lerCsv, type Estado } from "./contas";
import { driveConfigurado, lerDoDrive, lerTexto, listarPasta } from "./drive";

const FICHEIROS = {
  livro: "livro",
  compromissos: "por-pagar-receber",
  apoios: "apoios",
  dinheiro: "posicao-caixa",
  obras: "obras-botes",
} as const;

type Peca = keyof typeof FICHEIROS;
export type TextosDoAno = Record<Peca, string>;

const normalizar = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();

/** "livro-2026.csv" → a peça e o ano; outro nome qualquer → nada. */
export function pecaDoFicheiro(
  nome: string,
): { peca: Peca; ano: number } | null {
  const m = /^(.+)-(\d{4})\.csv$/i.exec(nome.trim());
  if (!m) return null;
  const peca = (Object.keys(FICHEIROS) as Peca[]).find(
    (p) => FICHEIROS[p] === m[1].toLowerCase(),
  );
  return peca ? { peca, ano: Number(m[2]) } : null;
}

/** Colunas que nunca podem chegar ao site. */
const PROIBIDAS = /^(nif|nipc|contribuinte|iban|nib|morada|endereco)$/;
/** Um IBAN português, com ou sem espaços. */
const IBAN = /PT\s?50(\s?\d){21}/i;

class Recusa extends Error {}

type Linha = (...nomes: string[]) => string;

/** Lê uma tabela e entrega cada linha como função: nome da coluna → valor. */
function tabela(texto: string, ficheiro: string, obrigatorias: string[]) {
  const [cabecalho, ...linhas] = lerCsv(texto.replace(/^﻿/, ""), ";");
  if (!cabecalho) throw new Recusa(`${ficheiro}: está vazio`);

  const nomes = cabecalho.map(normalizar);
  const proibida = nomes.find((n) => PROIBIDAS.test(n));
  if (proibida)
    throw new Recusa(`${ficheiro}: tem a coluna "${proibida}", que é privada`);
  if (IBAN.test(texto)) throw new Recusa(`${ficheiro}: tem um IBAN`);
  const falta = obrigatorias.find((o) => !nomes.includes(o));
  if (falta) throw new Recusa(`${ficheiro}: falta a coluna "${falta}"`);

  return linhas.map((l, n): { ler: Linha; onde: string } => ({
    ler: (...procurados) => {
      const i = nomes.findIndex((c) => procurados.includes(c));
      return i >= 0 ? (l[i] ?? "").trim() : "";
    },
    onde: `${ficheiro}, linha ${n + 2}`,
  }));
}

/** Só passam ligações ao Google Drive: nada de outros sítios nem de código. */
const LIGACAO = /^https:\/\/(drive|docs)\.google\.com\/\S+$/;

/** "url url" → as ligações, pela ordem em que vêm. */
function ligacoes(texto: string, onde: string): string[] {
  const partes = texto.split(/\s+/).filter(Boolean);
  const errada = partes.find((p) => !LIGACAO.test(p));
  if (errada)
    throw new Recusa(`${onde}: "${errada}" não é uma ligação ao Drive`);
  return partes;
}

/** "1234.50" → 123450 cêntimos. Vazio é zero. */
function valor(texto: string, onde: string): number {
  if (!texto) return 0;
  if (!/^-?\d+(\.\d+)?$/.test(texto))
    throw new Recusa(`${onde}: "${texto}" não é um valor`);
  return Math.round(Number(texto) * 100);
}

/** "14-12-2026" ou "2026-12-14" → "2026-12-14". Outra coisa → vazio. */
function dataIso(texto: string): string {
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto);
  if (iso) return texto;
  const pt = /^(\d{2})-(\d{2})-(\d{4})$/.exec(texto);
  return pt ? `${pt[3]}-${pt[2]}-${pt[1]}` : "";
}

function escolher<T extends string>(
  texto: string,
  opcoes: readonly T[],
  onde: string,
): T {
  const t = normalizar(texto);
  const o = opcoes.find((x) => normalizar(x) === t);
  if (!o) throw new Recusa(`${onde}: "${texto}" não é ${opcoes.join(" nem ")}`);
  return o;
}

/**
 * Os cinco ficheiros de um ano, já em contas. Devolve nulo, e avisa no
 * registo do servidor, se algum não se perceber por inteiro.
 */
export function interpretarPormenor(
  ano: number,
  estado: Estado,
  textos: TextosDoAno,
): ContasEmPormenor | null {
  try {
    const nome = (p: Peca) => `${FICHEIROS[p]}-${ano}.csv`;

    const movimentos: Movimento[] = tabela(textos.livro, nome("livro"), [
      "id",
      "data",
      "sentido",
      "quem",
      "valor",
    ]).map(({ ler, onde }) => {
      // Sem data pode vir o que se recebeu ao longo do ano (as quotas em
      // numerário, por exemplo); uma data mal escrita é que não passa.
      const data = dataIso(ler("data"));
      if (ler("data") && !data)
        throw new Recusa(`${onde}: "${ler("data")}" não é uma data`);
      const centimos = valor(ler("valor"), onde);
      const documentado = valor(ler("documentado"), onde);
      if (centimos < 0 || documentado < 0)
        throw new Recusa(`${onde}: os valores do livro são positivos`);
      return {
        id: ler("id"),
        data,
        sentido: escolher(ler("sentido"), ["Receita", "Despesa"], onde),
        rubrica: ler("rubrica"),
        atividade: ler("actividade", "atividade"),
        quem: ler("quem"),
        centimos,
        documentado,
        estado: ler("estado"),
        documento: ler("documento"),
        pdfs: ligacoes(ler("pdf"), onde),
        talao: normalizar(ler("talao")) === "sim",
        pdfsDoTalao: ligacoes(ler("pdf_talao"), onde),
        finalidade: ler("finalidade"),
        descricao: ler("descricao"),
      };
    });
    if (movimentos.length === 0) throw new Recusa(`${nome("livro")}: vazio`);

    const compromissos: Compromisso[] = tabela(
      textos.compromissos,
      nome("compromissos"),
      ["id", "sentido", "quem", "valor", "conta"],
    ).map(({ ler, onde }) => {
      // Sem a linha do balanço, o valor contava no total e não aparecia.
      if (!ler("conta")) throw new Recusa(`${onde}: falta a conta do balanço`);
      return {
        id: ler("id"),
        sentido: escolher(ler("sentido"), ["A receber", "A pagar"], onde),
        quem: ler("quem"),
        descricao: ler("descricao"),
        centimos: valor(ler("valor"), onde),
        prazo: ler("prazo"),
        estado: ler("estado"),
        para: ler("para"),
        conta: ler("conta"),
        rotulo: ler("rotulo"),
        dr: ler("dr"),
      };
    });

    const apoios: Apoio[] = tabela(textos.apoios, nome("apoios"), [
      "apoio",
      "atribuido",
      "recebido",
      "justificado",
      "por_justificar",
      "ano_recebido",
      "do_ano",
      "botes_do_ano",
    ]).map(({ ler, onde }) => {
      const anoRecebido = ler("ano_recebido");
      if (anoRecebido && !/^\d{4}$/.test(anoRecebido))
        throw new Recusa(`${onde}: "${anoRecebido}" não é um ano`);
      return {
        apoio: ler("apoio"),
        entidade: ler("entidade"),
        atribuido: valor(ler("atribuido"), onde),
        recebido: valor(ler("recebido"), onde),
        justificado: valor(ler("justificado"), onde),
        porJustificar: valor(ler("por_justificar"), onde),
        prazo: dataIso(ler("prazo")),
        nota: ler("nota"),
        anoRecebido: anoRecebido ? Number(anoRecebido) : null,
        doAno: valor(ler("do_ano"), onde),
        botesDoAno: valor(ler("botes_do_ano"), onde),
      };
    });

    const dinheiro: ContaDeDinheiro[] = tabela(
      textos.dinheiro,
      nome("dinheiro"),
      ["id", "onde", "inicio", "hoje"],
    ).map(({ ler, onde }) => ({
      id: ler("id"),
      onde: ler("onde"),
      inicio: valor(ler("inicio"), onde),
      fim: valor(ler("hoje"), onde),
      data: dataIso(ler("data")),
      nota: ler("nota"),
      juros: valor(ler("juros"), onde),
    }));
    if (dinheiro.length === 0) throw new Recusa(`${nome("dinheiro")}: vazio`);

    // O ficheiro traz as obras do ano e o plano dos seguintes: só as do
    // ano são investimento feito.
    const obras: Obra[] = tabela(textos.obras, nome("obras"), [
      "bote",
      "ano",
      "obra",
      "valor",
      "apoio",
      "apoio_valor",
    ])
      .filter(({ ler, onde }) => {
        if (!/^\d{4}$/.test(ler("ano")))
          throw new Recusa(`${onde}: "${ler("ano")}" não é um ano`);
        return Number(ler("ano")) === ano;
      })
      .map(({ ler, onde }) => ({
        bote: ler("bote"),
        obra: ler("obra"),
        quem: ler("quem"),
        centimos: valor(ler("valor"), onde),
        apoio: ler("apoio"),
        apoioCentimos: valor(ler("apoio_valor"), onde),
      }));

    return { ano, estado, movimentos, compromissos, apoios, dinheiro, obras };
  } catch (erro) {
    if (!(erro instanceof Recusa)) throw erro;
    console.warn(`[contas] ${ano} não aparece em pormenor: ${erro.message}`);
    return null;
  }
}

type Origem = {
  nome: string;
  /** Para escolher o mais recente de dois ficheiros com o mesmo nome. */
  modificado: string;
  ler: () => Promise<string>;
};

/** Junta os ficheiros por ano e faz as contas dos anos completos. */
async function juntar(
  ficheiros: Origem[],
  estadoDe: (ano: number) => Estado,
): Promise<ContasEmPormenor[]> {
  const porAno = new Map<number, Partial<Record<Peca, Origem>>>();
  for (const f of ficheiros) {
    const p = pecaDoFicheiro(f.nome);
    if (!p) continue;
    const doAno = porAno.get(p.ano) ?? {};
    const outro = doAno[p.peca];
    if (!outro || f.modificado > outro.modificado) doAno[p.peca] = f;
    porAno.set(p.ano, doAno);
  }

  const pecas = Object.keys(FICHEIROS) as Peca[];
  const anos = await Promise.all(
    [...porAno].map(async ([ano, doAno]) => {
      const falta = pecas.find((p) => !doAno[p]);
      if (falta) {
        console.warn(
          `[contas] ${ano} não aparece em pormenor: falta ${FICHEIROS[falta]}-${ano}.csv`,
        );
        return null;
      }
      const textos = await Promise.all(pecas.map((p) => doAno[p]!.ler()));
      return interpretarPormenor(
        ano,
        estadoDe(ano),
        Object.fromEntries(pecas.map((p, i) => [p, textos[i]])) as TextosDoAno,
      );
    }),
  );
  return anos
    .filter((a): a is ContasEmPormenor => a !== null)
    .sort((a, b) => b.ano - a.ano);
}

/**
 * As contas em pormenor, do ano mais recente para o mais antigo. O estado
 * de cada ano vem de quem chama (da folha "Contas do clube"); um ano que
 * lá não esteja é provisório.
 */
export async function obterContasEmPormenor(
  estados: ReadonlyMap<number, Estado> = new Map(),
): Promise<ContasEmPormenor[]> {
  const estadoDe = (ano: number) => estados.get(ano) ?? "Provisório";

  const local = process.env.CONTAS_PASTA_LOCAL;
  if (local) {
    const pasta = path.resolve(/* turbopackIgnore: true */ local);
    const nomes = await readdir(pasta);
    return juntar(
      nomes.map((nome) => ({
        nome,
        modificado: "",
        ler: () => readFile(path.join(pasta, nome), "utf8"),
      })),
      estadoDe,
    );
  }

  const pasta = process.env.DRIVE_PASTA_CONTAS;
  if (!driveConfigurado(pasta)) return [];

  return lerDoDrive(
    async () =>
      juntar(
        (await listarPasta(pasta)).map((f) => ({
          nome: f.name,
          modificado: f.modifiedTime,
          ler: () => lerTexto(f.id),
        })),
        estadoDe,
      ),
    [],
  );
}
