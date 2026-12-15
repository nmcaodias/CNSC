/**
 * APOIAR O CLUBE
 *
 * Donativos e patrocinadores, na página `/apoiar`.
 *
 * PATROCINADORES: para acrescentar um, junte uma entrada a
 * `patrocinadores`. Com `logo` (duas versões de fundo transparente em
 * `public/apoios/`, como as do rodapé) aparece o logótipo; sem ele, o nome
 * por extenso. Enquanto a lista estiver vazia, a página mostra só o
 * convite a patrocinar. Ponha aqui apenas quem já confirmou o apoio.
 */

export type Patrocinador = {
  nome: string;
  /** O que apoia, numa linha: "Regata João Baptista Medina 2027". */
  apoia?: string;
  /** Endereço do site do patrocinador, se o quiser ligado. */
  url?: string;
  logo?: { claro: string; escuro: string; largura: number; altura: number };
};

export const patrocinadores: readonly Patrocinador[] = [];

/** O que um patrocínio pode pagar. Exemplos, não uma tabela de preços. */
export const oQueSePatrocina = [
  {
    titulo: "Uma prova",
    texto:
      "A Regata João Baptista Medina, a Open Regatta ou a prova de pesca de Santa Cruz.",
  },
  {
    titulo: "Uma companha",
    texto: "As deslocações, os coletes e o equipamento de uma época.",
  },
  {
    titulo: "Um bote",
    texto: "Madeira, tinta, cabo e pano para a conservação de um ano.",
  },
] as const;

/** O que a pessoa escreve na transferência, para o tesoureiro a reconhecer. */
export const descritivoDonativo = "Donativo + o seu nome";
