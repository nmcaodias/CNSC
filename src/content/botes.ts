/**
 * A FROTA DO CLUBE
 *
 * Os quatro botes baleeiros classificados como Património Regional dos
 * Açores, e a lancha baleeira Açoreana, que é do clube mas não é um bote.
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
    nome: "São Miguel",
    registo: "A CONFIRMAR",
    ano: "A CONFIRMAR",
    nota: "A CONFIRMAR",
    classificado: true,
    foto: null,
  },
  {
    nome: "Boavista",
    registo: "A CONFIRMAR",
    ano: "A CONFIRMAR",
    nota: "A CONFIRMAR",
    classificado: true,
    foto: null,
  },
  {
    nome: "São João",
    registo: "A CONFIRMAR",
    ano: "A CONFIRMAR",
    nota: "A CONFIRMAR",
    classificado: true,
    foto: null,
  },
  {
    nome: "Maria da Boa Viagem",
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
    foto: null,
  },
];

/**
 * As embarcações que já têm nome: as únicas que a página mostra. Os
 * restantes campos aparecem só quando deixam de estar "A CONFIRMAR", por
 * isso uma embarcação pode entrar com o nome e ganhar o resto depois.
 */
const comNome = frota.filter((e) => e.nome !== "A CONFIRMAR");

/** Os botes baleeiros classificados, o bloco principal da secção. */
export const botesConhecidos = comNome.filter((e) => e.classificado);

/** O que é do clube mas não é bote: a lancha, num bloco à parte. */
export const lanchasConhecidas = comNome.filter((e) => !e.classificado);
