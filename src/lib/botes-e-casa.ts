/**
 * A conta de cada bote, do cafre e da Casa dos Botes: o investimento do ano
 * e o previsto para o ano seguinte, com as fontes de financiamento.
 *
 * Só contas, sem leituras nem desenho: servem o painel e os testes. Os dados
 * chegam de `contas-em-pormenor.ts`.
 *
 * Aqui fala-se de investimento assumido e de fontes de financiamento
 * (apoios, seguro, donativos e meios próprios). Nunca do que está pago ou
 * por pagar em cada bote: isso é da tabela dos direitos e compromissos.
 *
 * No ano seguinte os apoios e os meios próprios são estimativas, e diz-se.
 * Um apoio cujo dinheiro já entrou conta inteiro; um apoio por decidir conta
 * pela estimativa que vem no ficheiro, ao lado do máximo legal.
 *
 * Uma linha de valor zero é um contributo em espécie: aparece sem valor e
 * não entra em nenhuma soma.
 */

import {
  DONATIVOS_PARA_OS_BOTES,
  FROTA,
  SEGURO,
  type Apoio,
  type ContasEmPormenor,
  type Embarcacao,
  type Movimento,
  type Obra,
  type Previsto,
  type Trabalho,
} from "./apuramento";

const somar = <T>(itens: T[], valor: (i: T) => number) =>
  itens.reduce((t, i) => t + valor(i), 0);

/** De onde vem o dinheiro; decide a cor na barra. */
export type TipoDeFonte =
  | "apoio"
  | "estimativa"
  | "seguro"
  | "donativos"
  | "proprios";

export type Fonte = { nome: string; centimos: number; tipo: TipoDeFonte };

/** O que se diz de cada obra do ano, em vez de pago ou por pagar. */
export type EstadoDaObra =
  | "Fatura no arquivo"
  | "Documento em falta"
  | "Fatura de dezembro"
  | "Sem valor atribuído";

/**
 * A fatura já chegou mas ainda não passou pelo livro: "Fatura de dezembro".
 * Passou e todos os pagamentos têm o documento: "Fatura no arquivo". O
 * resto é documento em falta.
 */
export function estadoDaObra(o: Obra, movimentos: Movimento[]): EstadoDaObra {
  if (o.centimos === 0) return "Sem valor atribuído";
  if (o.porPagar > 0 && o.pago === 0) return "Fatura de dezembro";
  const doLivro = o.movimentos
    .map((id) => movimentos.find((m) => m.id === id))
    .filter((m): m is Movimento => Boolean(m));
  return doLivro.length > 0 && doLivro.every((m) => m.estado === "Documentado")
    ? "Fatura no arquivo"
    : "Documento em falta";
}

export type ObraDoAno = Obra & { estado: EstadoDaObra };

/** Uma obra do plano, com o que se sabe do apoio que a paga. */
export type ObraPrevista = Obra & {
  /** O dinheiro do apoio já entrou: conta inteiro, não é estimativa. */
  apoioRecebido: boolean;
};

export type ContaDaEmbarcacao = {
  embarcacao: Embarcacao;
  // O ano das contas
  /** O investimento assumido: a soma das obras faturadas. */
  investimento: number;
  fontes: Fonte[];
  /** O que os apoios, o seguro e os donativos não cobrem. */
  proprios: number;
  obras: ObraDoAno[];
  // O ano seguinte
  previsto: number;
  /** Apoios já recebidos mais apoios por decidir, estes por estimativa. */
  apoiosPrevistos: number;
  propriosPrevistos: number;
  /** Dos apoios por decidir: a estimativa e o máximo legal. */
  porDecidir: { nomes: string[]; estimado: number; maximo: number };
  /** Quantas linhas do plano entram em espécie, sem valor. */
  emEspecie: number;
  fontesPrevistas: Fonte[];
  plano: ObraPrevista[];
};

const distintos = (nomes: string[]) => [...new Set(nomes.filter(Boolean))];

