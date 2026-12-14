/**
 * Notícias do clube.
 *
 * ⚠️ CONTEÚDO DE EXEMPLO: os textos abaixo são fictícios, ainda que
 * construídos à volta de factos reais do clube (Rota dos Baleeiros, projeto
 * CAFRE, Regata João Baptista Medina). Servem para demonstrar a página.
 * Só aparecem enquanto o site não estiver ligado à pasta de notícias do
 * Drive (ver `src/lib/noticias.ts`): a partir daí as notícias são os
 * Documentos Google dessa pasta, e estes exemplos deixam de se ver.
 */

import type { NomeFoto } from "./fotos";

/** Um pedaço de texto com a formatação que trouxe do Documento Google. */
export type Trecho = {
  texto: string;
  negrito?: boolean;
  italico?: boolean;
  href?: string;
};

/** Imagem vinda de fora (das notícias escritas no Drive). */
export type ImagemRemota = {
  src: string;
  alt: string;
  largura: number;
  altura: number;
};

/**
 * Um bloco do corpo da notícia. Um texto simples é um parágrafo; as outras
 * formas só aparecem nas notícias que vêm do Drive.
 */
export type Bloco =
  | string
  | { tipo: "paragrafo"; trechos: readonly Trecho[] }
  | { tipo: "titulo"; texto: string }
  | { tipo: "lista"; ordenada: boolean; itens: readonly (readonly Trecho[])[] }
  | { tipo: "imagem"; imagem: ImagemRemota };

export type Noticia = {
  slug: string;
  titulo: string;
  data: string; // ISO (AAAA-MM-DD)
  categoria: string;
  resumo: string;
  corpo: readonly Bloco[];
  autor?: string;
  /** Imagem de abertura, de `src/content/fotos.ts`. Opcional. */
  imagem?: NomeFoto;
  /** Imagem de abertura vinda do Drive. */
  capa?: ImagemRemota;
};

export const noticiasDeExemplo: readonly Noticia[] = [
  {
    slug: "exemplo-duplo-titulo-rota-dos-baleeiros",
    imagem: "doisBotesEmProva",
    titulo: "Duplo título na Rota dos Baleeiros 2026",
    data: "2026-09-20",
    categoria: "Competição",
    resumo:
      "As companhas masculina e feminina do clube venceram as respetivas provas de remo do circuito regional.",
    corpo: [
      "As duas companhas do Clube Náutico de Santa Cruz das Ribeiras fecharam a Rota dos Baleeiros 2026 no lugar mais alto: título no remo masculino e título no remo feminino.",
      "O resultado confirma o trabalho de uma época inteira, com treinos regulares desde a primavera e uma frota mantida pelos próprios sócios, entre carpintaria, pintura e aparelho.",
      "A direção agradece aos atletas, às famílias que asseguraram deslocações e a todos os sócios que acompanharam as comitivas pelas ilhas.",
    ],
    autor: "Direção do CNSC",
  },
  {
    slug: "exemplo-projeto-cafre",
    imagem: "escolaDeVelaIgreja",
    titulo: "Projeto CAFRE leva as crianças ao bote pela primeira vez",
    data: "2026-06-14",
    categoria: "Formação",
    resumo:
      "A embarcação à escala, construída nas Ribeiras pelos sócios com o Município, já está em uso nas sessões de iniciação.",
    corpo: [
      "O projeto CAFRE deu ao clube uma embarcação à escala de quem começa, construída nas Ribeiras pelos sócios em parceria com o Município das Lajes do Pico.",
      "A ideia é simples e faltava há muito: um bote proporcional ao tamanho das crianças, para que o primeiro contacto com o mar e com o remo se faça em segurança e sem intimidação.",
      "As primeiras sessões decorreram com turmas da freguesia. O programa continua ao longo do ano letivo, em articulação com as escolas do concelho.",
    ],
    autor: "Coordenação de Formação",
  },
  {
    slug: "exemplo-regata-joao-baptista-medina",
    imagem: "regataVistaDoCais",
    titulo: "Regata João Baptista Medina reuniu botes de toda a ilha",
    data: "2026-08-09",
    categoria: "Comunidade",
    resumo:
      "A prova, classificada como Evento de Interesse Público pelo Governo Regional dos Açores, voltou a encher o porto de Santa Cruz.",
    corpo: [
      "A Regata João Baptista Medina é hoje um dos pontos altos do calendário do clube e está classificada como Evento de Interesse Público pelo Governo Regional dos Açores.",
      "A edição deste ano juntou tripulações de vários pontos da ilha, num dia de vento constante que permitiu cumprir o programa completo de provas.",
      "Ao fim da tarde, o porto manteve-se cheio para a entrega de prémios — um dos momentos em que se percebe que o clube é, antes de tudo, da freguesia.",
    ],
    autor: "Direção do CNSC",
  },
  {
    slug: "exemplo-porto-aberto",
    imagem: "porto",
    titulo: "Porto Aberto: o clube de portas abertas à comunidade",
    data: "2026-05-17",
    categoria: "Comunidade",
    resumo:
      "Tarde de visitas aos botes, saídas de mar acompanhadas e conversa com quem ainda se lembra da baleação.",
    corpo: [
      "Os encontros Porto Aberto são as tardes em que o clube abre as portas a quem nunca entrou num bote.",
      "Houve visita guiada aos quatro botes, saídas de mar acompanhadas por sócios experientes e uma conversa com antigos baleeiros da freguesia sobre o tempo em que isto era trabalho e não desporto.",
      "O próximo Porto Aberto será anunciado nesta página e nas redes sociais do clube.",
    ],
    autor: "Direção do CNSC",
  },
  {
    slug: "exemplo-assembleia-geral-ordinaria",
    titulo: "Convocatória: Assembleia Geral Ordinária",
    data: "2026-11-02",
    categoria: "Clube",
    resumo:
      "Apreciação do plano de atividades e do orçamento para o ano seguinte. Só votam os sócios com quotas em dia.",
    corpo: [
      "Nos termos dos estatutos, são convocados todos os sócios para a Assembleia Geral Ordinária, a realizar na sede do clube, no Largo do Ramal.",
      "Ordem de trabalhos: 1) apreciação e votação do plano de atividades e orçamento; 2) informações da direção sobre a época desportiva e sobre a manutenção da frota; 3) outros assuntos de interesse para o clube.",
      "Só podem votar os sócios com as quotas em dia. O pagamento pode ser regularizado na própria noite, antes do início dos trabalhos, ou online na área de sócios deste site.",
    ],
    autor: "Mesa da Assembleia Geral",
  },
];
