import type { StaticImageData } from "next/image";

import capaRegata from "@/fotos/capa-regata.jpg";
import boteAVela from "@/fotos/bote-a-vela.jpg";
import velaAncora from "@/fotos/vela-ancora.jpg";
import regata from "@/fotos/regata.jpg";
import tripulacao from "@/fotos/tripulacao.jpg";
import aBordo from "@/fotos/a-bordo.jpg";
import boteAmarelo from "@/fotos/bote-amarelo.jpg";
import boteRosa from "@/fotos/bote-rosa.jpg";
import sedeDoClube from "@/fotos/sede-do-clube.jpg";
import botesNoCais from "@/fotos/botes-no-cais.jpg";
import vistaRibeiras from "@/fotos/vista-ribeiras.jpg";
import porto from "@/fotos/porto.jpg";
import piscina from "@/fotos/piscina.jpg";
import costa from "@/fotos/costa.jpg";
import aldeia from "@/fotos/aldeia.jpg";
import molhe from "@/fotos/molhe.jpg";
import frota from "@/fotos/frota.jpg";
import remo from "@/fotos/remo.jpg";
import remoPico from "@/fotos/remo-pico.jpg";
import frotaEmLinha from "@/fotos/frota-em-linha.jpg";
import partidaDaFrota from "@/fotos/partida-da-frota.jpg";
import remoEquipa from "@/fotos/remo-equipa.jpg";
import remoEsforco from "@/fotos/remo-esforco.jpg";
import boteCauda from "@/fotos/bote-cauda-de-baleia.jpg";
import velaPintada from "@/fotos/vela-pintada.jpg";
import lanchaAcoreana from "@/fotos/lancha-acoreana.jpg";
import mergulhoNoCais from "@/fotos/mergulho-no-cais.jpg";
import companhaFeminina from "@/fotos/companha-feminina.jpg";
import botesNaRampa from "@/fotos/botes-na-rampa.jpg";
import publicoNoMolhe from "@/fotos/publico-no-molhe.jpg";
import escolaDeVela from "@/fotos/escola-de-vela.jpg";
import escolaDeVelaIgreja from "@/fotos/escola-de-vela-igreja.jpg";
import remoFeminino from "@/fotos/remo-feminino.jpg";
import passeioDeBote from "@/fotos/passeio-de-bote.jpg";
import passeioDeLancha from "@/fotos/passeio-de-lancha.jpg";
import remoCompanhaFeminina from "@/fotos/remo-companha-feminina.jpg";
import remoCompanha from "@/fotos/remo-companha.jpg";
import boteAVela2026 from "@/fotos/bote-a-vela-2026.jpg";
import doisRemadores from "@/fotos/dois-remadores.jpg";
import embarque from "@/fotos/embarque.jpg";

/**
 * FOTOGRAFIAS DO CLUBE
 *
 * Todas as imagens desta pasta são do Clube Náutico de Santa Cruz das
 * Ribeiras. Não têm crédito externo nem licença a cumprir.
 *
 * Para trocar uma foto:
 *  1. Substitua o ficheiro em `src/fotos/` (mesmo nome, ou mude o `import`).
 *  2. Reescreva o `alt` — descreve o que se vê, para quem não vê a imagem.
 *  3. Acerte o `ano`, que é o que agrupa a galeria.
 *
 * Nenhuma página usa caminhos de ficheiro: todas pedem `fotos.<nome>`.
 *
 * REGRA: fora da galeria, só entram fotografias dos botes do clube — casco
 * branco com faixa azul-escura e filete vermelho, interior rosa. Os botes de
 * outros clubes, que aparecem nas regatas, ficam só na página /galeria.
 */

export type Credito = {
  autor: string;
  licenca: string;
  /** Página de origem da imagem, quando houver. */
  url: string;
};

export type Foto = {
  src: StaticImageData;
  /** Texto alternativo: o que se vê, não o nome do ficheiro. */
  alt: string;
  /** Legenda curta, quando a imagem é mostrada em grande. */
  legenda?: string;
  /** Só para imagens que não sejam do clube. */
  credito?: Credito;
  /** Ano da fotografia. Agrupa a galeria; sem ele, fica em "sem data". */
  ano?: number;
};