function contaDe(c: ContasEmPormenor, embarcacao: Embarcacao) {
  const { nome } = embarcacao;
  const recebido = (apoio: string) =>
    c.apoios.some((a) => a.apoio === apoio && a.recebido > 0);

  // O ano: obras faturadas e quem as financia.
  const doAno = c.obras.filter((o) => o.bote === nome);
  const investimento = somar(doAno, (o) => o.centimos);
  const apoios = distintos(
    doAno.filter((o) => o.apoio !== SEGURO).map((o) => o.apoio),
  ).map(
    (apoio): Fonte => ({
      nome: `Apoio ${apoio}`,
      tipo: "apoio",
      centimos: somar(
        doAno.filter((o) => o.apoio === apoio),
        (o) => o.apoioCentimos,
      ),
    }),
  );
  const seguro = somar(
    doAno.filter((o) => o.apoio === SEGURO),
    (o) => o.apoioCentimos,
  );
  const prometidos = somar(
    c.compromissos.filter(
      (x) => x.para === DONATIVOS_PARA_OS_BOTES && x.bote === nome,
    ),
    (x) => x.centimos,
  );
  // Os recebidos vêm do livro: a finalidade diz para que bote são.
  const donativos = somar(
    c.movimentos.filter(
      (m) =>
        m.sentido === "Receita" &&
        m.rubrica.startsWith("Donativos") &&
        m.finalidade === nome,
    ),
    (m) => m.centimos,
  );
  const proprios =
    investimento -
    somar(apoios, (f) => f.centimos) -
    seguro -
    donativos -
    prometidos;
  const fontes: Fonte[] = [
    ...apoios,
    { nome: "Indemnização de seguro", tipo: "seguro", centimos: seguro },
    {
      nome: "Donativos de sócios e simpatizantes",
      tipo: "donativos",
      centimos: donativos,
    },
    {
      nome: "Donativos de sócios e simpatizantes, prometidos",
      tipo: "donativos",
      centimos: prometidos,
    },
    { nome: "Meios próprios do clube", tipo: "proprios", centimos: proprios },
  ];

  // O ano seguinte: o plano, com os apoios por estimativa.
  const plano = c.plano
    .filter((o) => o.bote === nome)
    .map((o): ObraPrevista => ({ ...o, apoioRecebido: recebido(o.apoio) }));
  const previsto = somar(plano, (o) => o.centimos);
  const apoiosPrevistos = somar(plano, (o) => o.apoioEstimado);
  const porDecidir = plano.filter((o) => o.apoio && !o.apoioRecebido);
  const fontesPrevistas: Fonte[] = [
    ...distintos(plano.map((o) => o.apoio)).map((apoio): Fonte => {
      const jaEntrou = recebido(apoio);
      return {
        nome: `Apoio ${apoio}, ${jaEntrou ? "já recebido" : "por estimativa"}`,
        tipo: jaEntrou ? "apoio" : "estimativa",
        centimos: somar(
          plano.filter((o) => o.apoio === apoio),
          (o) => o.apoioEstimado,
        ),
      };
    }),
    {
      nome: "Meios próprios do clube, por estimativa",
      tipo: "proprios",
      centimos: previsto - apoiosPrevistos,
    },
  ];

  return {
    embarcacao,
    investimento,
    fontes: fontes.filter((f) => f.centimos > 0),
    proprios,
    obras: doAno.map((o) => ({ ...o, estado: estadoDaObra(o, c.movimentos) })),
    previsto,
    apoiosPrevistos,
    propriosPrevistos: previsto - apoiosPrevistos,
    porDecidir: {
      nomes: distintos(porDecidir.map((o) => o.apoio)),
      estimado: somar(porDecidir, (o) => o.apoioEstimado),
      maximo: somar(porDecidir, (o) => o.apoioCentimos),
    },
    emEspecie: plano.filter((o) => o.centimos === 0).length,
    fontesPrevistas: fontesPrevistas.filter((f) => f.centimos > 0),
    plano,
  } satisfies ContaDaEmbarcacao;
}

