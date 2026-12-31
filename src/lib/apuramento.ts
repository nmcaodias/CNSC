/**
 * As contas de um ano feitas a partir do livro: resultado, balanço, caixa,
 * despesa por finalidade e por atividade.
 *
 * Aqui só há contas, sem leituras: as mesmas funções servem o servidor, o
 * painel no navegador e os testes. Os dados chegam de
 * `contas-em-pormenor.ts`, que lê a pasta do Drive.
 *
 * Duas leituras, lado a lado:
 *
 * - O resultado e o balanço fazem-se pelo acréscimo: conta o que é do ano,
 *   recebido ou não, pago ou não. Cada apoio conta no ano da despesa que
 *   paga, e um apoio recebido e ainda por gastar é dívida, não rendimento.
 * - A caixa é só o dinheiro que entrou e saiu, e tem de fechar com o banco.
 *
 * O resultado mostra-se de duas maneiras, que dão o mesmo número:
 *
 * - Pelas linhas do modelo das entidades do setor não lucrativo (Portaria
 *   n.º 220/2015, demonstração dos resultados por naturezas). A linha de
 *   cada movimento decide-se pela rubrica (receitas) e pela finalidade
 *   (despesas); as vendas e os fornecimentos saem por diferença, para a
 *   soma das linhas dar sempre o resultado.
 * - Em dois andares: o resultado da atividade corrente (tudo menos a
 *   conservação dos botes) e, por baixo, a conservação dos botes com quem
 *   a financia. O que os subsídios, o seguro e os donativos não cobrem é
 *   autofinanciamento do Clube, e o resultado corrente menos esse
 *   autofinanciamento é o resultado líquido do período.
 *
 * Todos os valores em cêntimos, para as somas darem certo.
 */

import type { Estado } from "./contas";

export type Movimento = {
  id: string;
  /** AAAA-MM-DD; vazio no que se recebeu ao longo do ano, sem um dia certo. */
  data: string;
  sentido: "Receita" | "Despesa";
  rubrica: string;
  atividade: string;
  /** A quem se pagou ou de quem se recebeu. */
  quem: string;
  /** "Empresa", "Entidade pública", "Pessoa singular"; pode vir vazio. */
  natureza: string;
  centimos: number;
  /** A parte do pagamento com fatura ou recibo ligado. */
  documentado: number;
  /** "Documentado", "Documentado em parte" ou "Documento em falta". */
  estado: string;
  /** A referência dos documentos ligados: "FT 2026/12 + RC 2026/7". */
  documento: string;
  /**
   * As ligações aos PDF dos documentos, uma por referência e pela mesma
   * ordem. No site só ficam as que qualquer pessoa abre (ver
   * `soDocumentosPublicos`); as outras ficam "".
   */
  pdfs: string[];
  /** Há talão do pagamento no arquivo. */
  talao: boolean;
  /** As ligações aos PDF dos talões de pagamento. Não chegam ao site. */
  pdfsDoTalao: string[];
  /** Para que serviu o dinheiro. */
  finalidade: string;
  descricao: string;
};

export type Compromisso = {
  id: string;
  sentido: "A receber" | "A pagar";
  quem: string;
  descricao: string;
  centimos: number;
  prazo: string;
  estado: string;
  /** Para que é o dinheiro, quando tem destino: "donativos-botes". */
  para: string;
  /** O bote a que o dinheiro se destina, se for só para um. */
  bote: string;
  /** A linha do balanço: "Fornecedores", "Créditos a receber". */
  conta: string;
  /** O texto curto da linha do balanço; sem ele, vale o nome de quem. */
  rotulo: string;
  /**
   * A linha da demonstração dos resultados: "subsidios", "cmvmc" ou
   * "outros-gastos". Qualquer outra coisa cai nas vendas (a receber) ou
   * nos fornecimentos e serviços externos (a pagar).
   */
  dr: string;
};

/** As contas do balanço pela ordem do modelo; as outras vêm a seguir. */
const CONTAS_DO_ATIVO = ["Créditos a receber", "Associados e doadores"];
/** No passivo, estas vêm antes dos diferimentos; as outras, depois. */
const CONTAS_ANTES_DOS_DIFERIMENTOS = [
  "Fornecedores",
  "Estado e outros entes públicos",
];

/** Os valores a receber, pela ordem das linhas do balanço. */
export function creditos(compromissos: Compromisso[]): Compromisso[] {
  const lugar = (c: Compromisso) => {
    const i = CONTAS_DO_ATIVO.indexOf(c.conta);
    return i < 0 ? CONTAS_DO_ATIVO.length : i;
  };
  return compromissos
    .filter((c) => c.sentido === "A receber")
    .sort((a, b) => lugar(a) - lugar(b));
}

/** Os valores a pagar: os que vêm antes e depois dos diferimentos. */
export function dividas(compromissos: Compromisso[]): {
  antes: Compromisso[];
  depois: Compromisso[];
} {
  const aPagar = compromissos.filter((c) => c.sentido === "A pagar");
  const primeiro = (c: Compromisso) =>
    CONTAS_ANTES_DOS_DIFERIMENTOS.includes(c.conta);
  return {
    antes: CONTAS_ANTES_DOS_DIFERIMENTOS.flatMap((conta) =>
      aPagar.filter((c) => c.conta === conta),
    ),
    depois: aPagar.filter((c) => !primeiro(c)),
  };
}

/**
 * As finalidades de despesa e as rubricas de receita que decidem a linha
 * da demonstração dos resultados. São os nomes que a contabilidade do
 * Clube usa no livro: se mudarem lá, mudam aqui.
 */
const COMIDA_DA_FESTA =
  "Comida e bebida da festa, com almoço oferecido às tripulações";
const MERCADORIAS = [COMIDA_DA_FESTA];
/** Como o site chama a uma finalidade que no livro tem outro nome. */
export const nomeDaFinalidade = (nome: string) =>
  nome === "Comida e bebida para vender na festa" ? COMIDA_DA_FESTA : nome;
/** Os pagamentos desta rubrica já estão contados nas obras dos botes. */
const RUBRICA_DOS_BOTES = "Obras e manutenção dos botes";
/** Um valor a pagar com este destino também já está nas obras. */
const PARA_AS_OBRAS = "obras-botes";
/** No ficheiro das obras, o material que serve todos os botes. */
export const FROTA = "Frota";
const OUTROS_GASTOS = [
  "Filiações, inscrições e licenças desportivas",
  "Licenças, taxas e policiamento de eventos",
];
/**
 * "Donativos..." são os que se deram para os botes. "Donativo particular" é
 * de quem pagou uma despesa do clube: soma aos donativos, mas não aos botes.
 */
const RUBRICA_DE_SUBSIDIO = /^(Apoios|Donativo)/;
const RUBRICA_DE_INDEMNIZACAO = /^Indemniza/;

/** Um valor a receber com este destino é um donativo para os botes. */
export const DONATIVOS_PARA_OS_BOTES = "donativos-botes";
/** Na coluna do apoio de uma obra, quem a paga é a seguradora. */
export const SEGURO = "Seguro";

