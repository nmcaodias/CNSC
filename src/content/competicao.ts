/**
 * COMPETIÇÃO
 *
 * Os resultados e o calendário das páginas Regatas, Botes e Pesca. Os
 * números de 2026 vêm do Relatório de Atividades de 2026 (classificações
 * oficiais da Rota dos Baleeiros). O calendário de 2027 está por definir:
 * só o festival tem fim de semana previsto. As outras datas entram quando
 * forem anunciadas.
 *
 * A cada época nova: acrescentar o ano em `epocas`, sem apagar o
 * anterior. A página mostra a época mais recente.
 */

export type Classificacao = {
  bote: string;
  /** Registo, para os botes do clube; vazio no São Joaquim, que não é do clube. */
  registo?: string;
  vela: string;
  remoMasculino: string;
  remoFeminino: string;
  participacoes: number;
};

/** As provas de uma modalidade, uma a uma. */
export type ProvaAProva = {
  modalidade: string;
  provas: readonly string[];
  /** Um lugar por prova, pela ordem de `provas`, e a classificação final. */
  linhas: readonly {
    bote: string;
    lugares: readonly string[];
    final: string;
  }[];
};

export type Epoca = {
  ano: number;
  numeros: readonly { valor: string; legenda: string }[];
  classificacoes: readonly Classificacao[];
  destaques: readonly { titulo: string; texto: string }[];
  /**
   * Prova a prova. "P": participou, sem classificação na lista oficial;
   * "DNF": largou e não terminou; "·": não participou.
   */
  provaAProva: readonly ProvaAProva[];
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
      { valor: "04", legenda: "botes do clube em prova, à vela e a remo" },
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
          "O São Miguel venceu em São João e em São Mateus e terminou em 3.º. Quatro companhas do clube ficaram entre os oito primeiros.",
      },
    ],
    provaAProva: [
      {
        modalidade: "Remo masculino",
        provas: [
          "São João",
          "Calheta",
          "São Mateus",
          "Cais Agosto",
          "Ribeiras",
          "Semana dos Baleeiros",
        ],
        linhas: [
          {
            bote: "São Joaquim",
            lugares: ["1.º", "1.º", "1.º", "1.º", "1.º", "1.º"],
            final: "1.º",
          },
          {
            bote: "Boavista",
            lugares: ["6.º", "5.º", "3.º", "4.º", "2.º", "3.º"],
            final: "3.º",
          },
          {
            bote: "Maria da Boa Viagem",
            lugares: ["7.º", "9.º", "7.º", "7.º", "8.º", "·"],
            final: "7.º",
          },
          {
            bote: "São Miguel",
            lugares: ["·", "·", "·", "·", "7.º", "·"],
            final: "8.º",
          },
          {
            bote: "São João",
            lugares: ["·", "·", "·", "·", "9.º", "·"],
            final: "11.º",
          },
        ],
      },
      {
        modalidade: "Remo feminino",
        provas: [
          "São João",
          "Calheta",
          "São Mateus",
          "Cais Agosto",
          "Ribeiras",
          "Semana dos Baleeiros",
        ],
        linhas: [
          {
            bote: "Boavista",
            lugares: ["1.º", "1.º", "1.º", "1.º", "2.º", "3.º"],
            final: "1.º",
          },
          {
            bote: "São Joaquim",
            lugares: ["·", "·", "·", "·", "1.º", "1.º"],
            final: "4.º",
          },
          {
            bote: "Maria da Boa Viagem",
            lugares: ["5.º", "6.º", "5.º", "·", "7.º", "10.º"],
            final: "7.º",
          },
          {
            bote: "São Miguel",
            lugares: ["·", "·", "·", "·", "6.º", "·"],
            final: "9.º",
          },
        ],
      },
      {
        modalidade: "Vela",
        provas: [
          "Terra Baleeira",
          "São João",
          "Calheta",
          "São Mateus",
          "Cais Agosto",
          "Ribeiras",
          "Semana dos Baleeiros",
        ],
        linhas: [
          {
            bote: "São Miguel",
            lugares: ["10.º", "1.º", "3.º", "1.º", "P", "·", "P"],
            final: "3.º",
          },
          {
            bote: "São Joaquim",
            lugares: ["3.º", "4.º", "P", "7.º", "P", "·", "P"],
            final: "4.º",
          },
          {
            bote: "Boavista",
            lugares: ["8.º", "7.º", "P", "5.º", "P", "·", "P"],
            final: "6.º",
          },
          {
            bote: "São João",
            lugares: ["5.º", "6.º", "P", "DNF", "P", "·", "P"],
            final: "8.º",
          },
          {
            bote: "Maria da Boa Viagem",
            lugares: ["·", "DNF", "·", "·", "·", "P", "P"],
            final: "15.º",
          },
        ],
      },
    ],
    foraDaRota: [
      {
        prova: "2.ª Regata Cidade de Ponta Delgada",
        quando: "6 e 7 de junho",
        bote: "São Miguel",
        resultado: "1.º no remo masculino, 4.º na vela e 4.º no remo feminino",
      },
      {
        prova: "Regata de Vela do Whaleboat Summit",
        quando: "5 de outubro",
        bote: "São Miguel",
        resultado: "1.º na vela, nas Lajes do Pico",
      },
    ],
  },
];

export const epocaAtual = epocas[0];

/** O que o clube organiza. */
export const provasDoClube = [
  {
    nome: "Regata João Baptista Medina",
    quando: "Em agosto, no festival Santa Cruz, Terra do Mar",
    texto:
      "A regata do clube, no Porto das Ribeiras, conta para a Rota dos Baleeiros. Em 2026 o clube pôs no mar 10 companhas, cerca de 70 atletas, e mais de 220 pessoas sentaram-se ao almoço. É autorizada pela Capitania do Porto da Horta e foi declarada de interesse público.",
  },
  {
    nome: "CNSC Open Regatta",
    quando: "2027: de junho a setembro, datas a anunciar",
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
  { quando: "Junho a setembro", nome: "Encontros Porto Aberto e Open Regatta" },
  { quando: "Junho a agosto", nome: "Rota dos Baleeiros" },
  {
    quando: "13 a 15 de agosto",
    nome: "Festival Santa Cruz, Terra do Mar",
    inicio: "2027-08-13",
    fim: "2027-08-15",
  },
  { quando: "Agosto, no festival", nome: "Regata João Baptista Medina" },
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
        "O campeonato da Associação de Pesca Desportiva da Ilha do Pico teve oito provas no calendário de 2026, de 12 de abril, nas Lajes do Pico, a 20 de setembro, em Santa Cruz das Ribeiras. O clube participa com a sua equipa.",
    },
    {
      titulo: "A prova de Santa Cruz",
      texto:
        "Em 2026 o clube organizou a 8.ª prova do campeonato, a 20 de setembro, no Porto de Santa Cruz: aberta à comunidade, com pesagem, almoço convívio e entrega de taças.",
    },
    {
      titulo: "Fora do Pico",
      texto:
        "A equipa esteve no Festival de Julho, na Calheta de São Jorge. Em novembro, uma comitiva do clube foi a Santa Maria, de onde o atleta Francisco Brum trouxe o prémio do maior exemplar.",
    },
  ],
} as const;
