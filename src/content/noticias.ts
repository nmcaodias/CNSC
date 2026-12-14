/**
 * Notícias do clube.
 *
 * As notícias publicam-se como Documentos Google na pasta de notícias do
 * Drive (ver `src/lib/noticias.ts` e `docs/publicar-no-drive.md`). A lista
 * abaixo é a de recurso: só se vê enquanto o site não estiver ligado ao
 * Drive. Conta a época de 2026 a partir do relatório de atividades da
 * Direção, e as mesmas notícias estão publicadas na pasta do Drive.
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

export const noticiasLocais: readonly Noticia[] = [
  {
    slug: "assembleia-legislativa-aprova-dois-votos-de-congratulacao-pelos-25-anos-do-clube",
    imagem: "remoDoClube",
    titulo:
      "Assembleia Legislativa aprova dois votos de congratulação pelos 25 anos do Clube",
    data: "2026-09-17",
    categoria: "Clube",
    resumo:
      "Os dois votos foram aprovados por unanimidade, a 16 de junho e a 17 de setembro. No mesmo mês, o bote baleeiro açoriano entrou no Inventário Nacional do Património Cultural Imaterial.",
    corpo: [
      "A Assembleia Legislativa da Região Autónoma dos Açores aprovou por unanimidade dois votos de congratulação pelos 25 anos do Clube Náutico de Santa Cruz, a 16 de junho e a 17 de setembro.",
      "O clube foi fundado a 7 de junho de 2001 para manter vivas as tradições náuticas das Ribeiras. Vinte e cinco anos depois, leva ao mar quatro botes baleeiros classificados, tem companhas masculinas e femininas e uma secção de pesca desportiva.",
      "Também em setembro, a manifestação «Bote Baleeiro Açoriano: arte de manuseamento e construção nas Lajes do Pico» foi inscrita no Inventário Nacional do Património Cultural Imaterial, e o clube é citado na ficha de inventário. O clube deu ainda carta de apoio à candidatura do bote baleeiro à UNESCO, que o Município das Lajes do Pico prevê apresentar em 2027.",
      "Obrigado a todos os sócios que fizeram estes 25 anos.",
    ],
    autor: "Direção do CNSC",
  },
  {
    slug: "pesca-desportiva-a-ultima-prova-do-campeonato-foi-em-santa-cruz",
    imagem: "molheDeCima",
    titulo: "Pesca desportiva: a última prova do campeonato foi em Santa Cruz",
    data: "2026-09-20",
    categoria: "Pesca",
    resumo:
      "O clube organizou no Porto de Santa Cruz a 8.ª e última prova do campeonato da Associação de Pesca Desportiva da Ilha do Pico.",
    corpo: [
      "A 20 de setembro, o clube organizou no Porto de Santa Cruz a 8.ª e última prova do campeonato da Associação de Pesca Desportiva da Ilha do Pico. A prova foi aberta à comunidade, com alojamento para os participantes de fora, almoço convívio e entrega de taças.",
      "O clube é filiado na Federação Portuguesa de Pesca Desportiva e teve 11 pescadores inscritos em 2026. Correu o campeonato da ilha, de abril a setembro, e esteve no Festival de Julho, na Calheta de São Jorge.",
      "Para 2027 o objetivo é estar em todas as provas do campeonato e ter mais pescadores inscritos. Quem se quiser juntar pode falar com o clube.",
    ],
    autor: "Direção do CNSC",
  },
  {
    slug: "duas-companhas-do-clube-campeas-da-rota-dos-baleeiros",
    imagem: "doisBotesEmProva",
    titulo: "Duas companhas do Clube campeãs da Rota dos Baleeiros",
    data: "2026-08-31",
    categoria: "Regatas",
    resumo:
      "O São Joaquim venceu as seis provas do remo masculino e o Boavista é campeão no remo feminino. Nenhum clube levou tantas equipas ao circuito.",
    corpo: [
      "A época de 2026 da Rota dos Baleeiros acabou com dois títulos para o Clube Náutico de Santa Cruz. No remo masculino, a companha do São Joaquim ganhou as seis provas. No remo feminino, a companha do Boavista venceu as quatro primeiras, em São João, na Calheta, em São Mateus e no Cais Agosto, foi segunda nas Ribeiras e terceira na Semana dos Baleeiros.",
      "As seis provas do remo feminino foram todas ganhas por companhas do clube. Na vela, o São Miguel venceu em São João e em São Mateus e acabou em 3.º lugar, com quatro botes do clube entre os oito primeiros.",
      "Correram cinco botes, os quatro do clube e o São Joaquim, bote particular que regateia com a frota, em 60 participações de equipas. Nas provas com classificação oficial, o clube ganhou 14 de 16. E nenhum outro clube teve tantas equipas nas classificações finais: o clube teve 14, o seguinte 8.",
      "Fora da Rota, a companha do São Miguel ganhou o remo masculino na 2.ª Regata Cidade de Ponta Delgada, a 6 e 7 de junho, nos 125 anos do Clube Naval de Ponta Delgada.",
      "Obrigado aos atletas, aos patrões, às famílias e a quem trata dos botes ao longo do ano.",
    ],
    autor: "Direção do CNSC",
  },
  {
    slug: "santa-cruz-terra-do-mar-tres-dias-de-festa-nos-25-anos-do-clube",
    imagem: "naGrelha",
    titulo: "Santa Cruz, Terra do Mar: três dias de festa nos 25 anos do Clube",
    data: "2026-08-16",
    categoria: "Eventos",
    resumo:
      "De 14 a 16 de agosto, o festival juntou a freguesia à volta da regata, com jogos, música, passeios de bote e a Procissão Marítima.",
    corpo: [
      "O Festival Santa Cruz, Terra do Mar, fez-se este ano de 14 a 16 de agosto e foi a festa dos 25 anos do clube, com a regata no centro.",
      "Na sexta-feira houve jogos populares, o Trilho das Ribeiras, passeios em botes baleeiros, caldo de peixe, cantigas e tocadores da nossa terra, fado e chamarritas.",
      "No sábado correu-se a Regata João Baptista Medina, de remo e de vela, com entrega de prémios e o Jantar da Regata.",
      "No domingo houve Missa Campal, Procissão Marítima, porco no espeto e o concerto da Filarmónica.",
      "A edição de 2027 está prevista para 13 a 15 de agosto.",
    ],
    autor: "Direção do CNSC",
  },
  {
    slug: "regata-joao-baptista-medina-dez-companhas-do-clube-no-porto-das-ribeiras",
    imagem: "regataVistaDoCais",
    titulo:
      "Regata João Baptista Medina: dez companhas do Clube no Porto das Ribeiras",
    data: "2026-08-15",
    categoria: "Regatas",
    resumo:
      "Cerca de 70 atletas do clube na prova de casa, que contou para a Rota dos Baleeiros. Mais de 220 pessoas ficaram para o almoço.",
    corpo: [
      "A Regata João Baptista Medina correu-se a 15 de agosto no Porto das Ribeiras, no centro do Festival Santa Cruz, Terra do Mar. Foi autorizada pela Capitania do Porto da Horta, declarada de interesse público pela Secretaria Regional da Educação, Cultura e Desporto e contou para a Rota dos Baleeiros.",
      "O clube pôs no mar dez companhas, cerca de 70 atletas: cinco de remo masculino, quatro de remo feminino e uma à vela. No remo, tanto no masculino como no feminino, o São Joaquim e o Boavista ficaram nos dois primeiros lugares.",
      "O clube voltou a convidar atletas de São Miguel para correrem nas Ribeiras, no bote São Miguel, com estadia e alimentação asseguradas. É um intercâmbio que traz gente nova a Santa Cruz e põe os nossos atletas em contacto com outras companhas.",
      "Mais de 220 pessoas sentaram-se ao almoço, e o dia acabou no Jantar da Regata, aberto a toda a comunidade.",
    ],
    autor: "Direção do CNSC",
  },
  {
    slug: "programa-de-formacao-em-vela-e-remo-tradicional-com-o-municipio",
    imagem: "escolaDeVelaIgreja",
    titulo: "Programa de Formação em Vela e Remo Tradicional com o Município",
    data: "2026-07-06",
    categoria: "Formação",
    resumo:
      "O clube vai construir, com os sócios, uma embarcação tipo CAFRE para ensinar vela e remo às crianças, às escolas e às famílias.",
    corpo: [
      "A Direção aprovou por unanimidade, a 6 de julho, o Programa de Formação em Vela e Remo Tradicional com embarcação tipo CAFRE, definido com o Município das Lajes do Pico. Decorre de agosto de 2026 a agosto de 2027.",
      "O Município cede o kit de construção e a embarcação fica do clube, para fins formativos, desportivos, educativos e culturais. A construção é feita em voluntariado pelos sócios.",
      "O objetivo é pôr a embarcação no mar em junho de 2027 e abrir as sessões às crianças, às escolas, às famílias e a instituições como a Santa Casa da Misericórdia. É a pensar em quem vai levar o bote ao mar daqui a vinte anos.",
      "No Open Day de 27 de junho já houve sessões de formação com o CAFRE cedido pelo Município.",
    ],
    autor: "Direção do CNSC",
  },
  {
    slug: "1-cnsc-open-regatta-leva-40-pessoas-ao-bote",
    imagem: "porto",
    titulo: "1.ª CNSC Open Regatta leva 40 pessoas ao bote",
    data: "2026-06-27",
    categoria: "Eventos",
    resumo:
      "Regata aberta e gratuita na baía de Santa Cruz, com companhas mistas, para quem nunca tinha remado num bote baleeiro.",
    corpo: [
      "A 27 de junho, o clube organizou a primeira CNSC Open Regatta, com Open Day, na baía de Santa Cruz. A inscrição era gratuita, as companhas tinham de ser mistas e correu-se nos botes do clube.",
      "Participaram 40 pessoas, todas com seguro de acidentes pessoais. Para muitas foi a primeira vez num bote baleeiro.",
      "Foi a primeira vez que o clube abriu assim os botes à comunidade. No bote não se aprende só uma técnica: passam-se valores e junta-se a gente da terra.",
    ],
    autor: "Direção do CNSC",
  },
];
