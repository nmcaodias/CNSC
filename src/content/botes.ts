/**
 * A FROTA DO CLUBE
 *
 * Os quatro botes baleeiros classificados como Património Regional dos
 * Açores, por ordem de matrícula, e a lancha baleeira Açoreana, que é do
 * clube mas não é um bote.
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
  /** Duas ou três linhas: o que distingue esta embarcação das outras. */
  nota: string;
  /** `true` nos quatro botes classificados como Património Regional. */
  classificado: boolean;
  foto: NomeFoto | null;
};

export const frota: readonly Embarcacao[] = [
  {
    nome: "São João",
    registo: "LP-39-B",
    ano: "A CONFIRMAR",
    nota: "Da frota histórica da freguesia. O clube mantém-no com intervenções periódicas de conservação.",
    classificado: true,
    foto: null,
  },
  {
    nome: "São Miguel",
    registo: "LP-51-B",
    ano: "A CONFIRMAR",
    nota: "Sai ao mar nas provas de remo e de vela do clube.",
    classificado: true,
    foto: null,
  },
  {
    nome: "Maria da Boa Viagem",
    registo: "LP-53-B",
    ano: "A CONFIRMAR",
    nota: "Mantida pelo clube, com apoios regionais destinados à conservação.",
    classificado: true,
    foto: null,
  },
  {
    nome: "Boavista",
    registo: "LP-59-B",
    ano: "A CONFIRMAR",
    nota: "Presença habitual nas competições regionais, como a Regata Terra Baleeira.",
    classificado: true,
    foto: "boteDoClubeAVela",
  },
  {
    nome: "Açoreana",
    registo: "LP-73-B",
    ano: "A CONFIRMAR",
    nota: "A CONFIRMAR",
    classificado: false,
    foto: null,
  },
];

const comNome = frota.filter((e) => e.nome !== "A CONFIRMAR");

/** Os botes baleeiros classificados, o bloco principal da secção. */
export const botesConhecidos = comNome.filter((e) => e.classificado);

/** O que é do clube mas não é bote: a lancha, num bloco à parte. */
export const lanchasConhecidas = comNome.filter((e) => !e.classificado);

/**
 * As fotografias dos botes só entram na grelha quando os quatro tiverem
 * uma: com três cartões de texto e um com fotografia, a linha de baixo
 * cresce e deixa um buraco ao lado. Assim que faltar só preencher o
 * último `foto`, a grelha ganha-as sozinha.
 */
export const botesTodosComFoto =
  botesConhecidos.length > 0 && botesConhecidos.every((e) => e.foto !== null);
