import type { StaticImageData } from "next/image";

import vistaRibeiras from "@/fotos/vista-ribeiras.jpg";
import porto from "@/fotos/porto.jpg";
import boteAcoreana from "@/fotos/bote-acoreana.jpg";
import boteRosaMaria from "@/fotos/bote-rosa-maria.jpg";
import boteSenhoraFatima from "@/fotos/bote-senhora-de-fatima.jpg";
import museuBaleeiros from "@/fotos/museu-baleeiros.jpg";
import pontasNegras from "@/fotos/pontas-negras.jpg";
import miradouro from "@/fotos/miradouro.jpg";
import velaBoteAVela from "@/fotos/vela-bote-a-vela.jpg";
import velaCintrao from "@/fotos/vela-cintrao.jpg";
import registoAntigo from "@/fotos/registo-1913.jpg";
import regata from "@/fotos/regata.jpg";
import boteNoCais from "@/fotos/bote-no-cais.jpg";
import oficina from "@/fotos/oficina.jpg";
import proa from "@/fotos/proa.jpg";
import planoConstrucao from "@/fotos/plano-construcao.jpg";
import lanchaNoMar from "@/fotos/lancha-no-mar.jpg";

/**
 * FOTOGRAFIAS — PROVISÓRIAS
 *
 * Nenhuma destas fotos é do clube. São imagens das Ribeiras, da costa das
 * Lajes do Pico e de botes baleeiros açorianos, tiradas do Wikimedia Commons
 * porque estão em domínio público ou com licença livre. Servem para o site
 * não ficar vazio enquanto não houver fotografias próprias.
 *
 * Quando o clube tiver as suas:
 *  1. Substitua os ficheiros em `src/fotos/` (mantendo os nomes, ou mudando
 *     os `import` acima).
 *  2. Reescreva o `alt` de cada uma — descreve o que se vê, para quem não vê.
 *  3. Apague o `credito` das que passarem a ser do clube; a página
 *     /creditos deixa de as listar sozinha.
 *
 * As licenças CC BY-SA obrigam a creditar o autor e a indicar a licença —
 * é o que a página /creditos faz. Não as retire sem retirar também a foto.
 */

export type Credito = {
  autor: string;
  licenca: string;
  /** Página do ficheiro no Wikimedia Commons. */
  url: string;
};

export type Foto = {
  src: StaticImageData;
  /** Texto alternativo: o que se vê, não o nome do ficheiro. */
  alt: string;
  /** Legenda curta, quando a imagem é mostrada em grande. */
  legenda?: string;
  /** Ausente quando a foto for do próprio clube. */
  credito?: Credito;
  /** Ano da fotografia. Agrupa a galeria; sem ele, fica em "sem data". */
  ano?: number;
};

const pd = (url: string): Credito => ({
  autor: "José Luís Ávila Silveira / Pedro Noronha e Costa",
  licenca: "Domínio público",
  url,
});

const ap = (url: string, licenca = "CC BY-SA 4.0"): Credito => ({
  autor: "Armando Pacheco",
  licenca,
  url,
});

