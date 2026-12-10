/**
 * A FROTA DO CLUBE
 *
 * Os quatro botes baleeiros classificados como Património Regional dos
 * Açores, e a lancha baleeira Açoreana, que é do clube mas não é um bote.
 *
 * Enquanto o `nome` de uma embarcação for "A CONFIRMAR", ela não aparece
 * na página: mais vale não dizer nada do que dizer que falta a informação.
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
    nome: "A CONFIRMAR",
    registo: "A CONFIRMAR",
    ano: "A CONFIRMAR",
    nota: "A CONFIRMAR",
    classificado: true,
    foto: null,
  },
  {
    nome: "A CONFIRMAR",
    registo: "LP-59-B",
    ano: "A CONFIRMAR",
    nota: "A CONFIRMAR",
    classificado: true,
    foto: "boteDoClubeAVela",
  },
  {
    nome: "A CONFIRMAR",
    registo: "A CONFIRMAR",
    ano: "A CONFIRMAR",
    nota: "A CONFIRMAR",
    classificado: true,
    foto: null,
  },
  {
    nome: "A CONFIRMAR",
    registo: "A CONFIRMAR",
    ano: "A CONFIRMAR",
    nota: "A CONFIRMAR",
    classificado: true,
    foto: null,
  },
  {
    nome: "Açoreana",
    registo: "LP-73-B",
    ano: "A CONFIRMAR",
    nota: "A CONFIRMAR",
    classificado: false,
    foto: "acoreanaCompleta",
  },
];

/** As embarcações com os dados preenchidos, as únicas que a página mostra. */
export const frotaConhecida = frota.filter(
  (e) => e.nome !== "A CONFIRMAR" && e.nota !== "A CONFIRMAR",
);