/** A conta de cada embarcação da frota, pela ordem do ficheiro. */
export function contasDaFrota(c: ContasEmPormenor): ContaDaEmbarcacao[] {
  return c.frota.map((e) => contaDe(c, e));
}

/** O material comum a todos os botes, que não se divide por bote. */
export function materialComum(c: ContasEmPormenor): number {
  return somar(
    c.obras.filter((o) => o.bote === FROTA),
    (o) => o.centimos,
  );
}

/** O previsto para o ano seguinte nos botes e no cafre, sem a Casa. */
export function previstoNaFrota(c: ContasEmPormenor): number {
  return somar(c.plano, (o) => o.centimos);
}

export type ContaDaCasa = {
  /**
   * O valor da obra: a estimativa global, se o ficheiro a trouxer, ou a
   * soma das frentes com valor conhecido.
   */
  conhecido: number;
  /** Vem de uma estimativa global da obra, e não da soma das frentes. */
  estimado: boolean;
  /** Quantas frentes ainda não têm orçamento. */
  semValor: number;
  /** O apoio que paga a obra, se houver. */
  apoio: Apoio | null;
  /** A parte do valor conhecido que o apoio cobre. */
  doApoio: number;
  /** O resto: meios próprios, por estimativa. */
  doClube: number;
  trabalhos: Trabalho[];
};

const semAcentos = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

export const CASA_DOS_BOTES = "Casa dos Botes";

/**
 * O apoio que paga a obra da Casa: o que o ficheiro da obra nomear na
 * coluna "apoio" ou, sem ela, o apoio já recebido e por aplicar cuja nota
 * fale da Casa dos Botes.
 */
function apoioDaCasa(c: ContasEmPormenor): Apoio | null {
  const nomeado = c.casa.find((t) => t.apoio)?.apoio;
  if (nomeado) return c.apoios.find((a) => a.apoio === nomeado) ?? null;
  const alvo = semAcentos(CASA_DOS_BOTES);
  return (
    c.apoios.find(
      (a) =>
        a.recebido > 0 &&
        a.porJustificar > 0 &&
        semAcentos(`${a.apoio} ${a.nota}`).includes(alvo),
    ) ?? null
  );
}

/**
 * Uma linha do ficheiro da obra cujo trabalho comece por "Estimativa" é a
 * estimativa global da obra: mede o investimento e não é uma frente.
 */
export const eEstimativaDaObra = (t: Trabalho) =>
  semAcentos(t.trabalho).startsWith("estimativa") && t.centimos > 0;

/**
 * A conta da Casa dos Botes: o valor da obra, o que o apoio cobre e o que
 * fica para o clube. Com uma estimativa global, é ela que mede a obra; sem
 * ela, conta só o que já tem valor e as frentes por orçamentar ficam sem
 * valor: o painel não inventa números.
 */
export function contaDaCasa(c: ContasEmPormenor): ContaDaCasa | null {
  const trabalhos = c.casa.filter((t) => !eEstimativaDaObra(t));
  const estimativa = c.casa.find(eEstimativaDaObra);
  if (trabalhos.length === 0 && !estimativa) return null;
  const conhecido = estimativa
    ? estimativa.centimos
    : somar(trabalhos, (t) => t.centimos);
  const apoio = apoioDaCasa(c);
  const doApoio = apoio ? Math.min(conhecido, apoio.porJustificar) : 0;
  return {
    conhecido,
    estimado: Boolean(estimativa),
    semValor: trabalhos.filter((t) => t.centimos === 0).length,
    apoio,
    doApoio,
    doClube: conhecido - doApoio,
    trabalhos,
  };
}

/** O calendário de um sítio: "botes", "cafre" ou "casa". */
export const agendaDe = (c: ContasEmPormenor, onde: string): Previsto[] =>
  c.agenda.filter((p) => p.onde === onde);