export type Apoio = {
  apoio: string;
  entidade: string;
  atribuido: number;
  recebido: number;
  justificado: number;
  porJustificar: number;
  /** AAAA-MM-DD, ou vazio. */
  prazo: string;
  nota: string;
  /** O ano em que o dinheiro entrou; nulo se ainda não entrou. */
  anoRecebido: number | null;
  /** A parte do apoio que paga despesa deste ano. */
  doAno: number;
  /** Dessa parte, o que paga obras dos botes. */
  botesDoAno: number;
};

/** Uma obra numa embarcação: faturada no ano, ou no plano do seguinte. */
export type Obra = {
  bote: string;
  ano: number;
  obra: string;
  /** "Recuperação", "Conservação", "Doação em espécie". */
  tipo: string;
  /** Quem a fez, ou quem a vai fazer. */
  quem: string;
  /** Zero numa cedência ou doação em espécie, que entra sem valor. */
  centimos: number;
  /** O apoio que a paga, "Seguro", ou vazio se for só do Clube. */
  apoio: string;
  /** A parte que o apoio ou o seguro pagam; no plano, o máximo legal. */
  apoioCentimos: number;
  /** No plano: a estimativa do apoio que a contabilidade do Clube faz. */
  apoioEstimado: number;
  /**
   * O que já saiu e o que falta sair. Só servem para saber se a fatura já
   * passou pelo livro: nos botes, no cafre e na Casa não se mostram.
   */
  pago: number;
  porPagar: number;
  /** Os movimentos do livro que a pagaram: "X06". */
  movimentos: string[];
  /** As zonas do modelo que a obra toca: "cavernas popa". */
  zona: string;
  nota: string;
  /**
   * Os anos de vida útil de uma obra que vai ao ativo. Sem eles, a obra é
   * um gasto do ano, de conservação e reparação.
   */
  vidaUtil?: number;
  /** AAAA-MM: o mês em que a obra ficou pronta e começa a depreciar. */
  usoDesde?: string;
  /** Os donativos dados para uma obra que vai ao ativo. */
  donativoCentimos?: number;
};

/** Uma embarcação do Clube: um bote baleeiro ou o cafre de formação. */
export type Embarcacao = {
  nome: string;
  /** A matrícula, "LP-00-B"; vazia enquanto não houver. */
  registo: string;
  /** Classificado como património regional. */
  classificado: boolean;
  /** O emblema do pano: "aguia", "ancora", "cruz", "municipio". */
  vela: string;
  tipo: "bote" | "cafre";
};

/** Uma frente da obra da Casa dos Botes, no plano do ano seguinte. */
export type Trabalho = {
  trabalho: string;
  /** A zona do modelo: "paredes", "janelas", "interior", "teto". */
  zona: string;
  /** Zero enquanto não houver orçamento. */
  centimos: number;
  estado: string;
  nota: string;
  /** O apoio que a paga, se o ficheiro o disser. */
  apoio: string;
};

/** Uma linha do calendário do ano seguinte. */
export type Previsto = {
  quando: string;
  atividade: string;
  /** "botes", "cafre" ou "casa". */
  onde: string;
  estado: string;
};

/** Uma conta de dinheiro: à ordem, a prazo ou a caixa em numerário. */
export type ContaDeDinheiro = {
  id: string;
  onde: string;
  /** Saldo a 1 de janeiro. */
  inicio: number;
  /** Saldo na data das contas. */
  fim: number;
  /** AAAA-MM-DD: o dia a que o saldo diz respeito. */
  data: string;
  nota: string;
  /** Juros do ano, que são rendimento e não passam pelo livro. */
  juros: number;
  /**
   * Juros de anos já fechados que só agora se registam. As contas aprovadas
   * não se reabrem: contam no ano em que se registam, em linha própria.
   */
  jurosAnteriores: number;
};

/** Um bem do património fixo, no mapa do regime de caixa. */
export type Bem = {
  bem: string;
  /** "Anos anteriores" ou o ano em que entrou. */
  entrada: string;
  /** Nulo enquanto não houver inventário: não é o mesmo que valer zero. */
  centimos: number | null;
  nota: string;
};

/** Uma nota às contas, escrita para publicar. */
export type NotaAsContas = { titulo: string; texto: string };

export type ContasEmPormenor = {
  ano: number;
  estado: Estado;
  movimentos: Movimento[];
  compromissos: Compromisso[];
  apoios: Apoio[];
  dinheiro: ContaDeDinheiro[];
  /** As obras dos botes faturadas no ano. */
  obras: Obra[];
  /** As obras previstas para o ano seguinte, nos botes e no cafre. */
  plano: Obra[];
  /** Os botes e o cafre; vazio se a pasta não trouxer o ficheiro. */
  frota: Embarcacao[];
  /** A obra da Casa dos Botes prevista para o ano seguinte. */
  casa: Trabalho[];
  /** O calendário do ano seguinte. */
  agenda: Previsto[];
  /** Os bens que não são botes; os botes vêm da frota. */
  patrimonio?: Bem[];
  notas?: NotaAsContas[];
};

export const PROVISORIO =
  "Contas provisórias: podem mudar até serem aprovadas em Assembleia Geral.";

export const POR_CLASSIFICAR = "Por classificar";

const somar = <T>(itens: T[], valor: (i: T) => number) =>
  itens.reduce((t, i) => t + valor(i), 0);

/** As contas do ano anterior pagas neste ficam numa rubrica própria. */
export const rubricaDoAnoAnterior = (ano: number) =>
  `Compromissos de ${ano - 1} pagos em ${ano}`;

/** Uma obra que está no ativo, com o que já se depreciou. */
export type ObraNoAtivo = {
  obra: Obra;
  /** O que custou. */
  custo: number;
  depreciacao: number;
  /** O subsídio e os donativos que a pagaram. */
  financiamento: number;
  /** A parte desse financiamento reconhecida no ano, ao ritmo do desgaste. */
  reconhecido: number;
};

/**
 * As obras do ano que são investimento: grandes recuperações, que servem o
 * bote durante anos. Depreciam-se por meses, a contar do mês em que ficaram
 * prontas, e o financiamento reconhece-se ao mesmo ritmo.
 */
export function obrasNoAtivo(c: ContasEmPormenor): ObraNoAtivo[] {
  return c.obras
    .filter((o) => o.vidaUtil)
    .map((obra) => {
      const mes = Number(obra.usoDesde?.slice(5, 7)) || 1;
      const parte = (13 - mes) / (obra.vidaUtil! * 12);
      const financiamento =
        (obra.apoio === SEGURO ? 0 : obra.apoioCentimos) +
        (obra.donativoCentimos ?? 0);
      return {
        obra,
        custo: obra.centimos,
        depreciacao: Math.round(obra.centimos * parte),
        financiamento,
        reconhecido: Math.round(financiamento * parte),
      };
    });
}

