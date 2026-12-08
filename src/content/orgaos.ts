/**
 * Órgãos sociais e marcos históricos.
 * ⚠️ PREENCHER: nomes, cargos e datas são exemplos. Substituir pelos
 * resultados do último ato eleitoral e pela história real do clube.
 */

export type Orgao = {
  nome: string;
  membros: readonly { cargo: string; nome: string }[];
};

export const orgaosSociais: readonly Orgao[] = [
  {
    nome: "Direção",
    membros: [
      { cargo: "Presidente", nome: "A CONFIRMAR" },
      { cargo: "Vice-presidente", nome: "A CONFIRMAR" },
      { cargo: "Secretário", nome: "A CONFIRMAR" },
      { cargo: "Tesoureiro", nome: "A CONFIRMAR" },
      { cargo: "Vogal", nome: "A CONFIRMAR" },
    ],
  },
  {
    nome: "Mesa da Assembleia Geral",
    membros: [
      { cargo: "Presidente", nome: "A CONFIRMAR" },
      { cargo: "Secretário", nome: "A CONFIRMAR" },
    ],
  },
  {
    nome: "Conselho Fiscal",
    membros: [
      { cargo: "Presidente", nome: "A CONFIRMAR" },
      { cargo: "Vogal", nome: "A CONFIRMAR" },
      { cargo: "Vogal", nome: "A CONFIRMAR" },
    ],
  },
] as const;

export const marcos = [
  {
    ano: "Século XIX",
    titulo: "A baleação chega às Ribeiras",
    texto:
      "Santa Cruz das Ribeiras torna-se um dos portos de onde saem os botes à caça da baleia, atividade que moldou a economia e a identidade da freguesia.",
  },
  {
    ano: "1984",
    titulo: "Fim da baleação nos Açores",
    texto:
      "Com o fim da caça, os botes deixam de ter função produtiva. Começa o esforço de os preservar como património e de os reconverter para a competição.",
  },
  {
    ano: "A CONFIRMAR",
    titulo: "Fundação do clube",
    texto:
      "Um grupo de antigos baleeiros e de jovens da freguesia constitui o clube, com o objetivo de recuperar os botes e organizar a prática desportiva.",
  },
  {
    ano: "A CONFIRMAR",
    titulo: "Primeira participação em regata regional",
    texto:
      "A estreia do clube no circuito açoriano de botes baleeiros, que desde então integra todos os anos.",
  },
  {
    ano: "A CONFIRMAR",
    titulo: "Abertura da Escola de Mar",
    texto:
      "Início do programa de formação para crianças e jovens, em articulação com as escolas do concelho das Lajes do Pico.",
  },
] as const;

export const frota = [
  {
    nome: "Bote baleeiro — A CONFIRMAR",
    detalhe:
      "Bote de vela latina e remo, armado para competição. Recuperado e mantido pelos sócios.",
  },
  {
    nome: "Bote baleeiro — A CONFIRMAR",
    detalhe:
      "Segundo bote da frota, utilizado em treinos e nas provas de remo.",
  },
  {
    nome: "Embarcação semirrígida de apoio",
    detalhe:
      "Assegura a segurança nos treinos de natação em mar aberto e nas saídas de caiaque.",
  },
  {
    nome: "Caiaques e pranchas de SUP",
    detalhe:
      "Frota ligeira para iniciação, aluguer e saídas guiadas ao longo da costa.",
  },
] as const;
