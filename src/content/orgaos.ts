/**
 * Missão, valores, cronologia e órgãos sociais.
 * Conteúdo retomado do site anterior; os nomes dos órgãos sociais
 * continuam por preencher.
 */

export const missao =
  "Preservar o património baleeiro e náutico da ilha do Pico, promover a formação náutica e abrir o mar à participação comunitária.";

export const valores = [
  { titulo: "Transparência", texto: "Gestão aberta e prestação de contas." },
  { titulo: "Tradição", texto: "Guardiões do património baleeiro." },
  { titulo: "Formação", texto: "Escola náutica aberta a todos." },
  { titulo: "Comunidade", texto: "Clube enraizado nas Ribeiras." },
  { titulo: "Disciplina", texto: "Seriedade em tudo o que fazemos." },
  { titulo: "Continuidade", texto: "Futuro das tradições marítimas." },
] as const;

export const cronologia = [
  {
    ano: "Séc. XVI",
    titulo: "A caça à baleia no Pico",
    texto: "As primeiras referências à atividade baleeira nos Açores.",
  },
  {
    ano: "2001",
    titulo: "Fundação do Clube Náutico",
    texto:
      "Em 7 de junho de 2001, o clube é fundado para preservar as tradições náuticas.",
  },
  {
    ano: "Séc. XXI",
    titulo: "Classificação do Património",
    texto:
      "Os quatro botes são classificados como Património Regional dos Açores.",
  },
  {
    ano: "2022–2025",
    titulo: "Regata João Baptista Medina",
    texto: "Evento de Interesse Público pelo Governo Regional dos Açores.",
  },
  {
    ano: "2025",
    titulo: "Nova direção, nova visão",
    texto: "Programa de modernização institucional, digital e operacional.",
  },
] as const;

export type Orgao = {
  nome: string;
  membros: readonly { cargo: string; nome: string }[];
};

/** ⚠️ PREENCHER com o resultado do último ato eleitoral. */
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