export const fotos = {
  capaRegata: {
    src: capaRegata,
    alt: "Dois botes baleeiros a navegar lado a lado à vista de Santa Cruz das Ribeiras, com a cruz de Cristo encarnada pintada na vela do primeiro e a encosta de vinha e casas atrás.",
    legenda: "Dois botes à vela, à vista das Ribeiras",
  },
  boteAVela: {
    src: boteAVela,
    ano: 2021,
    alt: "Um bote baleeiro de borda amarela a navegar à vela com a tripulação sentada a bordo, o pano branco cheio de vento e outro bote ao longe.",
    legenda: "Bote baleeiro em prova, ao largo das Ribeiras",
  },
  velaAncora: {
    src: velaAncora,
    ano: 2021,
    alt: "Um bote baleeiro adornado sob rajada, com uma âncora negra pintada na vela grande e a tripulação a barlavento.",
    legenda: "A vela da âncora, sob rajada",
  },
  regata: {
    src: regata,
    ano: 2021,
    alt: "Dois botes baleeiros lado a lado em regata, de velas cheias, com o mar aberto em volta e uma embarcação de apoio ao fundo.",
    legenda: "Dois botes em regata",
  },
  tripulacao: {
    src: tripulacao,
    ano: 2021,
    alt: "Tripulação de coletes salva-vidas azuis a bordo de um bote de borda encarnada, a trabalhar no pano enquanto o bote navega.",
    legenda: "A bordo, durante um passeio à vela",
  },
  aBordo: {
    src: aBordo,
    ano: 2021,
    alt: "Vista próxima de um bote baleeiro em navegação, com a tripulação a manobrar as velas e o mastro de madeira ao centro.",
    legenda: "Manobra a bordo",
  },
  boteAmarelo: {
    src: boteAmarelo,
    ano: 2021,
    alt: "Bote baleeiro de casco branco e borda amarela a navegar com as duas velas abertas e a tripulação de coletes encarnados.",
    legenda: "Bote de borda amarela, com as velas abertas",
  },
  boteRosa: {
    src: boteRosa,
    ano: 2021,
    alt: "Bote baleeiro de borda rosa e azul a navegar junto à costa, com a vela grande cheia e a encosta verde do Pico ao fundo.",
    legenda: "Junto à costa, com a encosta do Pico ao fundo",
  },
  sedeDoClube: {
    src: sedeDoClube,
    ano: 2021,
    alt: 'Sócios a mover um bote junto à sede do clube, um edifício branco com portões azuis e as letras "Clube Náutico de Santa Cruz" na fachada.',
    legenda: "A sede do clube, em dia de regata",
  },
  botesNoCais: {
    src: botesNoCais,
    ano: 2021,
    alt: "Um grupo de sócios a preparar dois botes baleeiros no cais, com os mastros e as velas pousados dentro do casco.",
    legenda: "A preparar os botes, antes de ir ao mar",
  },
  vistaRibeiras: {
    src: vistaRibeiras,
    ano: 2018,
    alt: "Santa Cruz das Ribeiras vista do ar: o cais em primeiro plano, a piscina natural à esquerda, as casas de telhado vermelho e a igreja encostadas à encosta verde.",
    legenda: "Santa Cruz das Ribeiras, vista do mar",
  },
  porto: {
    src: porto,
    ano: 2018,
    alt: "O porto das Ribeiras visto de cima: o molhe a entrar pelo mar turquesa, a rampa, a piscina natural e a vila logo atrás.",
    legenda: "O porto e o molhe das Ribeiras",
  },
  piscina: {
    src: piscina,
    ano: 2018,
    alt: "A piscina da vila, construída sobre a rocha de lava à beira-mar, com as casas e a igreja das Ribeiras atrás.",
    legenda: "A piscina, sobre a rocha",
  },
  costa: {
    src: costa,
    ano: 2018,
    alt: "A costa sul do Pico vista do ar, com a encosta verde a descer até ao mar azul-escuro e a vila das Ribeiras no canto inferior.",
    legenda: "A costa sul do Pico, a partir das Ribeiras",
  },
  aldeia: {
    src: aldeia,
    ano: 2018,
    alt: "As casas de Santa Cruz das Ribeiras vistas de cima, com os telhados vermelhos, os currais de vinha e o cais junto ao mar.",
    legenda: "A vila das Ribeiras",
  },
  molhe: {
    src: molhe,
    ano: 2018,
    alt: "O molhe das Ribeiras a entrar pelo mar, com embarcações encostadas ao cais e a rebentação nas rochas.",
    legenda: "O molhe, a abrigar o porto",
  },
  frota: {
    src: frota,
    ano: 2016,
    alt: "Vários botes baleeiros a navegar juntos à vista da costa, durante a Semana dos Baleeiros.",
    legenda: "A frota de botes, na Semana dos Baleeiros",
  },
  remo: {
    src: remo,
    ano: 2016,
    alt: "Tripulação a remar um bote baleeiro dentro do porto, com o quebra-mar e a montanha do Pico ao fundo.",
    legenda: "A remar, com a montanha ao fundo",
  },
  remoPico: {
    src: remoPico,
    ano: 2016,
    alt: "Um bote baleeiro a remos junto à costa de lava, com a montanha do Pico a erguer-se atrás.",
    legenda: "A remos, junto à costa",
  },
  frotaEmLinha: {
    src: frotaEmLinha,
    ano: 2026,
    alt: "Vários botes baleeiros alinhados à vela junto à costa de rocha escura, com as velas brancas abertas na partida da regata.",
  },
  partidaDaFrota: {
    src: partidaDaFrota,
    ano: 2026,
    alt: "A frota de botes baleeiros agrupada antes da partida, com as velas sobrepostas contra a encosta.",
  },
  remoEquipa: {
    src: remoEquipa,
    ano: 2026,
    alt: "Companha a remar um bote baleeiro de borda azul, os remos a sair da água em conjunto.",
  },
  remoEsforco: {
    src: remoEsforco,
    ano: 2026,
    alt: "Remadores de camisola azul a puxar os remos a bordo de um bote baleeiro, vistos de perto.",
  },
  boteCauda: {
    src: boteCauda,
    ano: 2026,
    alt: "Bote baleeiro com uma cauda de baleia pintada no casco, a navegar à vela com a tripulação de coletes a bordo.",
  },
  velaPintada: {
    src: velaPintada,
    ano: 2026,
    alt: "Pormenor de uma vela de bote baleeiro com uma ave pintada a encarnado, e o mastro de madeira ao lado.",
  },
  lanchaAcoreana: {
    src: lanchaAcoreana,
    ano: 2026,
    alt: 'A lancha baleeira "Açoreana", LP-73-B, com pessoas a bordo junto à costa de lava.',
  },
  mergulhoNoCais: {
    src: mergulhoNoCais,
    ano: 2026,
    alt: "Um rapaz a mergulhar do cais para a água, com a igreja e as casas das Ribeiras ao fundo.",
  },
  companhaFeminina: {
    src: companhaFeminina,
    ano: 2023,
    alt: "A companha feminina do clube a bordo de um bote de borda encarnada, com os remos preparados.",
  },
  botesNaRampa: {
    src: botesNaRampa,
    ano: 2023,
    alt: "Botes baleeiros a serem metidos à água na rampa do porto, com outros alinhados no cais.",
  },
  publicoNoMolhe: {
    src: publicoNoMolhe,
    ano: 2023,
    alt: "Lancha baleeira cheia de gente a assistir à regata, junto ao molhe onde se juntou mais público.",
  },
  escolaDeVela: {
    src: escolaDeVela,
    ano: 2019,
    alt: "Pequenos barcos à vela da escola náutica dentro do porto, com jovens ao leme.",
  },
  escolaDeVelaIgreja: {
    src: escolaDeVelaIgreja,
    ano: 2019,
    alt: "Dois barcos à vela de iniciação dentro do porto das Ribeiras, com a igreja e a vila atrás.",
  },
  remoFeminino: {
    src: remoFeminino,
    ano: 2019,
    alt: "Três remadoras a remar num bote baleeiro, vistas de perto, com os remos em pleno movimento.",
  },
  passeioDeBote: {
    src: passeioDeBote,
    ano: 2019,
    alt: "Passageiros de colete salva-vidas sentados num bote baleeiro durante um passeio, com a costa do Pico atrás.",
  },
  passeioDeLancha: {
    src: passeioDeLancha,
    ano: 2019,
    alt: "Lancha baleeira em navegação com passageiros a bordo e a esteira branca atrás.",
  },
  remoCompanhaFeminina: {
    src: remoCompanhaFeminina,
    ano: 2023,
    alt: "A companha feminina do clube a remar o bote LP-59-B, de faixa azul-escura e interior rosa, dentro do porto.",
  },
  remoCompanha: {
    src: remoCompanha,
    ano: 2023,
    alt: "Companha do clube a remar um bote de faixa azul-escura junto à costa de lava, com a lancha de apoio atrás.",
  },
  boteAVela2026: {
    src: boteAVela2026,
    ano: 2026,
    alt: "Bote do clube, de faixa azul-escura, a navegar à vela junto à costa com a tripulação a bordo.",
  },
  doisRemadores: {
    src: doisRemadores,
    ano: 2026,
    alt: "Dois tripulantes a bordo de um bote do clube, vistos de perto, com a faixa azul-escura e o interior rosa à vista.",
  },
  embarque: {
    src: embarque,
    ano: 2026,
    alt: "Tripulação a entrar num bote do clube junto à costa, com os remos já preparados.",
  },
} as const satisfies Record<string, Foto>;

export type NomeFoto = keyof typeof fotos;

/** Fotos que precisam de atribuição. Hoje nenhuma: são todas do clube. */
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
 *   { src: "/video/mar.mp4", poster: fotos.boteAVela }
 *
 * O vídeo só arranca se o visitante não tiver pedido menos animação no
 * sistema; caso contrário fica a fotografia de capa.
 */
export const videoCapa: { src: string; poster: Foto } | null = null;