export const fotos = {
  vistaRibeiras: {
    src: vistaRibeiras,
    ano: 2010,
    alt: "Santa Cruz das Ribeiras vista de cima: o porto e o quebra-mar à esquerda, as casas de telhado vermelho encostadas à costa e o mar aberto ao fundo.",
    legenda: "Santa Cruz das Ribeiras, com o porto à esquerda",
    credito: pd(
      "https://commons.wikimedia.org/wiki/File:Santa_Cruz_das_Ribeiras,_vista_parcial,_concelho_das_Lajes_do_Pico,_ilha_do_Pico,_A%C3%A7ores,_Portugal.JPG",
    ),
  },
  porto: {
    src: porto,
    ano: 2010,
    alt: "O cais do porto piscatório de Santa Cruz das Ribeiras, com embarcações varadas e o guindaste ao fundo.",
    legenda: "O porto piscatório das Ribeiras",
    credito: pd(
      "https://commons.wikimedia.org/wiki/File:Porto_das_Ribeiras_de_Santa_Cruz_,_Santa_Cruz_das_Ribeiras,_Porto_piscat%C3%B3rio,_concelho_das_Lajes_do_Pico,_ilha_do_Pico,_A%C3%A7ores,_Portugal.JPG",
    ),
  },
  boteAcoreana: {
    src: boteAcoreana,
    ano: 2015,
    alt: 'A lancha baleeira "Açoreana", matrícula LP-73-B, varada em terra nas Ribeiras, com o casco pintado de vermelho e branco.',
    legenda: "A Açoreana, LP-73-B, nas Ribeiras",
    credito: ap("https://commons.wikimedia.org/wiki/File:A%C3%A7oreana_LP-73-B.JPG"),
  },
  boteRosaMaria: {
    src: boteRosaMaria,
    ano: 2015,
    alt: 'A lancha baleeira "Rosa Maria", matrícula LP-70-B, sobre um atrelado no cais, com a ilha ao fundo.',
    legenda: "A Rosa Maria, LP-70-B",
    credito: ap("https://commons.wikimedia.org/wiki/File:Rosa_Maria_LP-70-B.JPG"),
  },
  boteSenhoraFatima: {
    src: boteSenhoraFatima,
    ano: 2015,
    alt: 'A lancha baleeira "Senhora de Fátima", matrícula LP-74-B, em recuperação nas Lajes do Pico, com o mastro erguido contra um céu de nuvens carregadas.',
    legenda: "A Senhora de Fátima em recuperação, nas Lajes do Pico",
    credito: ap(
      "https://commons.wikimedia.org/wiki/File:Senhora_de_F%C3%A1tima_LP-74-B.JPG",
    ),
  },
  museuBaleeiros: {
    src: museuBaleeiros,
    ano: 2015,
    alt: "Um bote baleeiro em exposição no Museu do Pico, com o cavername à vista e remos encostados à parede de pedra.",
    legenda: "Bote baleeiro em exposição no Museu do Pico",
    credito: ap("https://commons.wikimedia.org/wiki/File:Santa_Teresinha_LP-2-B.JPG"),
  },
  pontasNegras: {
    src: pontasNegras,
    ano: 2010,
    alt: "A costa de lava negra das Pontas Negras, nas Lajes do Pico, com o mar a rebentar nas rochas e o céu carregado.",
    legenda: "Pontas Negras, Lajes do Pico",
    credito: pd(
      "https://commons.wikimedia.org/wiki/File:Pontas_Negras,_Paisagem,_Lajes_do_Pico,_ilha_do_Pico,_A%C3%A7ores,_Portugal.JPG",
    ),
  },
  miradouro: {
    src: miradouro,
    ano: 2010,
    alt: "A costa sul do Pico vista do miradouro das Ribeiras: currais de vinha, casas dispersas e o mar sob um céu de nevoeiro baixo.",
    legenda: "A costa das Ribeiras vista do miradouro",
    credito: pd(
      "https://commons.wikimedia.org/wiki/File:Miradouro_das_Ribeiras,_vistas,_concelho_das_Lajes_do_Pico,_ilha_do_Pico,_A%C3%A7ores,_Portugal.JPG",
    ),
  },
  velaBoteAVela: {
    src: velaBoteAVela,
    ano: 2013,
    alt: "Um bote baleeiro a navegar à vela com a tripulação debruçada a barlavento, pano branco cheio e a costa de uma ilha ao fundo.",
    legenda: "Bote baleeiro em prova, à vela",
    credito: ap(
      "https://commons.wikimedia.org/wiki/File:Bote_baleeiro_Santa_Maria.jpg",
      "CC BY-SA 3.0",
    ),
  },
  velaCintrao: {
    src: velaCintrao,
    ano: 2012,
    alt: "Um bote baleeiro adornado sob rajada, com as duas velas cheias e a proa a levantar água sobre o mar azul.",
    legenda: "Bote baleeiro sob rajada",
    credito: ap("https://commons.wikimedia.org/wiki/File:Cintr%C3%A3o.jpg"),
  },
  registoAntigo: {
    src: registoAntigo,
    ano: 1913,
    alt: "Página manuscrita de 1913 do registo de um bote baleeiro na capitania, com selos colados e anotações a vermelho.",
    legenda: "Registo de um bote baleeiro, 1913",
    credito: ap("https://commons.wikimedia.org/wiki/File:Santo_Cristo_1.jpg", "CC0"),
  },
  regata: {
    src: regata,
    alt: "Dois botes baleeiros lado a lado em regata, à vela, com um ilhéu ao fundo.",
    legenda: "Regata de botes baleeiros",
    credito: ap(
      "https://commons.wikimedia.org/wiki/File:Regata_grupo_oriental.jpg",
      "CC BY-SA 3.0",
    ),
  },
  boteNoCais: {
    src: boteNoCais,
    alt: "Um bote baleeiro varado no cais, de casco branco com frisos encarnados, com a vila e a encosta do Pico ao fundo.",
    legenda: "Bote baleeiro no cais, São Roque do Pico",
    credito: {
      autor: "Carlos Luis M C da Cruz",
      licenca: "Domínio público",
      url: "https://commons.wikimedia.org/wiki/File:Barco_baleeiro_s_roque_pico.JPG",
    },
  },
  oficina: {
    src: oficina,
    alt: "Um bote baleeiro de casco branco com friso encarnado, pousado em terra dentro de um armazém, visto de popa para a proa.",
    legenda: "Bote recolhido em armazém",
    credito: ap(
      "https://commons.wikimedia.org/wiki/File:Bote_baleeiro_Santo_Andr%C3%A9.JPG",
      "CC BY-SA 3.0",
    ),
  },
  proa: {
    src: proa,
    alt: "Pormenor da proa de um bote baleeiro em terra, com o casco branco e a borda pintada de azul.",
    legenda: "Proa de um bote baleeiro",
    credito: ap(
      "https://commons.wikimedia.org/wiki/File:S%C3%A3o_Jo%C3%A3o_Evangelista.JPG",
      "CC BY-SA 3.0",
    ),
  },
  planoConstrucao: {
    src: planoConstrucao,
    alt: "Plano de construção manuscrito de um bote baleeiro açoriano, com as vistas de perfil, planta e secções.",
    legenda: "Plano de construção de um bote baleeiro",
    credito: {
      autor: "Autor desconhecido",
      licenca: "Domínio público",
      url: "https://commons.wikimedia.org/wiki/File:Azorean_whaling_boat.jpg",
    },
  },
  lanchaNoMar: {
    src: lanchaNoMar,
    alt: "Uma lancha baleeira a motor em navegação junto ao porto, com pessoas a bordo.",
    legenda: "Lancha baleeira em navegação",
    credito: {
      autor: "Márcia Dutra Pinto",
      licenca: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Lancha_Maria_Manuela.JPG",
    },
  },
} as const satisfies Record<string, Foto>;

export type NomeFoto = keyof typeof fotos;

/** Todas as fotos que precisam de atribuição, para a página /creditos. */
const todas: readonly Foto[] = Object.values(fotos);

export const fotosComCredito = todas.filter(
  (f): f is Foto & { credito: Credito } => Boolean(f.credito),
);

/**
 * VÍDEO DE CAPA — opcional, desligado.
 *
 * O cabeçalho da página inicial aceita um vídeo em vez da fotografia. Para o
 * ligar: ponha um MP4 curto (5–15 s, sem som, menos de 5 MB) em
 * `public/video/`, e troque `null` por:
 *
 *   { src: "/video/mar.mp4", poster: fotos.vistaRibeiras }
 *
 * O vídeo só arranca se o visitante não tiver pedido menos animação no
 * sistema; caso contrário fica a fotografia de capa. Não ponha vídeos
 * pesados: a página inicial é a primeira coisa que carrega.
 */
export const videoCapa: { src: string; poster: Foto } | null = null;
