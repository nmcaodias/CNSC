/**
 * Atividades e eventos do clube.
 *
 * Os factos e números vêm do relatório de atividades de 2026 e do plano de
 * atividades para 2027 da Direção. O calendário de 2027 está por definir:
 * as datas entram aqui quando forem anunciadas.
 */

import type { NomeFoto } from "./fotos";

export type Atividade = {
  slug: string;
  nome: string;
  resumo: string;
  descricao: string;
  detalhes?: string;
  /** Fotografia de abertura da secção, de `src/content/fotos.ts`. */
  foto?: NomeFoto;
  /** `object-position` da fotografia, quando o motivo não está ao centro. */
  posicao?: string;
};

export const resumoAtividades =
  "Da herança baleeira à competição e à formação: botes baleeiros, vela, remo e pesca desportiva, para todas as idades.";

export const atividades: readonly Atividade[] = [
  {
    slug: "botes-baleeiros",
    foto: "botesNoCais",
    nome: "Botes Baleeiros",
    resumo:
      "A alma do clube. Com quatro botes históricos classificados, preservamos a tradição baleeira do Pico.",
    descricao:
      "Os quatro botes do clube estão classificados como Património Regional dos Açores. Não são peças de museu: são armados e levados ao mar pelos sócios. A manutenção é feita por mestres carpinteiros, com a ajuda dos sócios e de voluntários. É em torno deles que se organiza quase tudo o que o clube faz.",
    detalhes:
      "Em 2026 os quatro botes tiveram obras de conservação ou recuperação, com o apoio da Direção Regional da Cultura. No dia a dia, os sócios e os voluntários ajudam os mestres carpinteiros a cuidar deles.",
  },
  {
    slug: "vela",
    foto: "botesAVelaEmRegata",
    nome: "Vela",
    resumo:
      "Os botes do Clube à vela na Rota dos Baleeiros, com companhas que aprendem com quem tem muita experiência no bote.",
    descricao:
      "A vela latina dos botes baleeiros exige leitura do vento, manobra coordenada e confiança entre toda a companha. O clube corre a Rota dos Baleeiros, o circuito de botes baleeiros da ilha do Pico, e as companhas formam-se ao lado de quem já tem muitos anos de bote. Em 2026 o São Miguel venceu as provas de São João e de São Mateus e acabou a Rota em 3.º lugar.",
  },
  {
    slug: "remo",
    foto: "remoEmProva",
    nome: "Remo",
    resumo:
      "Companhas masculinas e femininas, campeãs da Rota dos Baleeiros 2026 no remo masculino e no remo feminino.",
    descricao:
      "O clube tem companhas masculinas e femininas, campeãs da Rota dos Baleeiros 2026 no remo masculino e no remo feminino. Em 2026 as companhas do clube ganharam as seis provas do remo feminino. É a modalidade mais exigente em cadência e sincronia, e a porta de entrada mais comum para quem quer chegar depois à vela.",
  },
  {
    slug: "formacao",
    foto: "cafreEsperancaNaFesta",
    posicao: "50% 73%",
    nome: "Formação",
    resumo:
      "Programa de Formação em Vela e Remo Tradicional, com uma embarcação tipo CAFRE construída pelos sócios, em parceria com o Município e a Associação Cultural Terra Baleeira.",
    descricao:
      "Com o Município das Lajes do Pico, o clube está a construir uma embarcação tipo CAFRE, à escala de quem começa. A Associação Cultural Terra Baleeira cede o kit de construção, pelo contrato-programa assinado com o Município e o clube a 10 de dezembro de 2026; os sócios constroem em voluntariado e a embarcação fica do clube. O lançamento está previsto para junho de 2027, com sessões abertas às crianças, às escolas, às famílias e às instituições da freguesia.",
    detalhes:
      "Em 2026, cerca de 40 pessoas experimentaram o mar com o CAFRE Esperança, cedido pelo Município.",
  },
  {
    slug: "pesca-desportiva",
    foto: "molhe",
    nome: "Pesca Desportiva",
    resumo:
      "Equipa federada no campeonato da Associação de Pesca Desportiva da Ilha do Pico. Uma modalidade aberta a todas as idades.",
    descricao:
      "O clube é filiado na Federação Portuguesa de Pesca Desportiva e compete no campeonato da Associação de Pesca Desportiva da Ilha do Pico, de abril a setembro. Em 2026 teve 11 pescadores inscritos e organizou no Porto de Santa Cruz a 8.ª prova do campeonato. Em novembro, a equipa foi também a Santa Maria. É das atividades mais abertas do clube, para todas as idades, com ou sem experiência de competição.",
  },
  {
    slug: "eventos",
    foto: "festaDoClubeANoite",
    nome: "Eventos e Dias Abertos",
    resumo:
      "O festival Santa Cruz, Terra do Mar, a Open Regatta e os encontros Porto Aberto: o Clube aberto à comunidade.",
    descricao:
      "Ao longo do ano o clube abre-se à freguesia e a quem a visita: o festival Santa Cruz, Terra do Mar, a Open Regatta e os encontros Porto Aberto. São os dias em que quem nunca entrou num bote tem oportunidade de o fazer.",
  },
] as const;

/**
 * Eventos do clube. Para 2027 só o festival tem fim de semana previsto; as
 * outras datas entram aqui quando forem anunciadas.
 */
export const eventos = [
  {
    nome: "Regata João Baptista Medina",
    detalhe:
      "A prova do clube, no Porto das Ribeiras. Conta para a Rota dos Baleeiros e foi declarada de interesse público pelo Governo Regional.",
    quando: "Agosto, no festival",
  },
  {
    nome: "Santa Cruz, Terra do Mar",
    detalhe:
      "O festival da freguesia desde 2009, com a regata, jogos populares, o Trilho das Ribeiras, passeios em bote baleeiro e a Procissão Marítima.",
    quando: "13 a 15 de agosto de 2027",
  },
  {
    nome: "Porto Aberto e Open Regatta",
    detalhe:
      "Regata aberta e gratuita, com companhas mistas, nos botes do clube. É o dia de quem nunca entrou num bote.",
    quando: "2027: de junho a setembro, datas a anunciar",
  },
  {
    nome: "Rota dos Baleeiros",
    detalhe:
      "O circuito de vela e remo de botes baleeiros da ilha do Pico. Em 2026 o clube foi campeão no remo masculino e no remo feminino.",
    quando: "Junho a agosto",
  },
  {
    nome: "Prova de pesca desportiva",
    detalhe:
      "Uma prova do campeonato da Associação de Pesca Desportiva da Ilha do Pico no Porto de Santa Cruz, aberta à comunidade.",
    quando: "Setembro",
  },
] as const;
