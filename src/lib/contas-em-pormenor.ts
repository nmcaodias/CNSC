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
 * O ficheiro das obras traz também o plano do ano seguinte: nas contas só
 * entram as linhas com o ano do nome do ficheiro na coluna "ano"; as do
 * ano seguinte são o investimento previsto.
 *
 * Uma obra que serve o bote durante anos vai ao ativo: leva os anos na
 * coluna "vida_util", o mês em que ficou pronta em "uso_desde" (AAAA-MM) e,
 * se os teve, os donativos em "donativo". Sem "vida_util" é gasto do ano.
 *
 * Três ficheiros a mais, que não são obrigatórios, dão o painel dos botes,
 * do cafre e da Casa dos Botes. Sem eles o resto aparece na mesma:
 *
 *   botes.csv                    os botes e o cafre, um por linha
 *   casa-dos-botes-2027.csv      a obra da Casa prevista para o ano seguinte
 *   atividades-2027.csv          o calendário do ano seguinte
 *
 * E dois do próprio ano, também facultativos:
 *
 *   patrimonio-2026.csv          os bens que não são botes (bem, entrada,
 *                                valor, nota); sem valor é "por inventariar"
 *   notas-2026.csv               as notas às contas (titulo, texto), que se
 *                                publicam tal como estão
 *
 * O calendário e a obra da Casa levam no nome o ano a que dizem respeito: aparecem nas
 * contas do ano anterior.
 *
 * Cada peça pode ser, em vez do CSV, uma Folha de cálculo Google com o
 * mesmo nome, com ou sem ".csv" no fim ("livro-2026"). É a forma
 * recomendada: edita-se no Drive, à mão ou por um script, e o site lê-a como
 * está. Na folha, os valores podem ir à portuguesa ("1 234,50") e as datas
 * com barras ("10/03/2020"). Se houver folha e CSV para a mesma peça, vale
 * a folha.
 *
 * Um ano só aparece com os cinco ficheiros e sem nenhuma linha por
 * perceber, nos cinco e nos que vierem a mais: contas a que falte uma linha dão totais errados com ar de
 * certos, por isso mais vale não as mostrar. O motivo fica no registo do
 * servidor.
 *
 * O livro é público: traz o nome de quem recebeu, mas nunca NIF, IBAN ou
 * morada. Os nomes de pessoas singulares não chegam à página: saem em
 * `semNomesDePessoas`. Se um ficheiro trouxer uma coluna dessas, ou um IBAN em qualquer
 * célula, o ano inteiro é recusado.
 *
 * As colunas "pdf" e "pdf_talao" do livro trazem as ligações aos
 * comprovativos no arquivo do Clube, no Drive. O site só mostra as dos
 * documentos que estão na pasta pública "Documentos do livro de despesas"
 * (ver `soDocumentosPublicos`): as outras não abririam a quem não tem
 * acesso ao arquivo. Os talões do banco nunca se mostram. Uma ligação que
 * não seja do Google Drive recusa o ano.
 *
 * As outras colunas e os outros ficheiros da pasta são ignorados.
 *
 * A pasta é a "Contas em pormenor" do Drive do clube (PASTA_DO_CLUBE); só
 * é preciso DRIVE_PASTA_CONTAS para ler de outra. Sem chave da Google, ou
 * com a pasta vazia, não há contas em pormenor: o Portal fica só com os
 * totais da folha "Contas do clube". Não há números de exemplo. Para ver
 * os painéis no computador sem Drive, CONTAS_PASTA_LOCAL aponta para uma
 * pasta com os mesmos ficheiros.
 */

import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import {
  nomeDaFinalidade,
  semNomesDePessoas,
  semNotasInternas,
  soDocumentosPublicos,
} from "./apuramento";
import type {
  Apoio,
  Bem,
  Compromisso,
  ContaDeDinheiro,
  ContasEmPormenor,
  Embarcacao,
  Movimento,
  NotaAsContas,
  Obra,
  Previsto,
  Trabalho,
} from "./apuramento";
import { lerCsv, lerValor, type Estado } from "./contas";
import {
  driveConfigurado,
  exportarCsv,
  lerDoDrive,
  lerTexto,
  listarPasta,
} from "./drive";