export type Apuramento = {
  /** O que as obras levadas ao ativo mudam nestas contas; zeros sem elas. */
  ativoFixo: {
    custo: number;
    depreciacao: number;
    liquido: number;
    financiamento: number;
    reconhecido: number;
    /** O financiamento que fica nos fundos patrimoniais. */
    porReconhecer: number;
    /** O que tudo isto soma ao resultado. */
    noResultado: number;
  };
  // Resultado
  recebido: number;
  aReceber: number;
  /** Apoio recebido em anos anteriores, para despesa deste ano. */
  deAntes: number;
  /** Apoio recebido este ano, para despesa de anos seguintes. */
  paraDepois: number;
  juros: number;
  rendimentos: number;
  /** Pago este ano, sem as contas do ano anterior. */
  pagoDoAno: number;
  /** Contas do ano anterior pagas neste. */
  doAnoAnterior: number;
  aPagar: number;
  gastos: number;
  resultado: number;
  // O mesmo resultado em dois andares: as atividades e os botes
  /** As obras dos botes faturadas no ano. */
  investimento: number;
  /** A parte do investimento paga pelos apoios do ano. */
  apoioAosBotes: number;
  /** A parte paga pelo seguro. */
  seguro: number;
  /** Donativos para os botes, recebidos ou prometidos. */
  donativos: number;
  /** Desses, os que ainda não entraram. */
  donativosPorReceber: number;
  /** O que sobra do investimento: sai do excedente das atividades. */
  meiosProprios: number;
  /** Os rendimentos sem o que veio para pagar as obras dos botes. */
  rendimentosDasAtividades: number;
  /** Os gastos sem as obras dos botes. */
  gastosDasAtividades: number;
  excedente: number;
  /** O resultado se os donativos prometidos não chegarem a entrar. */
  semDonativosPorReceber: number;
  /**
   * As linhas da demonstração dos resultados por naturezas. Os gastos vêm
   * em valor positivo; quem mostra é que lhes põe o sinal.
   */
  naturezas: {
    vendas: number;
    subsidios: number;
    mercadorias: number;
    /** Fornecimentos e serviços externos: conservação dos botes. */
    fseDosBotes: number;
    /** Fornecimentos e serviços externos: os restantes. */
    fseRestantes: number;
    outrosRendimentos: number;
    outrosGastos: number;
    /** O desgaste do ano das obras que estão no ativo. */
    depreciacoes: number;
    /** Resultado antes de depreciações, financiamento e impostos. */
    antesDeJuros: number;
  };
  /** Indicadores, de 0 a 1 (a liquidez é um quociente); nulo sem divisor. */
  indicadores: {
    /** Subsídio, seguro e donativos a dividir pelo gasto com os botes. */
    financiamentoExterno: number | null;
    /** Fundos patrimoniais a dividir pelo total do ativo. */
    autonomia: number | null;
    /** Caixa e depósitos a dividir pelas dívidas, sem os diferimentos. */
    liquidez: number | null;
    /** Subsídios e doações a dividir pelos rendimentos do período. */
    pesoDosSubsidios: number | null;
  };
  // Balanço
  /** Apoios já recebidos e ainda por gastar. */
  porAplicar: number;
  dinheiro: number;
  /** O que o Clube tem: dinheiro mais valores a receber. */
  ativo: number;
  /** O que o Clube deve: valores a pagar mais apoios por gastar. */
  passivo: number;
  fundos: number;
  fundosNoInicio: number;
  /** O que falta para os fundos fecharem depois de somar o resultado. */
  acerto: number;
};

