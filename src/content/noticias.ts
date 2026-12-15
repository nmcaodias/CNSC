/**
 * Notícias do clube.
 *
 * Há duas origens, que o site junta (ver `src/lib/noticias.ts`):
 *
 *  - os artigos do Clube, escritos pela Direção e guardados no site, em
 *    `src/content/artigos.ts`: aparecem sempre;
 *  - os Documentos Google da pasta de notícias do Drive (ver
 *    `docs/publicar-no-drive.md`), para o dia a dia.
 *
 * A lista abaixo é a de recurso: só se vê enquanto o site não estiver
 * ligado ao Drive, e as mesmas notícias estão publicadas nessa pasta.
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
  /** O que se lê por baixo da fotografia. Sem ela, lê-se o `alt`. */
  legenda?: string;
};

/**
 * Um bloco do corpo da notícia. Um texto simples é um parágrafo. A citação,
 * a tabela e a galeria só existem nos artigos guardados no site: os
 * Documentos Google não as trazem.
 */
export type Bloco =
  | string
  | { tipo: "paragrafo"; trechos: readonly Trecho[] }
  | { tipo: "titulo"; texto: string }
  | { tipo: "lista"; ordenada: boolean; itens: readonly (readonly Trecho[])[] }
  | { tipo: "imagem"; imagem: ImagemRemota }
  | { tipo: "citacao"; texto: string; origem?: string }
  | {
      tipo: "tabela";
      /** Título por cima da tabela. */
      legenda?: string;
      cabecalho: readonly string[];
      linhas: readonly (readonly string[])[];
      /** Explicação por baixo (fonte, abreviaturas). */
      nota?: string;
    }
  | { tipo: "galeria"; imagens: readonly ImagemRemota[] };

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
      "A Associação Cultural Terra Baleeira cede o kit de construção e a embarcação fica do clube, para fins formativos, desportivos, educativos e culturais. A construção é feita em voluntariado pelos sócios.",
      "O objetivo é pôr a embarcação no mar em junho de 2027 e abrir as sessões às crianças, às escolas, às famílias e a instituições como a Santa Casa da Misericórdia. É a pensar em quem vai levar o bote ao mar daqui a vinte anos.",
      "No Open Day de 27 de junho já houve sessões de formação com o CAFRE cedido pelo Município.",
    ],
    autor: "Direção do CNSC",
  },
];