const FICHEIROS = {
  livro: "livro",
  compromissos: "por-pagar-receber",
  apoios: "apoios",
  dinheiro: "posicao-caixa",
  obras: "obras-botes",
} as const;

/** Os que vêm a mais, com o ano seguinte no nome. */
const DO_ANO_SEGUINTE = {
  casa: "casa-dos-botes",
  agenda: "atividades",
} as const;

/** Os que vêm a mais, com o próprio ano no nome. */
const DO_PROPRIO_ANO = {
  patrimonio: "patrimonio",
  notas: "notas",
} as const;
/** A frota é a mesma de ano para ano: o ficheiro não leva ano no nome. */
const FROTA = "botes";

/**
 * Cada peça pode ser um CSV ("livro-2026.csv") ou uma Folha de cálculo
 * Google com o mesmo nome, com ou sem ".csv" ("livro-2026"). A folha é a
 * forma recomendada: edita-se no Drive e o site lê-a como está.
 */
const NOME = /^(.+)-(\d{4})(?:\.csv)?$/i;
const semCsv = (nome: string) =>
  nome
    .trim()
    .replace(/\.csv$/i, "")
    .toLowerCase();

type Peca = keyof typeof FICHEIROS;
type PecaDoAnoSeguinte = keyof typeof DO_ANO_SEGUINTE;
type PecaDoProprioAno = keyof typeof DO_PROPRIO_ANO;
type PecaAMais = PecaDoAnoSeguinte | PecaDoProprioAno;
export type TextosDoAno = Record<Peca, string> &
  Partial<Record<PecaAMais | "frota", string>>;

const normalizar = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();

/** "livro-2026.csv" ou "livro-2026" → a peça e o ano; outro nome → nada. */
export function pecaDoFicheiro(
  nome: string,
): { peca: Peca; ano: number } | null {
  const m = NOME.exec(nome.trim());
  if (!m) return null;
  const peca = (Object.keys(FICHEIROS) as Peca[]).find(
    (p) => FICHEIROS[p] === m[1].toLowerCase(),
  );
  return peca ? { peca, ano: Number(m[2]) } : null;
}

/** "atividades-2027.csv" → a peça e o ano das contas em que aparece. */
export function pecaAMais(
  nome: string,
): { peca: PecaAMais; ano: number } | null {
  const m = NOME.exec(nome.trim());
  if (!m) return null;
  const nomeDaPeca = m[1].toLowerCase();
  const doAno = (Object.keys(DO_PROPRIO_ANO) as PecaDoProprioAno[]).find(
    (p) => DO_PROPRIO_ANO[p] === nomeDaPeca,
  );
  if (doAno) return { peca: doAno, ano: Number(m[2]) };
  const peca = (Object.keys(DO_ANO_SEGUINTE) as PecaDoAnoSeguinte[]).find(
    (p) => DO_ANO_SEGUINTE[p] === nomeDaPeca,
  );
  return peca ? { peca, ano: Number(m[2]) - 1 } : null;
}

/** Colunas que nunca podem chegar ao site. */
const PROIBIDAS = /^(nif|nipc|contribuinte|iban|nib|morada|endereco)$/;
/** Um IBAN português, com ou sem espaços. */
const IBAN = /PT\s?50(\s?\d){21}/i;

class Recusa extends Error {}

type Linha = (...nomes: string[]) => string;

