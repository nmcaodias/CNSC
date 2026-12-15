/**
 * A FROTA DO CLUBE
 *
 * Os quatro botes baleeiros classificados como Património Regional dos
 * Açores, por ordem de matrícula, e as duas embarcações associadas ao
 * clube: a lancha Açoreana e o bote São Joaquim.
 *
 * ⚠️ O clube tem QUATRO botes. A Açoreana (da Junta de Freguesia) e o São
 * Joaquim (particular) não são do clube: cada um tem o seu dono, dito em
 * `de`. Em nenhuma página se somam aos do clube nem se diz "cinco botes".
 *
 * O nome da lancha escreve-se Açoreana, com E: é como está pintado na popa.
 *
 * Enquanto o `nome` de uma embarcação for "A CONFIRMAR", ela não aparece
 * na página. Os outros campos aparecem um a um, à medida que se souberem:
 * mais vale mostrar menos do que anunciar o que falta.
 *
 * `foto` é o nome de uma fotografia em `src/content/fotos.ts`, ou `null`
 * enquanto não houver uma fotografia daquela embarcação em concreto.
 */

import type { NomeFoto } from "./fotos";

export type Embarcacao = {
  /** Nome da embarcação, como está pintado na proa. */
  nome: string;
  /** Registo, no formato LP-00-B. */
  registo: string;
  /** Ano de construção, ou "A CONFIRMAR". */
  ano: string;
  /** Mestre carpinteiro ou estaleiro, se se souber. */
  construtor?: string;
  /** `true` nos quatro botes classificados como Património Regional. */
  classificado: boolean;
  foto: NomeFoto | null;
  /** De quem é, quando não é do clube, com as palavras da Direção. */
  de?: string;
};

export const frota: readonly Embarcacao[] = [
  {
    nome: "São João",
    registo: "LP-39-B",
    ano: "A CONFIRMAR",
    classificado: true,
    foto: "saoJoaoAVela",
  },
  {
    nome: "São Miguel",
    registo: "LP-51-B",
    ano: "A CONFIRMAR",
    classificado: true,
    foto: "saoMiguelAVela",
  },
  {
    nome: "Maria da Boa Viagem",
    registo: "LP-53-B",
    ano: "A CONFIRMAR",
    classificado: true,
    foto: "mariaDaBoaViagemCaisAgosto",
  },
  {
    nome: "Boavista",
    registo: "LP-59-B",
    ano: "A CONFIRMAR",
    classificado: true,
    foto: "boavistaAVela",
  },
  {
    nome: "Açoreana",
    registo: "LP-73-B",
    ano: "A CONFIRMAR",
    classificado: false,
    foto: "acoreanaComGenteABordo",
    de: "Lancha da Junta de Freguesia das Ribeiras, associada ao clube.",
  },
];

const comNome = frota.filter((e) => e.nome !== "A CONFIRMAR");

/** Os botes baleeiros classificados, o bloco principal da secção. */
export const botesConhecidos = comNome.filter((e) => e.classificado);

/** A lancha, que não é bote nem é do clube: num bloco à parte. */
export const lanchasConhecidas = comNome.filter((e) => !e.classificado);

/**
 * BOTES ASSOCIADOS
 *
 * Andam com o clube, mas têm dono próprio (a lancha associada, a Açoreana,
 * está em `frota`, por ter fotografia e registo). `de` diz de quem são, com as
 * palavras que a Direção indicou.
 */
export type Associada = {
  nome: string;
  tipo: string;
  de: string;
  texto?: string;
};

export const associadas: readonly Associada[] = [
  {
    nome: "São Joaquim",
    tipo: "Bote baleeiro",
    de: "Propriedade privada do senhor José Soares, associado ao clube.",
    texto: "Corre na Rota dos Baleeiros em representação do clube.",
  },
];