/** O resultado do ano e o balanço, pelo acréscimo. */
export function apurar(c: ContasEmPormenor): Apuramento {
  const anterior = rubricaDoAnoAnterior(c.ano);
  let recebido = 0;
  let pago = 0;
  let doAnoAnterior = 0;
  for (const m of c.movimentos) {
    if (m.sentido === "Receita") recebido += m.centimos;
    else {
      pago += m.centimos;
      if (m.rubrica === anterior) doAnoAnterior += m.centimos;
    }
  }

  const de = (sentido: Compromisso["sentido"]) =>
    somar(
      c.compromissos.filter((x) => x.sentido === sentido),
      (x) => x.centimos,
    );
  const aReceber = de("A receber");
  const aPagar = de("A pagar");

  // Só os apoios cujo dinheiro já entrou mexem nestas contas: o apoio
  // contratado e por receber está em "a receber".
  const pagos = c.apoios.filter((a) => a.recebido > 0);
  const deAnosAnteriores = pagos.filter(
    (a) => a.anoRecebido !== null && a.anoRecebido < c.ano,
  );
  const porAplicar = somar(pagos, (a) => a.porJustificar);
  const deAntes = somar(deAnosAnteriores, (a) => a.doAno);
  const paraDepois = somar(
    pagos.filter((a) => a.anoRecebido === c.ano),
    (a) => a.recebido - a.doAno,
  );

  const juros = somar(c.dinheiro, (d) => d.juros + d.jurosAnteriores);
  const inicio = somar(c.dinheiro, (d) => d.inicio);
  const dinheiro = somar(c.dinheiro, (d) => d.fim);

  // As grandes recuperações saem dos gastos e entram no ativo; o que as
  // financiou sai dos rendimentos e fica nos fundos patrimoniais.
  const noAtivo = obrasNoAtivo(c);
  const custo = somar(noAtivo, (o) => o.custo);
  const depreciacao = somar(noAtivo, (o) => o.depreciacao);
  const financiamento = somar(noAtivo, (o) => o.financiamento);
  const reconhecido = somar(noAtivo, (o) => o.reconhecido);
  const ativoFixo = {
    custo,
    depreciacao,
    liquido: custo - depreciacao,
    financiamento,
    reconhecido,
    porReconhecer: financiamento - reconhecido,
    noResultado: custo - depreciacao - financiamento + reconhecido,
  };

  const rendimentos =
    recebido +
    aReceber +
    deAntes -
    paraDepois +
    juros -
    financiamento +
    reconhecido;
  const gastos = pago - doAnoAnterior + aPagar - custo + depreciacao;
  const resultado = rendimentos - gastos;

  // A 1 de janeiro o Clube devia o que faltava gastar dos apoios de anos
  // anteriores e as contas do ano anterior que só pagou neste.
  const antesPorGastar = somar(
    deAnosAnteriores,
    (a) => a.doAno + a.porJustificar,
  );
  const ativo = dinheiro + aReceber + ativoFixo.liquido;
  const passivo = aPagar + porAplicar;
  const fundos = ativo - passivo;
  const fundosNoInicio = inicio - antesPorGastar - doAnoAnterior;

  // Os botes: o que se investiu e quem pagou. O resto são as atividades.
  const investimento = somar(c.obras, (o) => o.centimos);
  const apoioAosBotes = somar(c.apoios, (x) => x.botesDoAno);
  const seguro = somar(
    c.obras.filter((o) => o.apoio === SEGURO),
    (o) => o.apoioCentimos,
  );
  const donativosPorReceber = somar(
    c.compromissos.filter(
      (x) => x.sentido === "A receber" && x.para === DONATIVOS_PARA_OS_BOTES,
    ),
    (x) => x.centimos,
  );
  const donativos =
    donativosPorReceber +
    somar(
      c.movimentos.filter(
        (m) => m.sentido === "Receita" && m.rubrica.startsWith("Donativos"),
      ),
      (m) => m.centimos,
    );
  const deFora = apoioAosBotes + seguro + donativos;
  // A atividade corrente é a mesma, vão as obras ao ativo ou não.
  const rendimentosDasAtividades =
    rendimentos + financiamento - reconhecido - deFora;
  const gastosDasAtividades = gastos + custo - depreciacao - investimento;

  // Por naturezas: cada rubrica de receita e cada finalidade de despesa na
  // sua linha do modelo. As contas do ano anterior ficam de fora.
  const doPeriodo = c.movimentos.filter((m) => m.rubrica !== anterior);
  const doLivro = (
    sentido: Movimento["sentido"],
    serve: (m: Movimento) => boolean,
  ) =>
    somar(
      doPeriodo.filter((m) => m.sentido === sentido && serve(m)),
      (m) => m.centimos,
    );
  const porLiquidar = (dr: string) =>
    somar(
      c.compromissos.filter((x) => x.dr === dr),
      (x) => x.centimos,
    );
  const subsidios =
    doLivro("Receita", (m) => RUBRICA_DE_SUBSIDIO.test(m.rubrica)) +
    porLiquidar("subsidios") +
    deAntes -
    paraDepois -
    financiamento;
  const outrosRendimentos =
    doLivro("Receita", (m) => RUBRICA_DE_INDEMNIZACAO.test(m.rubrica)) +
    reconhecido;
  const mercadorias =
    doLivro("Despesa", (m) => MERCADORIAS.includes(m.finalidade)) +
    porLiquidar("cmvmc");
  const outrosGastos =
    doLivro("Despesa", (m) => OUTROS_GASTOS.includes(m.finalidade)) +
    porLiquidar("outros-gastos");
  const fse = gastos - depreciacao - mercadorias - outrosGastos;
  const razao = (parte: number, todo: number) => (todo ? parte / todo : null);

  return {
    ativoFixo,
    recebido,
    aReceber,
    deAntes,
    paraDepois,
    juros,
    rendimentos,
    pagoDoAno: pago - doAnoAnterior,
    doAnoAnterior,
    aPagar,
    gastos,
    resultado,
    investimento,
    apoioAosBotes,
    seguro,
    donativos,
    donativosPorReceber,
    meiosProprios: investimento - deFora,
    rendimentosDasAtividades,
    gastosDasAtividades,
    excedente: rendimentosDasAtividades - gastosDasAtividades,
    semDonativosPorReceber: resultado - donativosPorReceber,
    naturezas: {
      vendas: rendimentos - subsidios - outrosRendimentos - juros,
      subsidios,
      mercadorias,
      fseDosBotes: investimento - custo,
      fseRestantes: fse - (investimento - custo),
      outrosRendimentos,
      outrosGastos,
      depreciacoes: depreciacao,
      antesDeJuros: resultado - juros + depreciacao,
    },
    indicadores: {
      financiamentoExterno: razao(deFora, investimento),
      autonomia: razao(fundos, ativo),
      liquidez: razao(dinheiro, aPagar),
      pesoDosSubsidios: razao(subsidios, rendimentos),
    },
    porAplicar,
    dinheiro,
    ativo,
    passivo,
    fundos,
    fundosNoInicio,
    acerto: fundos - fundosNoInicio - resultado - ativoFixo.porReconhecer,
  };
}

/** Um movimento, ou uma obra, por baixo de uma parcela. */
export type Pormenor = {
  /** AAAA-MM-DD, ou vazio. */
  data: string;
  descricao: string;
  quem: string;
  /** Com sinal: os gastos são negativos. */
  centimos: number;
};

/** De que é feita uma linha da demonstração dos resultados. */
export type Parcela = {
  nome: string;
  /** Com sinal: os gastos são negativos. */
  centimos: number;
  /** O que se conta por baixo: movimentos do livro ou obras. */
  unidade: "movimento" | "obra";
  /** Quantos são; zero se a parcela não vem do livro nem das obras. */
  contagem: number;
  pormenor: Pormenor[];
  /**
   * Recebimentos de pessoas singulares com o nome escrito: mostra-se só o
   * total da parcela, sem os movimentos.
   */
  reservada: boolean;
};

export type LinhaDosResultados = {
  chave: string;
  nome: string;
  /** Com sinal: os gastos são negativos. */
  centimos: number;
  /** As parcelas somam sempre ao valor da linha. */
  parcelas: Parcela[];
};

export type DetalheDosResultados = {
  rendimentos: { centimos: number; linhas: LinhaDosResultados[] };
  gastos: { centimos: number; linhas: LinhaDosResultados[] };
};

/**
 * Os rótulos com que o livro público trata quem paga quotas e licenças. Um
 * recebimento de pessoa singular com outro nome não se mostra movimento a
 * movimento.
 */
const ROTULOS_DE_PESSOAS = [
  "Sócio",
  "Sócios",
  "Pescador",
  "Pescadores",
  // O rótulo de quem dá: já não é um nome, por isso não se esconde outra vez.
  "Particular",
];
const PESSOA_SINGULAR = "Pessoa singular";

/** O que aparece em vez do nome de uma pessoa singular, ver nomesReservados. */
export const NOME_RESERVADO = "Fornecedor em nome individual";

/**
 * Os nomes de pessoas singulares que, enquanto as contas estão em
 * conferência ("Provisório"), não se destacam nos títulos nem nos gráficos.
 * No site as contas já chegam sem esses nomes (ver `semNomesDePessoas`):
 * isto fica como segunda proteção. Num ano aprovado ou num orçamento a
 * lista vem vazia.
 */
export function nomesReservados(c: ContasEmPormenor): ReadonlySet<string> {
  if (c.estado !== "Provisório") return new Set();
  return new Set(
    c.movimentos
      .filter(
        (m) =>
          m.natureza === PESSOA_SINGULAR &&
          !ROTULOS_DE_PESSOAS.includes(m.quem),
      )
      .map((m) => m.quem),
  );
}

/** O id do ficheiro numa ligação do Drive: ".../d/<id>/..." ou "...?id=<id>". */
export function idDaLigacao(ligacao: string): string | undefined {
  return (
    /\/d\/([\w-]+)/.exec(ligacao)?.[1] ?? /[?&]id=([\w-]+)/.exec(ligacao)?.[1]
  );
}