/** Lê uma tabela e entrega cada linha como função: nome da coluna → valor. */
function tabela(texto: string, ficheiro: string, obrigatorias: string[]) {
  const limpo = texto.replace(/^﻿/, "");
  // Os CSV do clube usam ponto e vírgula; uma Folha do Google exporta com
  // vírgulas. Decide o cabeçalho, que não tem nenhum dos dois por engano.
  const primeira = limpo.slice(0, limpo.search(/\r?\n|$/));
  const separador = primeira.includes(";") ? ";" : ",";
  const [cabecalho, ...linhas] = lerCsv(limpo, separador);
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

/**
 * "1234.50" → 123450 cêntimos. Numa folha escreve-se à portuguesa, e também
 * passa: "1234,50", "1 234,50 €". Vazio é zero.
 */
function valor(texto: string, onde: string): number {
  if (!texto) return 0;
  if (/^-?\d+(\.\d+)?$/.test(texto)) return Math.round(Number(texto) * 100);
  const centimos = lerValor(texto);
  if (centimos === null) throw new Recusa(`${onde}: "${texto}" não é um valor`);
  return centimos;
}

/**
 * "14-12-2026", "14/12/2026" ou "2026-12-14" → "2026-12-14". Uma folha em
 * português mostra as datas com barras. Outra coisa → vazio.
 */
function dataIso(texto: string): string {
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto);
  if (iso) return texto;
  const pt = /^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/.exec(texto);
  return pt
    ? `${pt[3]}-${pt[2].padStart(2, "0")}-${pt[1].padStart(2, "0")}`
    : "";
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
        natureza: ler("natureza"),
        centimos,
        documentado,
        estado: ler("estado"),
        documento: ler("documento"),
        pdfs: ligacoes(ler("pdf"), onde),
        talao: normalizar(ler("talao")) === "sim",
        pdfsDoTalao: ligacoes(ler("pdf_talao"), onde),
        finalidade: nomeDaFinalidade(ler("finalidade")),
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
        bote: ler("bote"),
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
      jurosAnteriores: valor(ler("juros_anteriores"), onde),
    }));
    if (dinheiro.length === 0) throw new Recusa(`${nome("dinheiro")}: vazio`);

    // O ficheiro traz as obras do ano e o plano dos seguintes: só as do
    // ano são investimento feito; as do ano seguinte são o previsto.
    const todasAsObras: Obra[] = tabela(textos.obras, nome("obras"), [
      "bote",
      "ano",
      "obra",
      "valor",
      "apoio",
      "apoio_valor",
    ]).map(({ ler, onde }) => {
      if (!/^\d{4}$/.test(ler("ano")))
        throw new Recusa(`${onde}: "${ler("ano")}" não é um ano`);
      const centimos = valor(ler("valor"), onde);
      if (centimos < 0)
        throw new Recusa(`${onde}: o valor de uma obra é positivo`);
      const vidaUtil = ler("vida_util");
      if (vidaUtil && !/^[1-9]\d?$/.test(vidaUtil))
        throw new Recusa(`${onde}: "${vidaUtil}" não é um número de anos`);
      if (vidaUtil && !/^\d{4}-(0[1-9]|1[0-2])$/.test(ler("uso_desde")))
        throw new Recusa(`${onde}: falta o mês em que a obra ficou pronta`);
      return {
        bote: ler("bote"),
        ano: Number(ler("ano")),
        obra: ler("obra"),
        tipo: ler("tipo"),
        quem: ler("quem"),
        centimos,
        apoio: ler("apoio"),
        apoioCentimos: valor(ler("apoio_valor"), onde),
        apoioEstimado: valor(ler("apoio_estimado"), onde),
        pago: valor(ler("pago"), onde),
        porPagar: valor(ler("por_pagar"), onde),
        movimentos: ler("movimentos").split(/\s+/).filter(Boolean),
        zona: ler("zona"),
        nota: ler("nota"),
        ...(vidaUtil
          ? {
              vidaUtil: Number(vidaUtil),
              usoDesde: ler("uso_desde"),
              donativoCentimos: valor(ler("donativo"), onde),
            }
          : {}),
      };
    });
    const obras = todasAsObras.filter((o) => o.ano === ano);
    const plano = todasAsObras.filter((o) => o.ano === ano + 1);

    // Os três ficheiros a mais: sem eles, o painel dos botes não aparece.
    const frota: Embarcacao[] = textos.frota
      ? tabela(textos.frota, FROTA, ["bote"]).map(({ ler, onde }) => {
          if (!ler("bote")) throw new Recusa(`${onde}: falta o nome`);
          return {
            nome: ler("bote"),
            registo: ler("registo"),
            classificado: normalizar(ler("classificado")) === "sim",
            vela: normalizar(ler("vela")),
            tipo: normalizar(ler("tipo")) === "cafre" ? "cafre" : "bote",
          };
        })
      : [];
    const aMais = (p: PecaDoAnoSeguinte) =>
      `${DO_ANO_SEGUINTE[p]}-${ano + 1}.csv`;
    const casa: Trabalho[] = textos.casa
      ? tabela(textos.casa, aMais("casa"), ["trabalho", "valor"]).map(
          ({ ler, onde }) => {
            const centimos = valor(ler("valor"), onde);
            if (centimos < 0)
              throw new Recusa(`${onde}: o valor de um trabalho é positivo`);
            return {
              trabalho: ler("trabalho"),
              zona: ler("zona"),
              centimos,
              estado: ler("estado"),
              nota: ler("nota"),
              apoio: ler("apoio"),
            };
          },
        )
      : [];
    const agenda: Previsto[] = textos.agenda
      ? tabela(textos.agenda, aMais("agenda"), [
          "quando",
          "atividade",
          "onde",
        ]).map(({ ler }) => ({
          quando: ler("quando"),
          atividade: ler("atividade"),
          onde: normalizar(ler("onde")),
          estado: ler("estado"),
        }))
      : [];

    const patrimonio: Bem[] = textos.patrimonio
      ? tabela(textos.patrimonio, `patrimonio-${ano}.csv`, [
          "bem",
          "valor",
        ]).map(({ ler, onde }) => {
          if (!ler("bem")) throw new Recusa(`${onde}: falta o bem`);
          return {
            bem: ler("bem"),
            entrada: ler("entrada"),
            // Vazio é "por inventariar", que não é o mesmo que zero.
            centimos: ler("valor") ? valor(ler("valor"), onde) : null,
            nota: ler("nota"),
          };
        })
      : [];

    const notas: NotaAsContas[] = textos.notas
      ? tabela(textos.notas, `notas-${ano}.csv`, ["titulo", "texto"])
          .map(({ ler }) => ({ titulo: ler("titulo"), texto: ler("texto") }))
          .filter((n) => n.texto)
      : [];

    return {
      ano,
      estado,
      movimentos,
      compromissos,
      apoios,
      dinheiro,
      obras,
      plano,
      frota,
      casa,
      agenda,
      patrimonio,
      notas,
    };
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
  /** Uma Folha de cálculo Google, que vale sempre mais do que um CSV. */
  folha?: boolean;
  ler: () => Promise<string>;
};

