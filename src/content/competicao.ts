/**
 * COMPETIÇÃO
 *
 * Os resultados e o calendário das páginas Regatas, Botes e Pesca. Os
 * números de 2026 vêm do Relatório de Atividades de 2026 (classificações
 * oficiais da Rota dos Baleeiros) e as datas de 2027 do Plano de 2027,
 * que são provisórias até cada edição ser anunciada.
 *
 * A cada época nova: acrescentar o ano em `epocas`, sem apagar o
 * anterior. A página mostra a época mais recente.
 */

export type Classificacao = {
  bote: string;
  /** Registo, para os botes do clube; vazio no São Joaquim, que é particular. */
  registo?: string;
  vela: string;
  remoMasculino: string;
  remoFeminino: string;
  participacoes: number;
};

export type Epoca = {
  ano: number;
  numeros: readonly { valor: string; legenda: string }[];
  classificacoes: readonly Classificacao[];
  destaques: readonly { titulo: string; texto: string }[];
  /** Provas fora da Rota dos Baleeiros. */
  foraDaRota: readonly {
    prova: string;
    quando: string;
    bote: string;
    resultado: string;
  }[];
};

export const epocas: readonly Epoca[] = [
  {
    ano: 2026,
    numeros: [
      { valor: "60", legenda: "participações de companhas do clube" },
      { valor: "14/16", legenda: "vitórias nas provas com classificação" },
      { valor: "02", legenda: "títulos: remo masculino e feminino" },
      {
        valor: "05",
        legenda: "botes em prova: os quatro do clube e o São Joaquim",
      },
    ],
    classificacoes: [
      {
        bote: "São Joaquim",
        vela: "4.º",
        remoMasculino: "1.º",
        remoFeminino: "4.º",
        participacoes: 14,
      },
      {
        bote: "Boavista",
        registo: "LP-59-B",
        vela: "6.º",
        remoMasculino: "3.º",
        remoFeminino: "1.º",
        participacoes: 18,
      },
      {
        bote: "São Miguel",
        registo: "LP-51-B",
        vela: "3.º",
        remoMasculino: "8.º",
        remoFeminino: "9.º",
        participacoes: 8,
      },
      {
        bote: "Maria da Boa Viagem",
        registo: "LP-53-B",
        vela: "15.º",
        remoMasculino: "7.º",
        remoFeminino: "7.º",
        participacoes: 13,
      },
      {
        bote: "São João",
        registo: "LP-39-B",
        vela: "8.º",
        remoMasculino: "11.º",
        remoFeminino: "—",
        participacoes: 7,
      },
    ],
    destaques: [
      {
        titulo: "Remo masculino",
        texto:
          "A companha do São Joaquim ganhou as seis provas e é campeã da Rota. O Boavista terminou em 3.º.",
      },
      {
        titulo: "Remo feminino",
        texto:
          "O clube ganhou as seis provas. A companha do Boavista venceu as quatro primeiras e é campeã da Rota.",
      },
      {
        titulo: "Vela",
        texto:
          "O São Miguel venceu em São João e em São Mateus e terminou em 3.º. Quatro botes do clube ficaram entre os oito primeiros.",
      },
    ],
    foraDaRota: [
      {
        prova: "2.ª Regata Cidade de Ponta Delgada",
        quando: "6 e 7 de junho",
        bote: "São Miguel",
        resultado: "1.º no remo masculino, 4.º na vela e 4.º no remo feminino",
      },
    ],
  },
];

export const epocaAtual = epocas[0];

/** O que o clube organiza. As datas de 2027 são provisórias. */
export const provasDoClube = [
  {
    nome: "Regata João Baptista Medina",
    quando: "15 de agosto",
    texto:
      "A regata do clube, no Porto das Ribeiras, conta para a Rota dos Baleeiros. Em 2026 o clube pôs no mar 10 companhas, cerca de 70 atletas, e mais de 220 pessoas sentaram-se ao almoço. É autorizada pela Capitania do Porto da Horta e foi declarada de interesse público.",
  },
  {
    nome: "CNSC Open Regatta",
    quando: "2027: 5 de junho, 24 de julho e 25 de setembro",
    texto:
      "Regata aberta e recreativa na baía de Santa Cruz, nos botes do clube. A inscrição é individual e gratuita; a organização forma as companhas no dia, mistas no remo, com um oficial e seis tripulantes. Não há prémios: acaba em convívio. Na primeira edição, em 2026, foram 40 pessoas ao mar.",
  },
] as const;

/**
 * O calendário da página das regatas. `quando` é o texto que se lê na
 * página; `inicio` e `fim` (AAAA-MM-DD) são as mesmas datas para o
 * calendário que se subscreve no telemóvel (`/calendario.ics`). Uma entrada
 * sem `inicio` aparece na página mas não vai para esse calendário.
 */
export type EntradaCalendario = {
  quando: string;
  nome: string;
  inicio?: string;
  /** Último dia, se durar mais de um. */
  fim?: string;
};

/** Enquanto for `true`, o calendário subscrito marca as datas como por confirmar. */
export const datasProvisorias = true;

export const calendario: readonly EntradaCalendario[] = [
  {
    quando: "5 de junho",
    nome: "Porto Aberto e Open Regatta",
    inicio: "2027-06-05",
  },
  { quando: "Junho a agosto", nome: "Rota dos Baleeiros" },
  {
    quando: "24 de julho",
    nome: "Porto Aberto e Open Regatta",
    inicio: "2027-07-24",
  },
  {
    quando: "13 a 15 de agosto",
    nome: "Festival Santa Cruz, Terra do Mar",
    inicio: "2027-08-13",
    fim: "2027-08-15",
  },
  {
    quando: "15 de agosto",
    nome: "Regata João Baptista Medina",
    inicio: "2027-08-15",
  },
  {
    quando: "25 de setembro",
    nome: "Porto Aberto e Open Regatta",
    inicio: "2027-09-25",
  },
];

/** Obras de conservação de 2026, com o apoio da Direção Regional da Cultura. */
export const obras2026: Record<string, string> = {
  "LP-59-B":
    "Recuperação do leito de popa, de 25 cavernas e das duas canas do leme.",
  "LP-51-B": "Conservação da sobrequilha.",
  "LP-53-B": "Conservação do talabardão.",
  "LP-39-B":
    "Recuperação do forro, das cavernas partidas, do leito de popa e das tilhas.",
};

export const pesca = {
  federacao: "Federação Portuguesa de Pesca Desportiva",
  numeroFiliacao: "60001",
  pescadores: 11,
  epoca: [
    {
      titulo: "Campeonato da ilha",
      texto:
        "O campeonato da Associação de Pesca Desportiva da Ilha do Pico tem oito provas, de abril a setembro. O clube participa com a sua equipa.",
    },
    {
      titulo: "A prova de Santa Cruz",
      texto:
        "Em 2026 o clube organizou a 8.ª e última prova do campeonato, a 20 de setembro, no Porto de Santa Cruz: aberta à comunidade, com alojamento para quem veio de fora, almoço convívio e entrega de taças.",
    },
    {
      titulo: "Fora do Pico",
      texto: "A equipa esteve no Festival de Julho, na Calheta de São Jorge.",
    },
  ],
} as const;