/**
 * Só ficam as ligações que qualquer pessoa consegue abrir: as dos
 * documentos que estão na pasta pública "Documentos do livro de despesas"
 * (`publicos`, o id de cada ficheiro e o seu nome). Os talões da coluna
 * "pdf_talao" nunca ficam (podem trazer o IBAN). Os documentos de pagamentos
 * a pessoas singulares trazem nome, morada e NIF: só abrem as cópias com
 * esses dados tapados, que têm "dados-tapados" no nome do ficheiro. O
 * original, se alguém o puser na pasta pública por engano, não se mostra.
 *
 * No lugar de uma ligação que sai fica "", para as outras continuarem a par
 * das referências da coluna Documento.
 */
export function soDocumentosPublicos(
  anos: ContasEmPormenor[],
  publicos: ReadonlyMap<string, string>,
): ContasEmPormenor[] {
  const abre = (ligacao: string, singular: boolean) => {
    const id = idDaLigacao(ligacao);
    const nome = id === undefined ? undefined : publicos.get(id);
    return nome !== undefined && (!singular || /dados-tapados/i.test(nome));
  };
  return anos.map((c) => ({
    ...c,
    movimentos: c.movimentos.map((m) => ({
      ...m,
      pdfs: m.pdfs.map((p) =>
        abre(p, m.natureza === PESSOA_SINGULAR) ? p : "",
      ),
      pdfsDoTalao: [],
    })),
  }));
}

/** O que aparece em vez do nome de uma pessoa singular de quem se recebeu. */
export const PARTICULAR = "Particular";