/** Junta os ficheiros por ano e faz as contas dos anos completos. */
async function juntar(
  ficheiros: Origem[],
  estadoDe: (ano: number) => Estado,
): Promise<ContasEmPormenor[]> {
  const porAno = new Map<number, Partial<Record<Peca, Origem>>>();
  const aMaisPorAno = new Map<number, Partial<Record<PecaAMais, Origem>>>();
  let frota: Origem | undefined;
  /**
   * De dois ficheiros para a mesma peça vale a Folha; entre iguais, o mais
   * recente. Assim, passar de CSV para Folha não obriga a apagar o CSV.
   */
  const maisRecente = (novo: Origem, outro?: Origem) => {
    if (!outro) return novo;
    if (Boolean(novo.folha) !== Boolean(outro.folha))
      return novo.folha ? novo : outro;
    return novo.modificado > outro.modificado ? novo : outro;
  };
  for (const f of ficheiros) {
    if (semCsv(f.nome) === FROTA) {
      frota = maisRecente(f, frota);
      continue;
    }
    const mais = pecaAMais(f.nome);
    if (mais) {
      const doAno = aMaisPorAno.get(mais.ano) ?? {};
      doAno[mais.peca] = maisRecente(f, doAno[mais.peca]);
      aMaisPorAno.set(mais.ano, doAno);
      continue;
    }
    const p = pecaDoFicheiro(f.nome);
    if (!p) continue;
    const doAno = porAno.get(p.ano) ?? {};
    doAno[p.peca] = maisRecente(f, doAno[p.peca]);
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
      const aMais = aMaisPorAno.get(ano) ?? {};
      const [
        textos,
        textoDaFrota,
        textoDaCasa,
        textoDaAgenda,
        textoDoPatrimonio,
        textoDasNotas,
      ] = await Promise.all([
        Promise.all(pecas.map((p) => doAno[p]!.ler())),
        frota?.ler(),
        aMais.casa?.ler(),
        aMais.agenda?.ler(),
        aMais.patrimonio?.ler(),
        aMais.notas?.ler(),
      ]);
      return interpretarPormenor(ano, estadoDe(ano), {
        ...(Object.fromEntries(pecas.map((p, i) => [p, textos[i]])) as Record<
          Peca,
          string
        >),
        frota: textoDaFrota,
        casa: textoDaCasa,
        agenda: textoDaAgenda,
        patrimonio: textoDoPatrimonio,
        notas: textoDasNotas,
      });
    }),
  );
  return anos
    .filter((a): a is ContasEmPormenor => a !== null)
    .sort((a, b) => b.ano - a.ano);
}

