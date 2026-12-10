/**
 * Atividades do clube, tal como no site anterior.
 * Horários e épocas estão marcados `A CONFIRMAR` onde não havia informação.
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
      "Os quatro botes do clube estão classificados como Património Regional dos Açores. Não são peças de museu: são armados, mantidos e levados ao mar pelos sócios, que asseguram a carpintaria, a pintura e o aparelho. É em torno deles que se organiza quase tudo o que o clube faz.",
    detalhes:
      "A manutenção da frota é trabalho voluntário dos sócios e depende das quotas e dos apoios que o clube consegue.",
  },
  {
    slug: "vela",
    foto: "velaAncora",
    nome: "Vela",
    resumo:
      "Os botes do Clube à vela na Rota dos Baleeiros, com companhas que aprendem com quem tem muita experiência no bote.",
    descricao:
      "A vela latina dos botes baleeiros exige leitura do vento, manobra coordenada e confiança entre toda a companha. O clube participa na Rota dos Baleeiros, o circuito regional que percorre as ilhas, e as companhas formam-se ao lado de quem já tem muitos anos de bote.",
  },
  {
    slug: "remo",
    foto: "remoCompanhaFeminina",
    nome: "Remo",
    resumo:
      "Companhas masculinas e femininas, campeãs da Rota dos Baleeiros 2026 no remo masculino e no remo feminino.",
    descricao:
      "O clube tem companhas masculina e feminina, ambas campeãs da Rota dos Baleeiros 2026 nas respetivas provas de remo. É a modalidade mais exigente em cadência e sincronia, e a porta de entrada mais comum para quem quer chegar depois à vela.",
  },
  {
    slug: "formacao",
    foto: "escolaDeVela",
    nome: "Formação",
    resumo:
      "Projeto CAFRE: uma embarcação à escala de quem começa, construída nas Ribeiras pelos sócios com o Município.",
    descricao:
      "O projeto CAFRE deu ao clube uma embarcação à escala de quem começa, construída nas Ribeiras pelos sócios em parceria com o Município. Serve o primeiro contacto das crianças com o mar e com o bote baleeiro, num formato seguro e adaptado ao tamanho delas.",
    detalhes: "Escola náutica aberta a todos, com condições especiais para sócios.",
  },
  {
    slug: "pesca-desportiva",
    foto: "molhe",
    nome: "Pesca Desportiva",
    resumo:
      "Equipa federada no campeonato da Associação de Pesca Desportiva da Ilha do Pico. Uma modalidade aberta a todas as idades.",
    descricao:
      "O clube tem equipa federada e compete no campeonato da Associação de Pesca Desportiva da Ilha do Pico. É das atividades mais abertas do clube: participa quem quiser, de qualquer idade, com ou sem experiência de competição.",
  },
  {
    slug: "eventos",
    foto: "mergulhoNoCais",
    nome: "Eventos e Dias Abertos",
    resumo:
      "O festival Santa Cruz, Terra do Mar, a Open Regatta e os encontros Porto Aberto: o Clube aberto à comunidade.",
    descricao:
      "Ao longo do ano o clube abre-se à freguesia e a quem a visita: o festival Santa Cruz, Terra do Mar, a Open Regatta e os encontros Porto Aberto. São os dias em que quem nunca entrou num bote tem oportunidade de o fazer.",
  },
] as const;

/** Eventos próprios do clube, com datas por confirmar a cada edição. */
export const eventos = [
  {
    nome: "Regata João Baptista Medina",
    detalhe:
      "Classificada como Evento de Interesse Público pelo Governo Regional dos Açores.",
    quando: "Anual · A CONFIRMAR",
  },
  {
    nome: "Santa Cruz, Terra do Mar",
    detalhe:
      "Festival do clube e da freguesia, com provas, demonstrações e programa cultural.",
    quando: "A CONFIRMAR",
  },
  {
    nome: "Open Regatta",
    detalhe: "Regata aberta a tripulações de fora do clube.",
    quando: "A CONFIRMAR",
  },
  {
    nome: "Porto Aberto",
    detalhe:
      "Encontros em que o clube abre as portas à comunidade, com saídas de mar e visita aos botes.",
    quando: "Ao longo do ano",
  },
  {
    nome: "Rota dos Baleeiros",
    detalhe:
      "Circuito regional de vela e remo de botes baleeiros, em que o clube participa com as suas companhas.",
    quando: "Época de regatas",
  },
] as const;
