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

// Lote de 2026-12: o resto do arquivo fotográfico do clube.
import botesEncostados from "@/fotos/botes-encostados.jpg";
import aMeterNaAgua from "@/fotos/a-meter-na-agua.jpg";
import saidaDoPorto from "@/fotos/saida-do-porto.jpg";
import velasAoLargoCosta from "@/fotos/velas-ao-largo-costa.jpg";
import boteVelaCosta from "@/fotos/bote-vela-costa.jpg";
import boteBordaAmarelaVela from "@/fotos/bote-borda-amarela-vela.jpg";
import cruzDeCristoNaVela from "@/fotos/cruz-de-cristo-na-vela.jpg";
import doisBotesEmProva from "@/fotos/dois-botes-em-prova.jpg";
import velaDaAncoraAoLargo from "@/fotos/vela-da-ancora-ao-largo.jpg";
import duasVelasBrancas from "@/fotos/duas-velas-brancas.jpg";
import aVerDeBordo from "@/fotos/a-ver-de-bordo.jpg";
import velaJuntoAEncosta from "@/fotos/vela-junto-a-encosta.jpg";
import boteDeVelasAbertas from "@/fotos/bote-de-velas-abertas.jpg";
import lanchaAcoreanaAoLargo from "@/fotos/lancha-acoreana-ao-largo.jpg";
import boteDoClubeAVela from "@/fotos/bote-do-clube-a-vela.jpg";
import velaDaAve from "@/fotos/vela-da-ave.jpg";
import boteDaAncoraAVela from "@/fotos/bote-da-ancora-a-vela.jpg";
import boteJuntoARocha from "@/fotos/bote-junto-a-rocha.jpg";
import aArmarOMastro from "@/fotos/a-armar-o-mastro.jpg";
import companhaDeColete from "@/fotos/companha-de-colete.jpg";
import boteEmVelocidade from "@/fotos/bote-em-velocidade.jpg";
import fabricaDaBaleia from "@/fotos/fabrica-da-baleia.jpg";
import doisBotesMarAberto from "@/fotos/dois-botes-mar-aberto.jpg";
import boteCostaVerde from "@/fotos/bote-costa-verde.jpg";
import frotaJuntoAEncosta from "@/fotos/frota-junto-a-encosta.jpg";
import tripulacaoAoPano from "@/fotos/tripulacao-ao-pano.jpg";
import montanhaEFrota from "@/fotos/montanha-e-frota.jpg";
import boteVistoDeProa from "@/fotos/bote-visto-de-proa.jpg";
import aBordoEmProva from "@/fotos/a-bordo-em-prova.jpg";
import companhaSentada from "@/fotos/companha-sentada.jpg";
import frotaDeVelas from "@/fotos/frota-de-velas.jpg";
import manobraNoBote from "@/fotos/manobra-no-bote.jpg";
import picoEaFrota from "@/fotos/pico-ea-frota.jpg";
import boteComRemoAoAlto from "@/fotos/bote-com-remo-ao-alto.jpg";
import boteCostaDeLava from "@/fotos/bote-costa-de-lava.jpg";
import aVelejarDePerto from "@/fotos/a-velejar-de-perto.jpg";
import aRebocarOBote from "@/fotos/a-rebocar-o-bote.jpg";
import picoEVelas from "@/fotos/pico-e-velas.jpg";
import companhaAoRemo from "@/fotos/companha-ao-remo.jpg";
import portoCheioDeBotes from "@/fotos/porto-cheio-de-botes.jpg";
import aEntrarNoPorto from "@/fotos/a-entrar-no-porto.jpg";
import boteDeVelaEPano from "@/fotos/bote-de-vela-e-pano.jpg";
import boteContraARocha from "@/fotos/bote-contra-a-rocha.jpg";
import companhaAoLeme from "@/fotos/companha-ao-leme.jpg";
import aEntrarPeloMolhe from "@/fotos/a-entrar-pelo-molhe.jpg";
import velaDaAncoraPerto from "@/fotos/vela-da-ancora-perto.jpg";
import remadoresDeChapeu from "@/fotos/remadores-de-chapeu.jpg";
import boteCheioDeGente from "@/fotos/bote-cheio-de-gente.jpg";
import botesARemosNoPorto from "@/fotos/botes-a-remos-no-porto.jpg";
import portoVistoDeCima from "@/fotos/porto-visto-de-cima.jpg";
import piscinaDeCima from "@/fotos/piscina-de-cima.jpg";
import pontaDaVila from "@/fotos/ponta-da-vila.jpg";
import encostaEVinhas from "@/fotos/encosta-e-vinhas.jpg";
import montanhaDoPicoDoAr from "@/fotos/montanha-do-pico-do-ar.jpg";
import vilaEOPorto from "@/fotos/vila-e-o-porto.jpg";
import ruaDaVila from "@/fotos/rua-da-vila.jpg";
import telhadosDaVila from "@/fotos/telhados-da-vila.jpg";
import acoreanaAtracada from "@/fotos/acoreana-atracada.jpg";
import muralDoCais from "@/fotos/mural-do-cais.jpg";
import entradaDoPorto from "@/fotos/entrada-do-porto.jpg";
import vilaEIgreja from "@/fotos/vila-e-igreja.jpg";
import molheDeCima from "@/fotos/molhe-de-cima.jpg";
import guindasteDoCais from "@/fotos/guindaste-do-cais.jpg";
import botesNaRampaAlinhados from "@/fotos/botes-na-rampa-alinhados.jpg";
import lanchasNoPorto from "@/fotos/lanchas-no-porto.jpg";
import lanchasAtracadas from "@/fotos/lanchas-atracadas.jpg";
import botesEmTerra from "@/fotos/botes-em-terra.jpg";
import aLevarOBote from "@/fotos/a-levar-o-bote.jpg";
import companhaAoRemoNoPorto from "@/fotos/companha-ao-remo-no-porto.jpg";
import companhaFemininaNoPorto from "@/fotos/companha-feminina-no-porto.jpg";
import aArrumarOsRemos from "@/fotos/a-arrumar-os-remos.jpg";
import remosNaAgua from "@/fotos/remos-na-agua.jpg";
import publicoNaLancha from "@/fotos/publico-na-lancha.jpg";
import boteARemar from "@/fotos/bote-a-remar.jpg";
import remoEmProva from "@/fotos/remo-em-prova.jpg";
import companhaRosa from "@/fotos/companha-rosa.jpg";
import regataVistaDoCais from "@/fotos/regata-vista-do-cais.jpg";
import publicoNoMolheLancha from "@/fotos/publico-no-molhe-lancha.jpg";
import lanchasEMolhe from "@/fotos/lanchas-e-molhe.jpg";
import concertoNaMareCheia from "@/fotos/concerto-na-mare-cheia.jpg";
import aFritarNaFesta from "@/fotos/a-fritar-na-festa.jpg";
import escolaDeVelaAoLargo from "@/fotos/escola-de-vela-ao-largo.jpg";
import malassadas from "@/fotos/malassadas.jpg";
import boteASairDoCais from "@/fotos/bote-a-sair-do-cais.jpg";
import remoFemininoNoPorto from "@/fotos/remo-feminino-no-porto.jpg";
import remoNoPorto from "@/fotos/remo-no-porto.jpg";
import casasSobreARocha from "@/fotos/casas-sobre-a-rocha.jpg";
import variosBotesARemos from "@/fotos/varios-botes-a-remos.jpg";
import remosAoAlto from "@/fotos/remos-ao-alto.jpg";
import companhaVermelha from "@/fotos/companha-vermelha.jpg";
import remadoresDePerto from "@/fotos/remadores-de-perto.jpg";
import igrejaEOsBotes from "@/fotos/igreja-e-os-botes.jpg";
import velaAoEntardecer from "@/fotos/vela-ao-entardecer.jpg";
import doisBotesAoAnoitecer from "@/fotos/dois-botes-ao-anoitecer.jpg";
import acoreanaCompleta from "@/fotos/acoreana-completa.jpg";
import acoreanaEmNavegacao from "@/fotos/acoreana-em-navegacao.jpg";
import apopaDaAcoreana from "@/fotos/apopa-da-acoreana.jpg";
import boteDePasseio from "@/fotos/bote-de-passeio.jpg";
import aBordoDoPasseio from "@/fotos/a-bordo-do-passeio.jpg";
import moinhoDoPico from "@/fotos/moinho-do-pico.jpg";
import igrejaDaCosta from "@/fotos/igreja-da-costa.jpg";
import costaDoPico from "@/fotos/costa-do-pico.jpg";
import avesNoMar from "@/fotos/aves-no-mar.jpg";
import pontaDoPico from "@/fotos/ponta-do-pico.jpg";
import proaDoBoteEaMontanha from "@/fotos/proa-do-bote-ea-montanha.jpg";
import aSeguirALancha from "@/fotos/a-seguir-a-lancha.jpg";
import vilaVistaDoMar from "@/fotos/vila-vista-do-mar.jpg";
import lanchaARebocarBotes from "@/fotos/lancha-a-rebocar-botes.jpg";
import boteJuntoAoMolhe from "@/fotos/bote-junto-ao-molhe.jpg";
import boteASairVistoDeCima from "@/fotos/bote-a-sair-visto-de-cima.jpg";
import mergulhoDoCais from "@/fotos/mergulho-do-cais.jpg";
import boteDaCaudaDeBaleia from "@/fotos/bote-da-cauda-de-baleia.jpg";
import caudaDeBaleiaCosta from "@/fotos/cauda-de-baleia-costa.jpg";
import acoreanaComBoias from "@/fotos/acoreana-com-boias.jpg";
import lanchaVerde from "@/fotos/lancha-verde.jpg";
import remoDoClube from "@/fotos/remo-do-clube.jpg";
import grelhadosNaFesta from "@/fotos/grelhados-na-festa.jpg";
import naGrelha from "@/fotos/na-grelha.jpg";
import barDoClube from "@/fotos/bar-do-clube.jpg";
import botesARemosJuntos from "@/fotos/botes-a-remos-juntos.jpg";
import caisCheioDeBotes from "@/fotos/cais-cheio-de-botes.jpg";
import botesEmTerraNaProva from "@/fotos/botes-em-terra-na-prova.jpg";
import aMeterOsBotesNaAgua from "@/fotos/a-meter-os-botes-na-agua.jpg";
import botesASairDoPorto from "@/fotos/botes-a-sair-do-porto.jpg";
import boteSolitarioAVela from "@/fotos/bote-solitario-a-vela.jpg";
import velasFrenteAsCasas from "@/fotos/velas-frente-as-casas.jpg";
import tresVelas from "@/fotos/tres-velas.jpg";
import aOrganizacaoNoCais from "@/fotos/a-organizacao-no-cais.jpg";
import vilaDoMarComPublico from "@/fotos/vila-do-mar-com-publico.jpg";
import frotaEmProva from "@/fotos/frota-em-prova.jpg";
import velasAoLongeEncosta from "@/fotos/velas-ao-longe-encosta.jpg";
import doisBotesDeVelaCheia from "@/fotos/dois-botes-de-vela-cheia.jpg";
import velaComEmblema from "@/fotos/vela-com-emblema.jpg";
import botesEmLinhaDeProva from "@/fotos/botes-em-linha-de-prova.jpg";
import publicoNoParedao from "@/fotos/publico-no-paredao.jpg";
import aBordoDaLancha from "@/fotos/a-bordo-da-lancha.jpg";
import frotaEaLancha from "@/fotos/frota-ea-lancha.jpg";
import frotaDianteDaVila from "@/fotos/frota-diante-da-vila.jpg";
import velasAoLongeMarCalmo from "@/fotos/velas-ao-longe-mar-calmo.jpg";
import doisBotesEncosta from "@/fotos/dois-botes-encosta.jpg";
import boteDeBanhistas from "@/fotos/bote-de-banhistas.jpg";
import remadoresDeBranco from "@/fotos/remadores-de-branco.jpg";
import remadoresNaAgua from "@/fotos/remadores-na-agua.jpg";
import garajauNaBoia from "@/fotos/garajau-na-boia.jpg";
import vilaEaCostaDoMar from "@/fotos/vila-ea-costa-do-mar.jpg";
import lanchaVerdeFundeada from "@/fotos/lancha-verde-fundeada.jpg";
import canoagemDoAr from "@/fotos/canoagem-do-ar.jpg";
import canoagemNoCais from "@/fotos/canoagem-no-cais.jpg";
import marGrossoNoMolhe from "@/fotos/mar-grosso-no-molhe.jpg";
import ondasNaVila from "@/fotos/ondas-na-vila.jpg";
import pauDeSebo from "@/fotos/pau-de-sebo.jpg";
import corridaDeSacos from "@/fotos/corrida-de-sacos.jpg";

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
 * REMOS E PAGAIAS: os remos do bote baleeiro são compridos e de madeira ao
 * natural; as pagaias são curtas, pintadas, e usam-se nos treinos e nos
 * passeios. O `alt` de cada foto diz o que lá está.
 *
 * REGRA: fora da galeria, só entram fotografias dos botes do clube — casco
 * branco com faixa azul-escura e filete vermelho, interior rosa. Os botes de
 * outros clubes, que aparecem nas regatas, ficam só na página /galeria.
 *
 * A lancha baleeira Açoreana (LP-73-B) é do clube e pode aparecer em
 * qualquer página.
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
    alt: "Tripulação a bogar um bote baleeiro à pagaia dentro do porto, com o quebra-mar e a montanha do Pico ao fundo.",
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
    alt: "Companha a remar um bote baleeiro de borda verde, os remos de madeira a sair da água em conjunto.",
  },
  remoEsforco: {
    src: remoEsforco,
    ano: 2026,
    alt: "Remadores de camisola azul a puxar os remos de madeira a bordo do bote do clube, vistos de perto.",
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
    alt: "Companha feminina a bordo de um bote de borda encarnada, com as pagaias preparadas.",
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
    alt: "Três tripulantes a bogar um bote baleeiro à pagaia, vistas de perto.",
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
    alt: "A companha feminina do clube a bogar o bote LP-59-B à pagaia, de faixa azul-escura e interior rosa, dentro do porto.",
  },
  remoCompanha: {
    src: remoCompanha,
    ano: 2023,
    alt: "Companha feminina a remar um bote junto à costa de lava, com a lancha de apoio atrás.",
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
    alt: "Tripulações a entrar nos botes junto à costa, com os remos de madeira já preparados.",
  },
  botesEncostados: {
    src: botesEncostados,
    ano: 2021,
    alt: "Dois botes baleeiros encostados ao cais, com sócios a arrumar o aparelho dentro do casco.",
  },
  aMeterNaAgua: {
    src: aMeterNaAgua,
    ano: 2021,
    alt: "Sócios a empurrar um bote baleeiro para a água, junto ao paredão do porto.",
  },
  saidaDoPorto: {
    src: saidaDoPorto,
    ano: 2021,
    alt: "Bote baleeiro a sair do porto, visto de popa, com a companha sentada a bordo.",
  },
  velasAoLargoCosta: {
    src: velasAoLargoCosta,
    ano: 2021,
    alt: "Dois botes baleeiros à vela ao largo, com a costa escura do Pico ao fundo.",
  },
  boteVelaCosta: {
    src: boteVelaCosta,
    ano: 2021,
    alt: "Bote baleeiro à vela ao largo das Ribeiras, com a encosta verde atrás.",
  },
  boteBordaAmarelaVela: {
    src: boteBordaAmarelaVela,
    ano: 2021,
    alt: "Bote baleeiro de borda amarela a navegar com o pano cheio, visto de través.",
  },
  cruzDeCristoNaVela: {
    src: cruzDeCristoNaVela,
    ano: 2021,
    alt: "Bote com a cruz de Cristo encarnada pintada na vela, a navegar junto à costa de lava.",
  },
  doisBotesEmProva: {
    src: doisBotesEmProva,
    ano: 2021,
    alt: "Dois botes baleeiros bordo a bordo em prova, de velas cheias.",
  },
  velaDaAncoraAoLargo: {
    src: velaDaAncoraAoLargo,
    ano: 2021,
    alt: "Bote com uma âncora pintada na vela, sozinho em mar aberto.",
  },
  duasVelasBrancas: {
    src: duasVelasBrancas,
    ano: 2021,
    alt: "Dois botes à vela em mar aberto, as velas brancas recortadas no azul.",
  },
  aVerDeBordo: {
    src: aVerDeBordo,
    ano: 2021,
    alt: "Espectadores encostados à amurada de uma embarcação, a ver a regata ao longe.",
  },
  velaJuntoAEncosta: {
    src: velaJuntoAEncosta,
    ano: 2021,
    alt: "Bote baleeiro à vela rente à encosta verde, com a tripulação a bordo.",
  },
  boteDeVelasAbertas: {
    src: boteDeVelasAbertas,
    ano: 2021,
    alt: "Bote baleeiro com as duas velas abertas, a navegar junto à costa.",
  },
  lanchaAcoreanaAoLargo: {
    src: lanchaAcoreanaAoLargo,
    ano: 2021,
    alt: "A lancha baleeira Açoreana a navegar ao largo, com gente a bordo.",
  },
  boteDoClubeAVela: {
    src: boteDoClubeAVela,
    ano: 2021,
    alt: "Bote do clube, de faixa azul-escura e interior rosa, a navegar à vela junto à costa.",
  },
  velaDaAve: {
    src: velaDaAve,
    ano: 2021,
    alt: "Bote do clube com uma ave encarnada pintada na vela, a navegar com a encosta atrás.",
  },
  boteDaAncoraAVela: {
    src: boteDaAncoraAVela,
    ano: 2021,
    alt: "Bote do clube a navegar com a vela da âncora, visto de proa.",
  },
  boteJuntoARocha: {
    src: boteJuntoARocha,
    ano: 2021,
    alt: "Bote do clube junto à rocha, com a tripulação sentada ao longo da borda.",
  },
  aArmarOMastro: {
    src: aArmarOMastro,
    ano: 2021,
    alt: "Tripulantes de colete a armar o mastro a bordo de um bote do clube.",
  },
  companhaDeColete: {
    src: companhaDeColete,
    ano: 2016,
    alt: "Companha de coletes azuis a bordo de um bote, durante a Semana dos Baleeiros.",
  },
  boteEmVelocidade: {
    src: boteEmVelocidade,
    ano: 2016,
    alt: "Bote do clube a navegar com a companha a bordo e a proa a levantar espuma.",
  },
  fabricaDaBaleia: {
    src: fabricaDaBaleia,
    ano: 2016,
    alt: "As casas brancas e a rampa da antiga fábrica da baleia, à beira-mar.",
  },
  doisBotesMarAberto: {
    src: doisBotesMarAberto,
    ano: 2016,
    alt: "Dois botes baleeiros à vela em mar aberto, de bordos opostos.",
  },
  boteCostaVerde: {
    src: boteCostaVerde,
    ano: 2016,
    alt: "Bote baleeiro a navegar rente à costa, com os currais de vinha na encosta.",
  },
  frotaJuntoAEncosta: {
    src: frotaJuntoAEncosta,
    ano: 2016,
    alt: "A frota de botes à vela alinhada junto à encosta, durante a Semana dos Baleeiros.",
  },
  tripulacaoAoPano: {
    src: tripulacaoAoPano,
    ano: 2016,
    alt: "Tripulação de camisola azul a trabalhar no pano, a bordo de um bote do clube.",
  },
  montanhaEFrota: {
    src: montanhaEFrota,
    ano: 2016,
    alt: "A montanha do Pico atrás da frota de botes à vela, vista do mar.",
  },
  boteVistoDeProa: {
    src: boteVistoDeProa,
    ano: 2016,
    alt: "Bote do clube visto de proa, em navegação, com a companha a bordo.",
  },
  aBordoEmProva: {
    src: aBordoEmProva,
    ano: 2016,
    alt: "A bordo de um bote do clube durante a prova, com a companha a postos.",
  },
  companhaSentada: {
    src: companhaSentada,
    ano: 2016,
    alt: "Companha sentada ao longo da borda de um bote do clube, em navegação.",
  },
  frotaDeVelas: {
    src: frotaDeVelas,
    ano: 2016,
    alt: "Várias velas de botes baleeiros juntas, com a encosta do Pico atrás.",
  },
  manobraNoBote: {
    src: manobraNoBote,
    ano: 2016,
    alt: "Tripulante de pé a manobrar o aparelho, a bordo de um bote do clube.",
  },
  picoEaFrota: {
    src: picoEaFrota,
    ano: 2016,
    alt: "A montanha do Pico com a frota de botes espalhada pelo mar.",
  },
  boteComRemoAoAlto: {
    src: boteComRemoAoAlto,
    ano: 2016,
    alt: "Tripulante com um remo de madeira ao alto, a bordo de um bote do clube.",
  },
  boteCostaDeLava: {
    src: boteCostaDeLava,
    ano: 2016,
    alt: "Bote do clube a navegar junto à costa de lava, com a companha a bordo.",
  },
  aVelejarDePerto: {
    src: aVelejarDePerto,
    ano: 2016,
    alt: "Vista próxima da popa de um bote do clube em navegação.",
  },
  aRebocarOBote: {
    src: aRebocarOBote,
    ano: 2016,
    alt: "Bote do clube a ser rebocado para o porto, com a companha a bordo.",
  },
  picoEVelas: {
    src: picoEVelas,
    ano: 2016,
    alt: "O cone da montanha do Pico acima das velas dos botes.",
  },
  companhaAoRemo: {
    src: companhaAoRemo,
    ano: 2016,
    alt: "Companha a pegar nos remos de madeira a bordo de um bote do clube.",
  },
  portoCheioDeBotes: {
    src: portoCheioDeBotes,
    ano: 2016,
    alt: "O porto cheio de botes e de lanchas, em dia de Semana dos Baleeiros.",
  },
  aEntrarNoPorto: {
    src: aEntrarNoPorto,
    ano: 2016,
    alt: "Bote do clube a entrar no porto, com a vila atrás.",
  },
  boteDeVelaEPano: {
    src: boteDeVelaEPano,
    ano: 2016,
    alt: "Bote do clube à vela, visto de proa, com o pano cheio.",
  },
  boteContraARocha: {
    src: boteContraARocha,
    ano: 2016,
    alt: "Bote à vela recortado contra um ilhéu de rocha escura.",
  },
  companhaAoLeme: {
    src: companhaAoLeme,
    ano: 2016,
    alt: "Companha de coletes azuis a bordo, com o patrão ao leme.",
  },
  aEntrarPeloMolhe: {
    src: aEntrarPeloMolhe,
    ano: 2016,
    alt: "Bote a entrar pelo molhe do porto, rebocado por uma lancha.",
  },
  velaDaAncoraPerto: {
    src: velaDaAncoraPerto,
    ano: 2016,
    alt: "A vela da âncora cheia de vento, vista de perto, junto à costa.",
  },
  remadoresDeChapeu: {
    src: remadoresDeChapeu,
    ano: 2016,
    alt: "Dois tripulantes a remar um bote, com remos de madeira compridos.",
  },
  boteCheioDeGente: {
    src: boteCheioDeGente,
    ano: 2016,
    alt: "Bote do clube cheio de gente, a sair para o mar.",
  },
  botesARemosNoPorto: {
    src: botesARemosNoPorto,
    ano: 2016,
    alt: "Botes a remos dentro do porto, com a vila atrás.",
  },
  portoVistoDeCima: {
    src: portoVistoDeCima,
    ano: 2018,
    alt: "O porto das Ribeiras visto a direito de cima, com o molhe e a piscina.",
  },
  piscinaDeCima: {
    src: piscinaDeCima,
    ano: 2018,
    alt: "A piscina da vila vista do ar, encaixada na rocha negra.",
  },
  pontaDaVila: {
    src: pontaDaVila,
    ano: 2018,
    alt: "A ponta da vila vista do ar, com a piscina, o cais e as casas.",
  },
  encostaEVinhas: {
    src: encostaEVinhas,
    ano: 2018,
    alt: "A encosta das Ribeiras vista do ar, com as vinhas e as casas dispersas.",
  },
  montanhaDoPicoDoAr: {
    src: montanhaDoPicoDoAr,
    ano: 2018,
    alt: "A montanha do Pico vista do ar, acima das pastagens.",
  },
  vilaEOPorto: {
    src: vilaEOPorto,
    alt: "A vila e o porto das Ribeiras vistos do alto da encosta.",
  },
  ruaDaVila: {
    src: ruaDaVila,
    alt: "A rua principal da vila, com as casas brancas e os telhados vermelhos.",
  },
  telhadosDaVila: {
    src: telhadosDaVila,
    alt: "Os telhados vermelhos das Ribeiras vistos de cima, com a igreja ao meio.",
  },
  acoreanaAtracada: {
    src: acoreanaAtracada,
    alt: "A lancha baleeira Açoreana, LP-73-B, atracada no cais.",
  },
  muralDoCais: {
    src: muralDoCais,
    alt: "Um casal a ver o mural pintado no paredão do cais.",
  },
  entradaDoPorto: {
    src: entradaDoPorto,
    alt: "A entrada do porto das Ribeiras, com o molhe e a água clara.",
  },
  vilaEIgreja: {
    src: vilaEIgreja,
    alt: "A vila das Ribeiras, com a igreja e o cais, vista do alto.",
  },
  molheDeCima: {
    src: molheDeCima,
    alt: "O molhe das Ribeiras a entrar pelo mar, visto do alto.",
  },
  guindasteDoCais: {
    src: guindasteDoCais,
    alt: "O guindaste antigo do cais, com gente a apanhar sol no paredão.",
  },
  botesNaRampaAlinhados: {
    src: botesNaRampaAlinhados,
    ano: 2023,
    alt: "Botes baleeiros alinhados na rampa do porto, antes da prova.",
  },
  lanchasNoPorto: {
    src: lanchasNoPorto,
    ano: 2023,
    alt: "Lanchas baleeiras fundeadas no porto, com a costa ao fundo.",
  },
  lanchasAtracadas: {
    src: lanchasAtracadas,
    ano: 2023,
    alt: "As lanchas Senhora de Fátima e José Alexandre atracadas lado a lado.",
  },
  botesEmTerra: {
    src: botesEmTerra,
    ano: 2023,
    alt: "Botes em terra no cais, com os remos e as velas ao lado.",
  },
  aLevarOBote: {
    src: aLevarOBote,
    ano: 2023,
    alt: "Companhas a levar um bote para a água, na rampa do porto.",
  },
  companhaAoRemoNoPorto: {
    src: companhaAoRemoNoPorto,
    ano: 2023,
    alt: "Companha a remar um bote do clube dentro do porto.",
  },
  companhaFemininaNoPorto: {
    src: companhaFemininaNoPorto,
    ano: 2023,
    alt: "Companha feminina a bordo do bote do clube, dentro do porto.",
  },
  aArrumarOsRemos: {
    src: aArrumarOsRemos,
    ano: 2023,
    alt: "Duas remadoras a arrumar os remos de madeira dentro do bote.",
  },
  remosNaAgua: {
    src: remosNaAgua,
    ano: 2023,
    alt: "Companha feminina do clube a remar, com os remos de madeira na água.",
  },
  publicoNaLancha: {
    src: publicoNaLancha,
    ano: 2023,
    alt: "Público a assistir à regata de bordo de uma lancha baleeira.",
  },
  boteARemar: {
    src: boteARemar,
    ano: 2023,
    alt: "Bote do clube a remar junto à costa de lava, com a lancha de apoio atrás.",
  },
  remoEmProva: {
    src: remoEmProva,
    ano: 2023,
    alt: "Companha do clube a remar em prova, os remos de madeira a bater na água.",
  },
  companhaRosa: {
    src: companhaRosa,
    ano: 2023,
    alt: "Companha de camisola rosa a remar um bote, junto à costa.",
  },
  regataVistaDoCais: {
    src: regataVistaDoCais,
    ano: 2023,
    alt: "A regata vista do cais, com os botes ao longe e público a assistir.",
  },
  publicoNoMolheLancha: {
    src: publicoNoMolheLancha,
    ano: 2023,
    alt: "O molhe cheio de público e a lancha LP-70-B carregada de gente.",
  },
  lanchasEMolhe: {
    src: lanchasEMolhe,
    ano: 2023,
    alt: "Lanchas fundeadas junto ao molhe, com público no paredão.",
  },
  concertoNaMareCheia: {
    src: concertoNaMareCheia,
    ano: 2019,
    alt: "Concerto ao ar livre durante a Maré Cheia, com a banda em palco.",
  },
  aFritarNaFesta: {
    src: aFritarNaFesta,
    ano: 2019,
    alt: "Sócio a fritar massa na cozinha da sede, durante a festa.",
  },
  escolaDeVelaAoLargo: {
    src: escolaDeVelaAoLargo,
    ano: 2019,
    alt: "Pequenos barcos à vela da escola, ao largo, com a costa atrás.",
  },
  malassadas: {
    src: malassadas,
    ano: 2019,
    alt: "Travessa de malassadas acabadas de fritar, na festa do clube.",
  },
  boteASairDoCais: {
    src: boteASairDoCais,
    ano: 2019,
    alt: "Bote a sair do cais com a companha a bordo, em dia de festa.",
  },
  remoFemininoNoPorto: {
    src: remoFemininoNoPorto,
    ano: 2019,
    alt: "Companha feminina a remar um bote do clube dentro do porto.",
  },
  remoNoPorto: {
    src: remoNoPorto,
    ano: 2019,
    alt: "Companha a remar um bote do clube, com os remos de madeira na água.",
  },
  casasSobreARocha: {
    src: casasSobreARocha,
    ano: 2019,
    alt: "Casas brancas das Ribeiras assentes sobre a rocha, à beira-mar.",
  },
  variosBotesARemos: {
    src: variosBotesARemos,
    ano: 2019,
    alt: "Vários botes a remos juntos no porto, com gente a bordo.",
  },
  remosAoAlto: {
    src: remosAoAlto,
    ano: 2019,
    alt: "Companha com os remos ao alto, a bordo de um bote do clube.",
  },
  companhaVermelha: {
    src: companhaVermelha,
    ano: 2019,
    alt: "Companha de camisola encarnada a remar um bote junto ao paredão.",
  },
  remadoresDePerto: {
    src: remadoresDePerto,
    ano: 2019,
    alt: "Remadores a puxar os remos de madeira, vistos de perto.",
  },
  igrejaEOsBotes: {
    src: igrejaEOsBotes,
    ano: 2019,
    alt: "A igreja das Ribeiras e os botes alinhados no cais, com gente em volta.",
  },
  velaAoEntardecer: {
    src: velaAoEntardecer,
    ano: 2019,
    alt: "Bote à vela ao entardecer, com a lancha de apoio ao lado.",
  },
  doisBotesAoAnoitecer: {
    src: doisBotesAoAnoitecer,
    ano: 2019,
    alt: "Dois botes à vela ao fim da tarde, com o mar calmo.",
  },
  acoreanaCompleta: {
    src: acoreanaCompleta,
    ano: 2019,
    alt: "A lancha baleeira Açoreana, LP-73-B, vista de través.",
  },
  acoreanaEmNavegacao: {
    src: acoreanaEmNavegacao,
    ano: 2019,
    alt: "A Açoreana em navegação, a deixar esteira branca.",
  },
  apopaDaAcoreana: {
    src: apopaDaAcoreana,
    ano: 2019,
    alt: "A popa da Açoreana, com o nome das Lajes do Pico e passageiros a bordo.",
  },
  boteDePasseio: {
    src: boteDePasseio,
    ano: 2019,
    alt: "Bote do clube com passageiros de colete, num passeio pela costa.",
  },
  aBordoDoPasseio: {
    src: aBordoDoPasseio,
    ano: 2019,
    alt: "Passageiros de colete a bordo de um bote do clube, durante um passeio.",
  },
  moinhoDoPico: {
    src: moinhoDoPico,
    ano: 2019,
    alt: "Um moinho de vento encarnado na encosta, visto do mar.",
  },
  igrejaDaCosta: {
    src: igrejaDaCosta,
    ano: 2019,
    alt: "Uma igreja branca na costa do Pico, vista do mar.",
  },
  costaDoPico: {
    src: costaDoPico,
    ano: 2019,
    alt: "A costa sul do Pico vista do mar, verde até à beira da água.",
  },
  avesNoMar: {
    src: avesNoMar,
    ano: 2019,
    alt: "Um bando de aves marinhas a pescar à superfície, ao largo da costa do Pico.",
  },
  pontaDoPico: {
    src: pontaDoPico,
    ano: 2019,
    alt: "A montanha do Pico a aparecer acima da costa, vista do mar.",
  },
  proaDoBoteEaMontanha: {
    src: proaDoBoteEaMontanha,
    ano: 2019,
    alt: "A proa rosa de um bote do clube, com a montanha do Pico ao fundo.",
  },
  aSeguirALancha: {
    src: aSeguirALancha,
    ano: 2019,
    alt: "A lancha de apoio a abrir caminho, vista da proa de um bote.",
  },
  vilaVistaDoMar: {
    src: vilaVistaDoMar,
    ano: 2019,
    alt: "Santa Cruz das Ribeiras vista do mar, com a igreja e o cais.",
  },
  lanchaARebocarBotes: {
    src: lanchaARebocarBotes,
    ano: 2019,
    alt: "A lancha a rebocar dois botes para fora do porto.",
  },
  boteJuntoAoMolhe: {
    src: boteJuntoAoMolhe,
    ano: 2019,
    alt: "Bote do clube junto ao molhe, com a companha a bordo.",
  },
  boteASairVistoDeCima: {
    src: boteASairVistoDeCima,
    ano: 2019,
    alt: "Bote a sair do porto, visto de cima, com a companha de colete.",
  },
  mergulhoDoCais: {
    src: mergulhoDoCais,
    ano: 2026,
    alt: "Um jovem a mergulhar do cais para a água, junto à piscina.",
  },
  boteDaCaudaDeBaleia: {
    src: boteDaCaudaDeBaleia,
    ano: 2026,
    alt: "Bote com uma cauda de baleia pintada no casco, a navegar à vela.",
  },
  caudaDeBaleiaCosta: {
    src: caudaDeBaleiaCosta,
    ano: 2026,
    alt: "O bote da cauda de baleia a navegar junto à costa de lava.",
  },
  acoreanaComBoias: {
    src: acoreanaComBoias,
    ano: 2026,
    alt: "A lancha Açoreana com as boias de percurso a bordo, a sair para a prova.",
  },
  lanchaVerde: {
    src: lanchaVerde,
    ano: 2026,
    alt: "Lancha baleeira de casco verde e encarnado, junto à costa.",
  },
  remoDoClube: {
    src: remoDoClube,
    ano: 2026,
    alt: "Companha do clube a remar o bote, com os remos de madeira abertos.",
  },
  grelhadosNaFesta: {
    src: grelhadosNaFesta,
    ano: 2026,
    alt: "Sócios a grelhar carne na festa do clube, no cais.",
  },
  naGrelha: {
    src: naGrelha,
    ano: 2026,
    alt: "Sócio a pôr carne na grelha, durante a festa do clube.",
  },
  barDoClube: {
    src: barDoClube,
    ano: 2026,
    alt: "O bar do clube em dia de prova, com sócios a servir.",
  },
  botesARemosJuntos: {
    src: botesARemosJuntos,
    ano: 2026,
    alt: "Dois botes a remos lado a lado, junto à costa.",
  },
  caisCheioDeBotes: {
    src: caisCheioDeBotes,
    ano: 2026,
    alt: "O cais cheio de botes e de gente, com a igreja ao fundo.",
  },
  botesEmTerraNaProva: {
    src: botesEmTerraNaProva,
    ano: 2026,
    alt: "Botes alinhados em terra antes da prova, com as companhas em volta.",
  },
  aMeterOsBotesNaAgua: {
    src: aMeterOsBotesNaAgua,
    ano: 2026,
    alt: "Companhas a meter os botes à água na rampa do porto.",
  },
  botesASairDoPorto: {
    src: botesASairDoPorto,
    ano: 2026,
    alt: "Botes a sair do porto a remos, um atrás do outro.",
  },
  boteSolitarioAVela: {
    src: boteSolitarioAVela,
    ano: 2026,
    alt: "Bote baleeiro sozinho à vela, em mar calmo.",
  },
  velasFrenteAsCasas: {
    src: velasFrenteAsCasas,
    ano: 2026,
    alt: "Botes à vela em frente às casas das Ribeiras.",
  },
  tresVelas: {
    src: tresVelas,
    ano: 2026,
    alt: "Três botes à vela juntos, em frente à vila.",
  },
  aOrganizacaoNoCais: {
    src: aOrganizacaoNoCais,
    ano: 2026,
    alt: "A organização da prova debaixo da tenda, no cais.",
  },
  vilaDoMarComPublico: {
    src: vilaDoMarComPublico,
    ano: 2026,
    alt: "A vila vista do mar, com público no paredão a assistir.",
  },
  frotaEmProva: {
    src: frotaEmProva,
    ano: 2026,
    alt: "A frota de botes à vela em prova, junto à encosta.",
  },
  velasAoLongeEncosta: {
    src: velasAoLongeEncosta,
    ano: 2026,
    alt: "Botes à vela ao longe, recortados contra a encosta escura.",
  },
  doisBotesDeVelaCheia: {
    src: doisBotesDeVelaCheia,
    ano: 2026,
    alt: "Dois botes de velas cheias, lado a lado, junto à costa.",
  },
  velaComEmblema: {
    src: velaComEmblema,
    ano: 2026,
    alt: "Bote baleeiro à vela com um emblema pintado no pano, junto à encosta.",
  },
  botesEmLinhaDeProva: {
    src: botesEmLinhaDeProva,
    ano: 2026,
    alt: "Botes em linha de prova, com as velas sobrepostas.",
  },
  publicoNoParedao: {
    src: publicoNoParedao,
    ano: 2026,
    alt: "Público sentado no paredão a ver a regata.",
  },
  aBordoDaLancha: {
    src: aBordoDaLancha,
    ano: 2026,
    alt: "A bordo da lancha de apoio, com a bandeira portuguesa à popa.",
  },
  frotaEaLancha: {
    src: frotaEaLancha,
    ano: 2026,
    alt: "A frota de botes à vela com a lancha de apoio pelo meio.",
  },
  frotaDianteDaVila: {
    src: frotaDianteDaVila,
    ano: 2026,
    alt: "A frota de botes à vela em frente à vila.",
  },
  velasAoLongeMarCalmo: {
    src: velasAoLongeMarCalmo,
    ano: 2026,
    alt: "As velas dos botes ao longe, em mar liso.",
  },
  doisBotesEncosta: {
    src: doisBotesEncosta,
    ano: 2026,
    alt: "Dois botes à vela junto à encosta de rocha escura.",
  },
  boteDeBanhistas: {
    src: boteDeBanhistas,
    ano: 2026,
    alt: "Bote cheio de banhistas, parado junto à costa.",
  },
  remadoresDeBranco: {
    src: remadoresDeBranco,
    ano: 2026,
    alt: "Companha de camisola branca a remar um bote, junto à lancha.",
  },
  remadoresNaAgua: {
    src: remadoresNaAgua,
    ano: 2026,
    alt: "Remadores vistos de perto, com os remos de madeira a entrar na água.",
  },
  garajauNaBoia: {
    src: garajauNaBoia,
    ano: 2026,
    alt: "Um garajau pousado na boia amarela que marca o percurso.",
  },
  vilaEaCostaDoMar: {
    src: vilaEaCostaDoMar,
    ano: 2026,
    alt: "A vila das Ribeiras e a costa de lava, vistas do mar.",
  },
  lanchaVerdeFundeada: {
    src: lanchaVerdeFundeada,
    ano: 2026,
    alt: "Lancha baleeira verde fundeada, com dois tripulantes a bordo.",
  },
  canoagemDoAr: {
    src: canoagemDoAr,
    ano: 2019,
    alt: "Canoas a treinar à saída do porto, vistas do ar.",
  },
  canoagemNoCais: {
    src: canoagemNoCais,
    ano: 2019,
    alt: "Canoas junto ao cais das Ribeiras, vistas do ar.",
  },
  marGrossoNoMolhe: {
    src: marGrossoNoMolhe,
    ano: 2021,
    alt: "Mar grosso a varrer o molhe das Ribeiras, em dia de temporal.",
  },
  ondasNaVila: {
    src: ondasNaVila,
    ano: 2021,
    alt: "Ondas a rebentar sobre o paredão, junto às casas da vila.",
  },
  pauDeSebo: {
    src: pauDeSebo,
    alt: "O pau de sebo armado sobre a água do porto, na festa da Senhora da Boa Viagem.",
  },
  corridaDeSacos: {
    src: corridaDeSacos,
    alt: "Crianças numa corrida de sacos em frente à igreja, na festa da freguesia.",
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