/**
 * A pasta "Contas em pormenor (pública, sem nomes)", em "CNSC - Site", no
 * Drive do clube. Não é segredo: está partilhada como "Qualquer pessoa com o
 * link: Leitor" e é dela que o Portal lê as contas que mostra a toda a gente.
 * Por isso só leva ficheiros sem nomes de pessoas. Fica aqui, e
 * não só no alojamento, para o site publicado e o computador de quem
 * desenvolve lerem a mesma pasta sem mais configuração.
 */
const PASTA_DO_CLUBE = "1WVVjSYiPIAUQvvDeYtBm-ZY79SOzCLX-";

const FOLHA_GOOGLE = "application/vnd.google-apps.spreadsheet";

/**
 * As contas em pormenor, do ano mais recente para o mais antigo. O estado
 * de cada ano vem de quem chama (da folha "Contas do clube"); um ano que
 * lá não esteja é provisório.
 */
export async function obterContasEmPormenor(
  estados: ReadonlyMap<number, Estado> = new Map(),
): Promise<ContasEmPormenor[]> {
  const [anos, publicos] = await Promise.all([
    lerContasEmPormenor(estados),
    documentosPublicos(),
  ]);
  // As ligações que não abrem a toda a gente, as notas internas e os nomes
  // de pessoas singulares saem aqui, antes de chegarem à página.
  return semNomesDePessoas(
    semNotasInternas(publicos ? soDocumentosPublicos(anos, publicos) : anos),
  );
}

/**
 * A pasta "Documentos do livro de despesas", em "CNSC - Site": as faturas e
 * os recibos que qualquer pessoa pode abrir a partir do livro. Está
 * partilhada como "Qualquer pessoa com o link: Leitor"; pode ter subpastas
 * (por ano, por exemplo).
 */
const PASTA_DOS_DOCUMENTOS = "1xaA0gfJIPDx0itqF_a_0LVQ015vZB_vp";
const PASTA = "application/vnd.google-apps.folder";

/**
 * O id e o nome dos ficheiros da pasta pública, ou nulo com as contas lidas do
 * computador (CONTAS_PASTA_LOCAL), onde as ligações ficam todas. Se o Drive
 * falhar, nenhuma ligação aparece: mais vale nenhuma do que uma que não abre.
 */
async function documentosPublicos(): Promise<ReadonlyMap<
  string,
  string
> | null> {
  if (process.env.CONTAS_PASTA_LOCAL) return null;
  const pasta = process.env.DRIVE_PASTA_DOCUMENTOS || PASTA_DOS_DOCUMENTOS;
  const ids = new Map<string, string>();
  if (!driveConfigurado(pasta)) return ids;
  try {
    let pastas = [pasta];
    for (let nivel = 0; nivel < 3 && pastas.length; nivel++) {
      const ficheiros = (await Promise.all(pastas.map(listarPasta))).flat();
      for (const f of ficheiros)
        if (f.mimeType !== PASTA) ids.set(f.id, f.name);
      pastas = ficheiros.filter((f) => f.mimeType === PASTA).map((f) => f.id);
    }
  } catch (erro) {
    console.warn("[drive] pasta dos documentos do livro:", erro);
    return new Map();
  }
  return ids;
}

async function lerContasEmPormenor(
  estados: ReadonlyMap<number, Estado>,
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

  const pasta = process.env.DRIVE_PASTA_CONTAS || PASTA_DO_CLUBE;
  if (!driveConfigurado(pasta)) return [];

  return lerDoDrive(
    async () =>
      juntar(
        (await listarPasta(pasta)).map((f) => {
          const folha = f.mimeType === FOLHA_GOOGLE;
          return {
            nome: f.name,
            modificado: f.modifiedTime,
            folha,
            ler: () => (folha ? exportarCsv(f.id) : lerTexto(f.id)),
          };
        }),
        estadoDe,
      ),
    [],
  );
}
