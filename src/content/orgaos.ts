/**
 * Missão, valores, cronologia e órgãos sociais.
 * Conteúdo retomado do site anterior, com a cronologia corrigida a partir
 * do arquivo da Direção (relatório de atividades de 2026).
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
      "Quem quiser pode estar por dentro do clube: da visão, das ideias, dos projetos e das contas, que são aprovadas em Assembleia Geral. Os relatórios, as contas e os estatutos ficam publicados neste site, para os sócios e para quem os quiser ler.",
  },
  {
    titulo: "Tradição",
    texto:
      "Os quatro botes estão classificados como Património Regional dos Açores. Não são peças de museu: são armados e levados ao mar pelos sócios, e mantidos por mestres carpinteiros com a ajuda dos sócios e de voluntários.",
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
    ano: "2012",
    titulo: "Classificação dos botes",
    texto:
      "O Boavista, o São Miguel, o São João e o Maria da Boa Viagem são classificados como património baleeiro regional.",
  },
  {
    ano: "2022–2025",
    titulo: "Regata João Baptista Medina",
    texto: "Evento de Interesse Público pelo Governo Regional dos Açores.",
  },
  {
    ano: "Março de 2026",
    titulo: "Nova Direção, Mar Aberto",
    texto:
      "A nova Direção toma posse a 15 de março, com a missão de digitalizar o clube e abri-lo à comunidade: que todos possam conhecer a visão, as ideias, os projetos e as contas. Este site nasce daí.",
  },
  {
    ano: "2026",
    titulo: "25 anos, dois títulos",
    texto:
      "Campeões da Rota dos Baleeiros no remo masculino e no feminino, dois votos de congratulação da Assembleia Legislativa e o bote baleeiro açoriano no Inventário Nacional do Património Cultural Imaterial.",
  },
] as const;

export type Orgao = {
  nome: string;
  membros: readonly { cargo: string; nome: string }[];
};

/**
 * Órgãos sociais, como constam do termo de posse de 15 de março de 2026
 * (ata n.º 13) e do Plano de Desenvolvimento Desportivo 2027, que traz os
 * nomes com acentos. Eleitos na Assembleia Geral de 8 de março de 2026.
 *
 * A ata só tem nome e apelido dos membros da Assembleia Geral e do
 * Conselho Fiscal; os nomes completos entram quando a Direção os der.
 * Enquanto um nome for "A CONFIRMAR", a página esconde esse órgão.
 */
export const orgaosSociais: readonly Orgao[] = [
  {
    nome: "Direção",
    membros: [
      { cargo: "Presidente", nome: "Rodrigo Tavares Quadros" },
      { cargo: "Vice-presidente", nome: "Rafael Francisco Fontes Costa" },
      { cargo: "Vice-presidente", nome: "Daniel Silva Goulart" },
      { cargo: "Secretária", nome: "Leila Gonçalves" },
      { cargo: "Tesoureiro", nome: "Gustavo Fontes Xavier Jorge" },
      { cargo: "Vogal", nome: "Carlos Filipe Rodrigues Costa" },
      { cargo: "Vogal", nome: "Nuno Miguel de Castro de Amorim Oliveira Dias" },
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
      { cargo: "Vogal", nome: "Heber Leal" },
    ],
  },
  {
    nome: "Mesa da Assembleia Geral",
    membros: [
      { cargo: "Presidente", nome: "Jessica Azevedo" },
      { cargo: "Vice-presidente", nome: "César Tavares" },
      { cargo: "Secretário", nome: "Walter Machado" },
    ],
  },
  {
    nome: "Conselho Fiscal",
    membros: [
      { cargo: "Presidente", nome: "Rui Fernando Azevedo Costa" },
      { cargo: "Secretário", nome: "Jorge Silva" },
      { cargo: "Relator", nome: "Luís Machado" },
    ],
  },
] as const;