/** "João Silva" → expressão que o encontra no meio de outro texto. */
const procurar = (nome: string) =>
  new RegExp(nome.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");

/** Troca o texto de todas as cadeias, a qualquer profundidade. */
function trocarTextos<T>(valor: T, trocar: (s: string) => string): T {
  if (typeof valor === "string") return trocar(valor) as T;
  if (Array.isArray(valor))
    return valor.map((v) => trocarTextos(v, trocar)) as T;
  if (valor && typeof valor === "object")
    return Object.fromEntries(
      Object.entries(valor).map(([k, v]) => [k, trocarTextos(v, trocar)]),
    ) as T;
  return valor;
}

/**
 * Tira das contas os nomes de pessoas singulares, em todos os anos e em
 * todos os campos: no livro, nos créditos e dívidas, nas obras, no plano e
 * nas notas. Um fornecedor passa a "Fornecedor em nome individual" e quem
 * pagou ao clube a "Particular"; os rótulos ("Sócio", "Pescador") ficam.
 * Corre no servidor, antes de as contas chegarem à página: o nome não vai
 * nem no texto nem nos dados escondidos.
 *
 * Os nomes vêm da coluna "natureza" do livro. Uma pessoa que só apareça
 * nos créditos e dívidas, sem nenhum movimento no livro, não é apanhada:
 * nesse caso o ficheiro deve trazer já o rótulo em vez do nome.
 */
export function semNomesDePessoas(
  anos: ContasEmPormenor[],
): ContasEmPormenor[] {
  const nomes = new Map<string, string>();
  for (const c of anos)
    for (const m of c.movimentos) {
      const quem = m.quem.trim();
      if (
        m.natureza !== PESSOA_SINGULAR ||
        !quem ||
        ROTULOS_DE_PESSOAS.includes(quem)
      )
        continue;
      if (m.sentido === "Despesa" || !nomes.has(quem))
        nomes.set(quem, m.sentido === "Despesa" ? NOME_RESERVADO : PARTICULAR);
    }
  if (nomes.size === 0) return anos;
  // Os nomes mais compridos primeiro: "Ana Maria Silva" antes de "Ana Maria".
  const trocas = [...nomes]
    .sort(([a], [b]) => b.length - a.length)
    .map(([nome, rotulo]) => [procurar(nome), rotulo] as const);
  const trocar = (s: string) =>
    trocas.reduce((t, [nome, rotulo]) => t.replace(nome, rotulo), s);
  return anos.map((c) => trocarTextos(c, trocar));
}

/**
 * "Proposta de Fulano, de 26-10-2026" → "Fulano": quem faz a obra, sem a
 * referência interna da proposta.
 */
const soNome = (quem: string) =>
  quem
    .replace(/^proposta de\s+/i, "")
    .replace(/,\s*de\s+\d{1,2}-\d{1,2}-\d{4}$/, "");

/**
 * Tira o que é de trabalho interno: as notas das obras, da Casa e das contas
 * de dinheiro (quem contou, quem estimou, o que falta), a referência das
 * propostas e o nome de quem doa em espécie. Corre no servidor: não basta
 * não mostrar, porque o que chega à página lê-se no código-fonte. A nota de
 * cada apoio fica, porque é escrita para publicar. O calendário da obra da
 * Casa também sai, enquanto não houver datas certas.
 */
export function semNotasInternas(anos: ContasEmPormenor[]): ContasEmPormenor[] {
  const limpar = (o: Obra): Obra => ({
    ...o,
    quem: /^doação/i.test(o.tipo) ? PARTICULAR : soNome(o.quem),
    nota: "",
  });
  return anos.map((c) => ({
    ...c,
    obras: c.obras.map(limpar),
    plano: c.plano.map(limpar),
    casa: c.casa.map((t) => ({ ...t, estado: "", nota: "" })),
    dinheiro: c.dinheiro.map((d) => ({ ...d, nota: "" })),
    agenda: c.agenda.filter((p) => p.onde !== "casa"),
  }));
}

/** O nome a mostrar num título ou gráfico. */
export const nomePublico = (reservados: ReadonlySet<string>, quem: string) =>
  reservados.has(quem) ? NOME_RESERVADO : quem;

/**
 * Quantas despesas há em cada estado do documento: o contador do topo das
 * contas. Conta os pagamentos do livro, não os valores.
 */
export function documentacao(c: ContasEmPormenor): {
  total: number;
  documentado: number;
  emParte: number;
  emFalta: number;
  /** Cêntimos pagos e, desses, os que têm documento. */
  valor: number;
  valorDocumentado: number;
} {
  const despesas = c.movimentos.filter((m) => m.sentido === "Despesa");
  const com = (estado: string) =>
    despesas.filter((m) => m.estado === estado).length;
  return {
    total: despesas.length,
    documentado: com("Documentado"),
    emParte: com("Documentado em parte"),
    emFalta: com("Documento em falta"),
    valor: somar(despesas, (m) => m.centimos),
    valorDocumentado: somar(despesas, (m) => m.documentado),
  };
}

/** Referências de fatura, fatura-recibo, fatura simplificada ou recibo. */
const FISCAL = /^(FT|FR|FS|FAC|RC)\b/;
/** Declarações de pagamento emitidas pelo próprio Clube: "DC DP-2026-01". */
const DECLARACAO = /^DC DP-/;

/**
 * Que documento sustenta cada pagamento. "Ter documento" não chega: uma
 * fatura prova mais do que uma declaração feita pelo próprio Clube, e o
 * leitor tem de ver a diferença.
 */
export function tiposDeDocumento(
  c: ContasEmPormenor,
): { nome: string; pagamentos: number; centimos: number }[] {
  const grupos = [
    { nome: "com fatura ou recibo", serve: (d: string) => FISCAL.test(d) },
    {
      nome: "com declaração de pagamento emitida pelo clube",
      serve: (d: string) => DECLARACAO.test(d),
    },
    {
      nome: "com outro comprovativo, como guia, apólice, licença ou bilhete",
      serve: (d: string) => !FISCAL.test(d) && !DECLARACAO.test(d),
    },
  ];
  const despesas = c.movimentos.filter(
    (m) => m.sentido === "Despesa" && m.estado !== "Documento em falta",
  );
  return grupos
    .map(({ nome, serve }) => {
      const meus = despesas.filter((m) => serve(m.documento.trim()));
      return {
        nome,
        pagamentos: meus.length,
        centimos: somar(meus, (m) => m.documentado),
      };
    })
    .filter((g) => g.pagamentos > 0);
}

export type LinhaDoMapa = { nome: string; centimos: number };
export type GrupoDoMapa = {
  nome: string;
  centimos: number;
  linhas: LinhaDoMapa[];
};

/**
 * O mapa de pagamentos e recebimentos do regime de caixa, com os grupos e
 * as linhas do anexo 17 da Portaria n.º 220/2015. A linha decide-se pela
 * rubrica (receitas) e pela finalidade (despesas); o que não se reconhece
 * cai em "Outros" ou "Outras", para os totais darem sempre os do livro.
 * Os juros não estão no livro: vêm da posição de caixa. O que ainda sobrar
 * é `porConfirmar`, e nunca se junta a outra linha.
 */
export function mapaDeCaixa(c: ContasEmPormenor): {
  recebimentos: GrupoDoMapa[];
  pagamentos: GrupoDoMapa[];
  recebido: number;
  pago: number;
  porConfirmar: number;
} {
  const daReceita = (m: Movimento) => {
    if (/^(Quotas|Joias)/.test(m.rubrica)) return "Joias e quotas";
    if (/^Donativo/.test(m.rubrica)) return "Doações";
    if (/^Apoios/.test(m.rubrica)) return "Subsídios";
    if (/^(Festival|Festa|Bar|Licenças)/.test(m.rubrica)) return "Atividades";
    return "Outros";
  };
  const daDespesa = (m: Movimento) => {
    const f = m.finalidade;
    if (/eletricidade|água da sede/i.test(m.descricao))
      return "Água, eletricidade e gás";
    if (/^Seguros/.test(f)) return "Seguros";
    if (/^aluguer/i.test(m.descricao)) return "Rendas e alugueres";
    if (/^Botes/.test(f)) return "Manutenção";
    if (/^Sede/.test(f))
      return /^Festival/.test(m.atividade)
        ? "Despesas específicas das atividades"
        : "Manutenção";
    if (/^Deslocações/.test(f)) return "Representação e deslocações";
    if (/^Comunicações/.test(f))
      return /comunicaç/i.test(m.descricao) ? "Comunicações" : "Outras";
    return f ? "Despesas específicas das atividades" : "Outras";
  };
  const agrupar = (
    movimentos: Movimento[],
    linhaDe: (m: Movimento) => string,
    ordem: string[],
  ): LinhaDoMapa[] =>
    ordem
      .map((nome) => ({
        nome,
        centimos: somar(
          movimentos.filter((m) => linhaDe(m) === nome),
          (m) => m.centimos,
        ),
      }))
      .filter((l) => l.centimos !== 0);
  const grupo = (nome: string, linhas: LinhaDoMapa[]): GrupoDoMapa => ({
    nome,
    linhas,
    centimos: somar(linhas, (l) => l.centimos),
  });

  const investidos = new Set(obrasNoAtivo(c).flatMap((o) => o.obra.movimentos));
  const despesas = c.movimentos.filter((m) => m.sentido === "Despesa");
  const receitas = c.movimentos.filter((m) => m.sentido === "Receita");
  const comercial = (m: Movimento) => /^Prestação/.test(m.rubrica);
  const juros = somar(c.dinheiro, (d) => d.juros);
  const jurosAnteriores = somar(c.dinheiro, (d) => d.jurosAnteriores);
  const recebimentos = [
    grupo(
      "Recebimentos da atividade",
      agrupar(
        receitas.filter((m) => !comercial(m)),
        daReceita,
        ["Joias e quotas", "Atividades", "Doações", "Subsídios", "Outros"],
      ),
    ),
    grupo(
      "Recebimentos comerciais",
      agrupar(receitas.filter(comercial), () => "Prestação de serviços", [
        "Prestação de serviços",
      ]),
    ),
    grupo(
      "Recebimentos de capitais",
      [
        { nome: "Juros de depósitos", centimos: juros },
        {
          nome: `Juros de anos anteriores, registados em ${c.ano}`,
          centimos: jurosAnteriores,
        },
      ].filter((l) => l.centimos !== 0),
    ),
  ].filter((g) => g.linhas.length > 0);
  const pagamentos = [
    grupo(
      "Funcionamento",
      agrupar(
        despesas.filter((m) => !investidos.has(m.id)),
        daDespesa,
        [
          "Seguros",
          "Rendas e alugueres",
          "Manutenção",
          "Água, eletricidade e gás",
          "Representação e deslocações",
          "Comunicações",
          "Despesas específicas das atividades",
          "Outras",
        ],
      ),
    ),
    // Só o que está no ativo e já foi pago.
    grupo(
      "Investimento",
      agrupar(
        despesas.filter((m) => investidos.has(m.id)),
        () => "Grandes recuperações dos botes",
        ["Grandes recuperações dos botes"],
      ),
    ),
  ];
  const recebido = somar(recebimentos, (g) => g.centimos);
  const pago = somar(pagamentos, (g) => g.centimos);
  const caixa = fazerCaixa(c);
  return {
    recebimentos,
    pagamentos,
    recebido,
    pago,
    porConfirmar: caixa.fim - caixa.inicio - recebido + pago,
  };
}

/** O mapa do património fixo: os botes do Clube e os outros bens. */
export function patrimonioFixo(
  c: ContasEmPormenor,
): (Bem & { historico: boolean })[] {
  return [
    ...c.frota
      .filter((e) => e.tipo === "bote")
      .map((e) => ({
        bem: `Bote baleeiro ${e.nome}${e.registo ? `, ${e.registo}` : ""}`,
        entrada: "Anos anteriores",
        centimos: null,
        nota: "",
        // Os botes são património regional; o resto é equipamento.
        historico: true,
      })),
    ...obrasNoAtivo(c).map(({ obra, custo }) => ({
      bem: `Recuperação do bote ${obra.bote}: ${obra.obra.charAt(0).toLowerCase()}${obra.obra.slice(1)}`,
      entrada: String(obra.ano),
      centimos: custo,
      nota: "",
      historico: true,
    })),
    ...(c.patrimonio ?? []).map((b) => ({ ...b, historico: false })),
  ];
}

/** Um recebimento que traz o nome de uma pessoa, e não um rótulo. */
export const temNomeDePessoa = (m: Movimento) =>
  m.sentido === "Receita" &&
  m.natureza === PESSOA_SINGULAR &&
  !ROTULOS_DE_PESSOAS.includes(m.quem);

/**
 * A demonstração dos resultados aberta em três níveis: rendimentos e
 * gastos, as linhas do modelo, e de que é feita cada linha. As receitas
 * vão por rubrica do livro, os valores por receber e por pagar um a um, os
 * subsídios de outros períodos e os diferidos, as mercadorias por
 * fornecedor, a conservação dos botes por bote e os restantes gastos pelo
 * que o Clube comprou. Se as parcelas de uma linha não somarem ao valor da
 * linha, aparece uma parcela de diferença: nunca se esconde.
 */
export function detalheDosResultados(
  c: ContasEmPormenor,
): DetalheDosResultados {
  const a = apurar(c);
  const anterior = rubricaDoAnoAnterior(c.ano);
  const doPeriodo = c.movimentos.filter((m) => m.rubrica !== anterior);
  const receitas = doPeriodo.filter((m) => m.sentido === "Receita");
  const despesas = doPeriodo.filter((m) => m.sentido === "Despesa");
  const reservados = nomesReservados(c);
  const publico = (quem: string) => nomePublico(reservados, quem);

  /** Parcelas em valor absoluto; o sinal põe-se no fim. */
  const doLivro = (
    movimentos: Movimento[],
    chave: (m: Movimento) => string,
    comQuem: boolean,
  ): Parcela[] => {
    const grupos = new Map<string, Movimento[]>();
    for (const m of movimentos) {
      const k = chave(m) || POR_CLASSIFICAR;
      grupos.set(k, [...(grupos.get(k) ?? []), m]);
    }
    return [...grupos]
      .map(([nome, ms]): Parcela => {
        const reservada = ms.some(temNomeDePessoa);
        return {
          nome,
          centimos: somar(ms, (m) => m.centimos),
          unidade: "movimento",
          contagem: ms.length,
          reservada,
          pormenor: reservada
            ? []
            : [...ms]
                .sort((x, y) =>
                  x.data < y.data ? -1 : x.data > y.data ? 1 : 0,
                )
                .map((m) => ({
                  data: m.data,
                  descricao: m.descricao,
                  quem: comQuem ? publico(m.quem) : "",
                  centimos: m.centimos,
                })),
        };
      })
      .sort((x, y) => y.centimos - x.centimos);
  };
  const uma = (nome: string, centimos: number): Parcela[] =>
    centimos === 0
      ? []
      : [
          {
            nome,
            centimos,
            unidade: "movimento",
            contagem: 0,
            pormenor: [],
            reservada: false,
          },
        ];
  const porLiquidar = (serve: (x: Compromisso) => boolean, prefixo: string) =>
    c.compromissos
      .filter(serve)
      .flatMap((x) =>
        uma(
          prefixo +
            (reservados.has(x.quem) ? NOME_RESERVADO : x.rotulo || x.quem),
          x.centimos,
        ),
      );

  const subsidio = (m: Movimento) => RUBRICA_DE_SUBSIDIO.test(m.rubrica);
  const indemnizacao = (m: Movimento) =>
    RUBRICA_DE_INDEMNIZACAO.test(m.rubrica);
  const mercadoria = (m: Movimento) => MERCADORIAS.includes(m.finalidade);
  const outroGasto = (m: Movimento) => OUTROS_GASTOS.includes(m.finalidade);

  const obrasPorBote = new Map<string, Obra[]>();
  for (const o of c.obras.filter((x) => !x.vidaUtil))
    obrasPorBote.set(o.bote, [...(obrasPorBote.get(o.bote) ?? []), o]);
  const dosBotes = [...obrasPorBote]
    .map(
      ([bote, obras]): Parcela => ({
        nome: bote === FROTA ? "Material comum aos botes" : bote,
        centimos: somar(obras, (o) => o.centimos),
        unidade: "obra",
        contagem: obras.length,
        reservada: false,
        pormenor: obras.map((o) => ({
          data: "",
          descricao: o.obra,
          quem: publico(o.quem),
          centimos: o.centimos,
        })),
      }),
    )
    .sort((x, y) => y.centimos - x.centimos);

  const linha = (
    chave: string,
    nome: string,
    sinal: 1 | -1,
    valor: number,
    parcelas: Parcela[],
  ): LinhaDosResultados => {
    const falta = valor - somar(parcelas, (p) => p.centimos);
    const todas = [...parcelas, ...uma("Outros, por diferença", falta)];
    return {
      chave,
      nome,
      centimos: sinal * valor,
      parcelas: todas.map((p) => ({
        ...p,
        centimos: sinal * p.centimos,
        pormenor: p.pormenor.map((x) => ({
          ...x,
          centimos: sinal * x.centimos,
        })),
      })),
    };
  };
  const { naturezas } = a;

  return {
    rendimentos: {
      centimos: a.rendimentos,
      linhas: [
        linha("vendas", "Vendas e serviços prestados", 1, naturezas.vendas, [
          ...doLivro(
            receitas.filter((m) => !subsidio(m) && !indemnizacao(m)),
            (m) => m.rubrica,
            true,
          ),
          ...porLiquidar(
            (x) => x.sentido === "A receber" && x.dr !== "subsidios",
            "Por receber: ",
          ),
        ]),
        linha(
          "subsidios",
          "Subsídios, doações e legados à exploração",
          1,
          naturezas.subsidios,
          [
            ...doLivro(receitas.filter(subsidio), (m) => m.rubrica, true),
            ...porLiquidar((x) => x.dr === "subsidios", "Por receber: "),
            ...uma(
              `Subsídio recebido em anos anteriores, reconhecido em ${c.ano}`,
              a.deAntes,
            ),
            ...uma(
              `Subsídio recebido em ${c.ano}, diferido para gastos de anos seguintes`,
              -a.paraDepois,
            ),
            ...uma(
              "Subsídios e donativos para obras que estão no ativo: ficam nos fundos patrimoniais",
              -a.ativoFixo.financiamento,
            ),
          ],
        ),
        linha(
          "outros-rendimentos",
          "Outros rendimentos",
          1,
          naturezas.outrosRendimentos,
          [
            ...doLivro(receitas.filter(indemnizacao), (m) => m.rubrica, true),
            ...uma(
              "Subsídios e donativos ao investimento, parte do ano",
              a.ativoFixo.reconhecido,
            ),
          ],
        ),
        linha(
          "juros",
          "Juros e rendimentos similares obtidos",
          1,
          a.juros,
          c.dinheiro.flatMap((d) => [
            ...uma(d.onde, d.juros),
            ...uma(
              `${d.onde}: juros de anos anteriores, registados em ${c.ano}`,
              d.jurosAnteriores,
            ),
          ]),
        ),
      ],
    },
    gastos: {
      centimos: -a.gastos,
      linhas: [
        linha(
          "mercadorias",
          "Custo das mercadorias vendidas e das matérias consumidas",
          -1,
          naturezas.mercadorias,
          [
            ...doLivro(
              despesas.filter(mercadoria),
              (m) => publico(m.quem),
              false,
            ),
            ...porLiquidar((x) => x.dr === "cmvmc", "Por pagar: "),
          ],
        ),
        linha(
          "fse-botes",
          "Fornecimentos e serviços externos: conservação e reparação dos botes",
          -1,
          naturezas.fseDosBotes,
          dosBotes,
        ),
        linha(
          "fse-restantes",
          "Fornecimentos e serviços externos: restantes",
          -1,
          naturezas.fseRestantes,
          [
            ...doLivro(
              despesas.filter(
                (m) =>
                  !mercadoria(m) &&
                  !outroGasto(m) &&
                  m.rubrica !== RUBRICA_DOS_BOTES,
              ),
              (m) => m.finalidade,
              true,
            ),
            ...porLiquidar(
              (x) =>
                x.sentido === "A pagar" &&
                x.dr !== "cmvmc" &&
                x.dr !== "outros-gastos" &&
                x.para !== PARA_AS_OBRAS,
              "Por pagar: ",
            ),
          ],
        ),
        linha("outros-gastos", "Outros gastos", -1, naturezas.outrosGastos, [
          ...doLivro(despesas.filter(outroGasto), (m) => m.finalidade, true),
          ...porLiquidar((x) => x.dr === "outros-gastos", "Por pagar: "),
        ]),
        ...(naturezas.depreciacoes > 0
          ? [
              linha(
                "depreciacoes",
                "Gastos de depreciação e de amortização",
                -1,
                naturezas.depreciacoes,
                obrasNoAtivo(c).flatMap((o) =>
                  uma(`${o.obra.bote}, ${o.obra.vidaUtil} anos`, o.depreciacao),
                ),
              ),
            ]
          : []),
      ],
    },
  };
}

export type Caixa = {
  inicio: number;
  recebido: number;
  pago: number;
  /** Juros e acertos: o que mexeu no dinheiro sem passar pelo livro. */
  outros: number;
  fim: number;
  pagamentos: number;
  /** Despesa com fatura ou recibo ligado ao pagamento. */
  documentado: number;
  /** Pagamentos ainda sem o documento todo. */
  emFalta: number;
  /** Pagamentos com pelo menos um PDF ligado, do documento ou do talão. */
  comPdf: number;
  /** AAAA-MM-DD: o dia mais recente a que os saldos dizem respeito. */
  data: string;
};

/** A caixa: do dinheiro de 1 de janeiro ao da data das contas. */
export function fazerCaixa(c: ContasEmPormenor): Caixa {
  const despesas = c.movimentos.filter((m) => m.sentido === "Despesa");
  const inicio = somar(c.dinheiro, (d) => d.inicio);
  const fim = somar(c.dinheiro, (d) => d.fim);
  const recebido = somar(
    c.movimentos.filter((m) => m.sentido === "Receita"),
    (m) => m.centimos,
  );
  const pago = somar(despesas, (m) => m.centimos);
  return {
    inicio,
    recebido,
    pago,
    outros: fim - inicio - recebido + pago,
    fim,
    pagamentos: despesas.length,
    documentado: somar(despesas, (m) => m.documentado),
    emFalta: despesas.filter((m) => m.estado !== "Documentado").length,
    comPdf: despesas.filter(
      (m) => m.pdfs.some(Boolean) || m.pdfsDoTalao.length > 0,
    ).length,
    data: c.dinheiro.reduce((max, d) => (d.data > max ? d.data : max), ""),
  };
}

export type Grupo = {
  nome: string;
  despesa: number;
  documentado: number;
  pagamentos: number;
};

/** A despesa somada pelo que o Clube comprou, da maior para a menor. */
export function porFinalidade(movimentos: Movimento[]): Grupo[] {
  const grupos = new Map<string, Grupo>();
  for (const m of movimentos) {
    if (m.sentido !== "Despesa") continue;
    const nome = m.finalidade || POR_CLASSIFICAR;
    const g = grupos.get(nome) ?? {
      nome,
      despesa: 0,
      documentado: 0,
      pagamentos: 0,
    };
    g.despesa += m.centimos;
    g.documentado += m.documentado;
    g.pagamentos += 1;
    grupos.set(nome, g);
  }
  return [...grupos.values()].sort((a, b) => b.despesa - a.despesa);
}

export type Atividade = {
  nome: string;
  receita: number;
  despesa: number;
  resultado: number;
  pagamentos: number;
};

/** O que cada atividade recebeu e pagou. Só dinheiro que já mexeu. */
export function porAtividade(movimentos: Movimento[]): Atividade[] {
  const grupos = new Map<string, Atividade>();
  for (const m of movimentos) {
    const nome = m.atividade || POR_CLASSIFICAR;
    const g = grupos.get(nome) ?? {
      nome,
      receita: 0,
      despesa: 0,
      resultado: 0,
      pagamentos: 0,
    };
    if (m.sentido === "Receita") g.receita += m.centimos;
    else {
      g.despesa += m.centimos;
      g.pagamentos += 1;
    }
    g.resultado = g.receita - g.despesa;
    grupos.set(nome, g);
  }
  return [...grupos.values()].sort(
    (a, b) => b.receita + b.despesa - (a.receita + a.despesa),
  );
}

/** A receita somada por rubrica, da maior para a menor. */
export function receitaPorOrigem(
  movimentos: Movimento[],
): { nome: string; centimos: number }[] {
  const grupos = new Map<string, number>();
  for (const m of movimentos) {
    if (m.sentido !== "Receita") continue;
    const nome = m.rubrica || POR_CLASSIFICAR;
    grupos.set(nome, (grupos.get(nome) ?? 0) + m.centimos);
  }
  return [...grupos]
    .map(([nome, centimos]) => ({ nome, centimos }))
    .sort((a, b) => b.centimos - a.centimos);
}

export type FiltroDoLivro = {
  finalidade: string;
  atividade: string;
  estado: string;
  busca: string;
};

export const SEM_FILTRO: FiltroDoLivro = {
  finalidade: "",
  atividade: "",
  estado: "",
  busca: "",
};

const semAcentos = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** Os pagamentos do livro que passam nos filtros. */
export function filtrarLivro(
  movimentos: Movimento[],
  f: FiltroDoLivro,
): Movimento[] {
  const q = semAcentos(f.busca.trim());
  // Por ordem de data: no ficheiro a ordem é a do número interno.
  return movimentos
    .filter(
      (m) =>
        m.sentido === "Despesa" &&
        (!f.finalidade || (m.finalidade || POR_CLASSIFICAR) === f.finalidade) &&
        (!f.atividade || (m.atividade || POR_CLASSIFICAR) === f.atividade) &&
        (!f.estado || m.estado === f.estado) &&
        (!q ||
          semAcentos(
            [m.descricao, m.quem, m.documento, m.finalidade, m.atividade].join(
              " ",
            ),
          ).includes(q)),
    )
    .sort((a, b) => (a.data ?? "").localeCompare(b.data ?? ""));
}
