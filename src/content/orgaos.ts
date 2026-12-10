/**
 * Missão, valores, cronologia e órgãos sociais.
 * Conteúdo retomado do site anterior.
 */

export const missao =
  "Preservar o património baleeiro e náutico da ilha do Pico, promover a formação náutica e abrir o mar à participação comunitária.";

/**
 * Uma frase por valor, não um rótulo: cada uma diz o que o clube faz, não
 * o que gostaria de ser. Se mudar alguma, mantenha-a verificável — é a
 * diferença entre um valor e um slogan.
 */
export const valores = [
  {
    titulo: "Transparência",
    texto:
      "As contas são aprovadas em Assembleia Geral. Os relatórios, os estatutos e o regulamento interno podem ser consultados na sede ou pedidos por email.",
  },
  {
    titulo: "Tradição",
    texto:
      "Os quatro botes estão classificados como Património Regional dos Açores. Não são peças de museu: são armados, mantidos e levados ao mar pelos sócios.",
  },
  {
    titulo: "Formação",
    texto:
      "A escola náutica recebe quem nunca pôs o pé num bote. Aprende-se ao lado de quem tem anos de mar, e começa-se em segurança.",
  },
  {
    titulo: "Comunidade",
    texto:
      "O clube é das Ribeiras. As provas, as festas e os passeios fazem-se com a freguesia, e a sede está aberta a quem lá quiser estar.",
  },
  {
    titulo: "Disciplina",
    texto:
      "No mar há regras que não se discutem: colete vestido, cada um no seu lugar, e a palavra do patrão. É isso que permite levar toda a gente.",
  },
  {
    titulo: "Continuidade",
    texto:
      "Cada companha nova é mais um ano garantido. O que se perde na passagem de uma geração para a outra não se recupera depois.",
  },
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

/**
 * Órgãos sociais. A Direção está preenchida; a Mesa da Assembleia Geral
 * e o Conselho Fiscal continuam por confirmar — enquanto um nome for
 * "A CONFIRMAR", a página mostra o aviso e esconde esse órgão.
 */
export const orgaosSociais: readonly Orgao[] = [
  {
    nome: "Direção",
    membros: [
      { cargo: "Presidente", nome: "Rodrigo Quadros" },
      { cargo: "Vice-presidente", nome: "Rafael Francisco Fontes Costa" },
      { cargo: "Vice-presidente", nome: "Daniel Silva Goulart" },
      { cargo: "Tesoureiro", nome: "Gustavo Fontes Xavier Jorge" },
      { cargo: "Vogal", nome: "Carlos Filipe Rodrigues Costa" },
      { cargo: "Vogal", nome: "Nuno Miguel de Castro de Amorim Oliveira Dias" },
      { cargo: "Vogal", nome: "Leila Gonçalves" },
      { cargo: "Vogal", nome: "Délcio Arménio da Silva" },
      { cargo: "Vogal", nome: "Gustavo Silveira Pinheiro Machado" },
      { cargo: "Vogal", nome: "Gaspar Ávila Batista" },
      { cargo: "Vogal", nome: "Eduardo Jorge Silva dos Santos" },
      { cargo: "Vogal", nome: "Alexandra Sofia Fontes Costa" },
      { cargo: "Vogal", nome: "Erica Alemão Quadros" },
      { cargo: "Vogal", nome: "Diana Isabel Oliveira da Silva" },
      { cargo: "Vogal", nome: "Dina Rosa Silveira da Silva" },
      { cargo: "Vogal", nome: "Arlindo da Silva Gonçalves" },
      { cargo: "Vogal", nome: "Fernando Salvador Pacheco Viveiros" },
      { cargo: "Vogal", nome: "Pedro Henrique Graciliano Reis" },
      { cargo: "Vogal", nome: "Tomás Goulart" },
      { cargo: "Vogal", nome: "João Oliveira" },
      { cargo: "Vogal", nome: "Danilo Macedo Bettencourt" },
      { cargo: "Vogal", nome: "Daniel Ribeiro Ferro" },
      { cargo: "Vogal", nome: "Marco Aurélio Simas Fagundes" },
      { cargo: "Vogal", nome: "Silvio Manuel Soares Gonçalves" },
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
