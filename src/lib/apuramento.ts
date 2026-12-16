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
  centimos: number;
  /** A parte do pagamento com fatura ou recibo ligado. */
  documentado: number;
  /** "Documentado", "Documentado em parte" ou "Documento em falta". */
  estado: string;
  /** A referência dos documentos ligados: "FT 2026/12 + RC 2026/7". */
  documento: string;
  /**
   * As ligações aos PDF dos documentos, uma por referência e pela mesma
   * ordem. Abrem no arquivo do Clube, a quem lá tiver acesso.
   */
  pdfs: string[];
  /** Há talão do pagamento no arquivo. */
  talao: boolean;
  /** As ligações aos PDF dos talões de pagamento. */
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
const MERCADORIAS = ["Comida e bebida para vender na festa"];
const OUTROS_GASTOS = [
  "Filiações, inscrições e licenças desportivas",
  "Licenças, taxas e policiamento de eventos",
];
const RUBRICA_DE_SUBSIDIO = /^(Apoios|Donativos)/;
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

/** Uma obra nos botes, faturada no ano. */
export type Obra = {
  bote: string;
  obra: string;
  /** Quem a fez. */
  quem: string;
  centimos: number;
  /** O apoio que a paga, "Seguro", ou vazio se for só do Clube. */
  apoio: string;
  /** A parte que o apoio ou o seguro pagam. */
  apoioCentimos: number;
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
};

export type ContasEmPormenor = {
  ano: number;
  estado: Estado;
  movimentos: Movimento[];
  compromissos: Compromisso[];
  apoios: Apoio[];
  dinheiro: ContaDeDinheiro[];
  /** As obras dos botes faturadas no ano. */
  obras: Obra[];
};

export const PROVISORIO =
  "Contas provisórias: podem mudar até serem aprovadas em Assembleia Geral.";

export const POR_CLASSIFICAR = "Por classificar";

const somar = <T>(itens: T[], valor: (i: T) => number) =>
  itens.reduce((t, i) => t + valor(i), 0);

/** As contas do ano anterior pagas neste ficam numa rubrica própria. */
export const rubricaDoAnoAnterior = (ano: number) =>
  `Compromissos de ${ano - 1} pagos em ${ano}`;

export type Apuramento = {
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

  const juros = somar(c.dinheiro, (d) => d.juros);
  const inicio = somar(c.dinheiro, (d) => d.inicio);
  const dinheiro = somar(c.dinheiro, (d) => d.fim);

  const rendimentos = recebido + aReceber + deAntes - paraDepois + juros;
  const gastos = pago - doAnoAnterior + aPagar;
  const resultado = rendimentos - gastos;

  // A 1 de janeiro o Clube devia o que faltava gastar dos apoios de anos
  // anteriores e as contas do ano anterior que só pagou neste.
  const antesPorGastar = somar(
    deAnosAnteriores,
    (a) => a.doAno + a.porJustificar,
  );
  const ativo = dinheiro + aReceber;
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
  const rendimentosDasAtividades = rendimentos - deFora;
  const gastosDasAtividades = gastos - investimento;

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
    paraDepois;
  const outrosRendimentos = doLivro("Receita", (m) =>
    RUBRICA_DE_INDEMNIZACAO.test(m.rubrica),
  );
  const mercadorias =
    doLivro("Despesa", (m) => MERCADORIAS.includes(m.finalidade)) +
    porLiquidar("cmvmc");
  const outrosGastos =
    doLivro("Despesa", (m) => OUTROS_GASTOS.includes(m.finalidade)) +
    porLiquidar("outros-gastos");
  const fse = gastos - mercadorias - outrosGastos;
  const razao = (parte: number, todo: number) => (todo ? parte / todo : null);

  return {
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
      fseDosBotes: investimento,
      fseRestantes: fse - investimento,
      outrosRendimentos,
      outrosGastos,
      antesDeJuros: resultado - juros,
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
    acerto: fundos - fundosNoInicio - resultado,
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
  return movimentos.filter(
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
  );
}
