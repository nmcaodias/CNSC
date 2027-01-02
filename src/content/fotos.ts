import type { StaticImageData } from "next/image";

import capaRegata from "@/fotos/capa-regata.jpg";
import boteAVela from "@/fotos/bote-a-vela.jpg";
import velaAncora from "@/fotos/vela-ancora.jpg";
import regata from "@/fotos/regata.jpg";
import tripulacao from "@/fotos/tripulacao.jpg";
import aBordo from "@/fotos/a-bordo.jpg";
import boteAmarelo from "@/fotos/bote-amarelo.jpg";
import boteRosa from "@/fotos/bote-rosa.jpg";
import casaDosBotes from "@/fotos/sede-do-clube.jpg";
import botesNoCais from "@/fotos/botes-no-cais.jpg";
import vistaRibeiras from "@/fotos/ribeiras-vistas-do-ar.jpg";
import porto from "@/fotos/porto.jpg";
import piscina from "@/fotos/piscina.jpg";
import costa from "@/fotos/costa.jpg";
import aldeia from "@/fotos/aldeia.jpg";
import molhe from "@/fotos/molhe.jpg";
import frota from "@/fotos/frota.jpg";
import remo from "@/fotos/remo.jpg";
import remoPico from "@/fotos/remo-pico.jpg";
import partidaDaFrota from "@/fotos/partida-da-frota.jpg";
import remoEquipa from "@/fotos/remo-equipa.jpg";
import remoEsforco from "@/fotos/remo-esforco.jpg";
import boteCauda from "@/fotos/bote-cauda-de-baleia.jpg";
import velaPintada from "@/fotos/vela-pintada.jpg";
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

// Os quatro botes, um a um: fotografias de terceiros enviadas pela Direção.
// Mantêm a marca do autor e levam crédito.
import saoJoaoAVela from "@/fotos/sao-joao-a-vela.jpg";
import saoMiguelAVela from "@/fotos/sao-miguel-a-vela.jpg";
import mariaDaBoaViagemAVela from "@/fotos/maria-da-boa-viagem-a-vela.jpg";
import mariaDaBoaViagemCaisAgosto from "@/fotos/maria-da-boa-viagem-cais-agosto.jpg";
import boavistaAVela from "@/fotos/boavista-a-vela.jpg";
import saoJoaquimAVela from "@/fotos/sao-joaquim-a-vela.jpg";
import botesAVelaEmRegata from "@/fotos/botes-a-vela-em-regata.jpg";

// Da pasta "05 Atividades e Fotografias / 2026" do Drive do clube, escolhidas
// a 15 de dezembro de 2026: festa, trilho, procissão, Open Day e cozinha do
// festival. Sem crianças em primeiro plano.
import trilho2026PelaEstrada from "@/fotos/trilho-2026-pela-estrada.jpg";
import trilho2026JuntoAoMuro from "@/fotos/trilho-2026-junto-ao-muro.jpg";
import trilho2026NaPonte from "@/fotos/trilho-2026-na-ponte.jpg";
import trilho2026NoLargo from "@/fotos/trilho-2026-no-largo.jpg";
import trilho2026VistaDaCosta from "@/fotos/trilho-2026-vista-da-costa.jpg";
import trilho2026SobAArvore from "@/fotos/trilho-2026-sob-a-arvore.jpg";
import trilho2026NaRua from "@/fotos/trilho-2026-na-rua.jpg";
import trilho2026GrupoAChegar from "@/fotos/trilho-2026-grupo-a-chegar.jpg";
import trilho2026NoMato from "@/fotos/trilho-2026-no-mato.jpg";
import trilho2026FilaNaLava from "@/fotos/trilho-2026-fila-na-lava.jpg";
import curraisJuntoAoMar from "@/fotos/currais-junto-ao-mar.jpg";
import festa2026Musicos from "@/fotos/festa-2026-musicos.jpg";
import procissao2026BoteNoPorto from "@/fotos/procissao-2026-bote-no-porto.jpg";
import procissao2026ImagemABordo from "@/fotos/procissao-2026-imagem-a-bordo.jpg";
import festa2026LeituraJuntoAImagem from "@/fotos/festa-2026-leitura-junto-a-imagem.jpg";
import festa2026MissaNoLargo from "@/fotos/festa-2026-missa-no-largo.jpg";
import acoreana2026Embandeirada from "@/fotos/acoreana-2026-embandeirada.jpg";
import festa2026ArranjosDeFlores from "@/fotos/festa-2026-arranjos-de-flores.jpg";
import festa2026JantarNaTenda from "@/fotos/festa-2026-jantar-na-tenda.jpg";
import festa2026Balcao from "@/fotos/festa-2026-balcao.jpg";
import festa2026IgrejaEBotes from "@/fotos/festa-2026-igreja-e-botes.jpg";
import festa2026PalcoEIgreja from "@/fotos/festa-2026-palco-e-igreja.jpg";
import cafre2026AVelaNaBaia from "@/fotos/cafre-2026-a-vela-na-baia.jpg";
import cafre2026AVelaAoLargo from "@/fotos/cafre-2026-a-vela-ao-largo.jpg";
import premios2026EquipaComTaca from "@/fotos/premios-2026-equipa-com-taca.jpg";
import premios2026CamisolaDoClube from "@/fotos/premios-2026-camisola-do-clube.jpg";
import festival2026AArranjarLulas from "@/fotos/festival-2026-a-arranjar-lulas.jpg";
import festival2026Chourico from "@/fotos/festival-2026-chourico.jpg";
import festival2026Lulas from "@/fotos/festival-2026-lulas.jpg";
import festival2026Espetadas from "@/fotos/festival-2026-espetadas.jpg";
import openDay2026Domino from "@/fotos/open-day-2026-domino.jpg";
import openDay2026NaProa from "@/fotos/open-day-2026-na-proa.jpg";
import openDay2026AoRemo from "@/fotos/open-day-2026-ao-remo.jpg";
import openDay2026Remadoras from "@/fotos/open-day-2026-remadoras.jpg";
import openDay2026SaoMiguel from "@/fotos/open-day-2026-sao-miguel.jpg";
import cafreEsperancaNaFesta from "@/fotos/cafre-esperanca-a-embarcar.jpg";
import festaDoClubeANoite from "@/fotos/festa-do-clube-a-noite.jpg";

// A lancha Açoreana, enviada pela Direção.
import acoreanaComGenteABordo from "@/fotos/acoreana-com-gente-a-bordo.jpg";
import baleeiroNationalGeographic from "@/fotos/baleeiro-national-geographic.jpg";

// A Casa dos Botes em dia de dominó, enviada pela Direção. Recortada para
// não mostrar as crianças que estavam em primeiro plano.
import dominoAPortaDaCasaDosBotes from "@/fotos/domino-a-porta-da-casa-dos-botes.jpg";

// Do Drive do clube (pastas de 2026: regatas, obras do Boavista e galeria
// do site), passadas a 15 de dezembro de 2026.
import boteEACosta2026 from "@/fotos/regata-2026-bote-e-a-costa.jpg";
import boteDePerto2026 from "@/fotos/regata-2026-bote-de-perto.jpg";
import frotaAtras2026 from "@/fotos/regata-2026-frota-atras.jpg";
import boteAdornado2026 from "@/fotos/regata-2026-bote-adornado.jpg";
import quatroVelas2026 from "@/fotos/regata-2026-quatro-velas.jpg";
import doisBotes2026 from "@/fotos/regata-2026-dois-botes.jpg";
import aBolina2026 from "@/fotos/regata-2026-a-bolina.jpg";
import companhaABorda2026 from "@/fotos/regata-2026-companha-a-borda.jpg";
import obrasCavernasNovas from "@/fotos/obras-boavista-cavernas-novas.jpg";
import obrasCascoNu from "@/fotos/obras-boavista-casco-nu.jpg";
import obrasCostado from "@/fotos/obras-boavista-costado.jpg";
import obrasALuzDoFoco from "@/fotos/obras-boavista-a-luz-do-foco.jpg";
import obrasPorDentro from "@/fotos/obras-boavista-por-dentro.jpg";
import obrasSociosABordo from "@/fotos/obras-boavista-socios-a-bordo.jpg";
import obrasDeProa from "@/fotos/obras-boavista-de-proa.jpg";
import obrasInteriorRosa from "@/fotos/obras-boavista-interior-rosa.jpg";
import obrasPintado from "@/fotos/obras-boavista-pintado.jpg";
import obrasProaPintada from "@/fotos/obras-boavista-proa-pintada.jpg";
import velaJuntoAoCais2026 from "@/fotos/festival-vela-junto-ao-cais.jpg";
import velaNaBaia2026 from "@/fotos/festival-vela-na-baia.jpg";
import boavistaFemininoDeFrente from "@/fotos/boavista-feminino-de-frente.jpg";
import trilhoGrupo2026 from "@/fotos/trilho-grupo-a-porta-do-clube.jpg";
import trilhoNaLava2026 from "@/fotos/trilho-na-lava.jpg";

// Pesca desportiva: fotografias de prova, enviadas pela Direção.
import pescaEmProvaCanal from "@/fotos/pesca-em-prova-canal.jpg";
import pescaEmProvaRocha from "@/fotos/pesca-em-prova-rocha.jpg";

// Da pasta "Galeria / 2026" do Drive do clube, postas pela Direção a 16 de
// dezembro de 2026: a época de 2026 do Boavista e fotografias de arquivo.
// Ficaram de fora as repetidas, as muito pequenas e as que mostram crianças.
// Só têm ano as que o trazem escrito na imagem ou no nome do ficheiro.
import boavista2026SeisRemadoras from "@/fotos/boavista-2026-seis-remadoras.jpg";
import boavista2026PasNaAgua from "@/fotos/boavista-2026-pas-na-agua.jpg";
import boavista2026EAsLanchas from "@/fotos/boavista-2026-e-as-lanchas.jpg";
import boavista2026Pagaias from "@/fotos/boavista-2026-pagaias.jpg";
import boavista2026EmProva from "@/fotos/boavista-2026-em-prova.jpg";
import boavista2026TresTripulantes from "@/fotos/boavista-2026-tres-tripulantes.jpg";
import boavista2026AoLargo from "@/fotos/boavista-2026-ao-largo.jpg";
import boavista2026APar from "@/fotos/boavista-2026-a-par.jpg";
import boavista2026ESaoPedro from "@/fotos/boavista-2026-e-sao-pedro.jpg";
import boavista2026CeuAberto from "@/fotos/boavista-2026-ceu-aberto.jpg";
import boavista2026Horizonte from "@/fotos/boavista-2026-horizonte.jpg";
import boavista2026RemosNoAr from "@/fotos/boavista-2026-remos-no-ar.jpg";
import boavista2026ABordo from "@/fotos/boavista-2026-a-bordo.jpg";
import boavista2026Trofeu from "@/fotos/boavista-2026-trofeu.jpg";
import saoJoaquim2025NaBoia from "@/fotos/sao-joaquim-2025-na-boia.jpg";
import boavista2025EALancha from "@/fotos/boavista-2025-e-a-lancha.jpg";
import remo2019NoPorto from "@/fotos/remo-2019-no-porto.jpg";
import remo2017PelaPopa from "@/fotos/remo-2017-pela-popa.jpg";
import remo2015DeCima from "@/fotos/remo-2015-de-cima.jpg";
import mariaDaBoaViagem2015JuntoACosta from "@/fotos/maria-da-boa-viagem-2015-junto-a-costa.jpg";
import remo2015Festejo from "@/fotos/remo-2015-festejo.jpg";
import saoJoaquim2016ARemos from "@/fotos/sao-joaquim-2016-a-remos.jpg";
import entregaDePremiosNaHorta from "@/fotos/entrega-de-premios-na-horta.jpg";
import remo2009AoFimDaTarde from "@/fotos/remo-2009-ao-fim-da-tarde.jpg";
import mariaDaBoaViagemSemanaDosBaleeiros from "@/fotos/maria-da-boa-viagem-semana-dos-baleeiros.jpg";
import saoJoaquimAVelaAoLargo from "@/fotos/sao-joaquim-a-vela-ao-largo.jpg";
import velaDaAncoraCeuAzul from "@/fotos/vela-da-ancora-ceu-azul.jpg";
import velaRosaDosVentosMarCalmo from "@/fotos/vela-rosa-dos-ventos-mar-calmo.jpg";
import oficialAoRemoDeEsparrela from "@/fotos/oficial-ao-remo-de-esparrela.jpg";
import caisBotesAtracados from "@/fotos/cais-botes-atracados.jpg";
import caisBoloNaProa from "@/fotos/cais-bolo-na-proa.jpg";
import arquivoTacaNasEscadas from "@/fotos/arquivo-taca-nas-escadas.jpg";
import companhaNoCaisDePedra from "@/fotos/companha-no-cais-de-pedra.jpg";
import botesAPrepararNoPorto from "@/fotos/botes-a-preparar-no-porto.jpg";
import arquivoBrindeNaFesta from "@/fotos/arquivo-brinde-na-festa.jpg";
import arquivoBrindeNoBar from "@/fotos/arquivo-brinde-no-bar.jpg";
import boavistaFemininoDeAzul from "@/fotos/boavista-feminino-de-azul.jpg";
import companhaFemininaPosicoes from "@/fotos/companha-feminina-posicoes.jpg";
import boavistaComPagaias from "@/fotos/boavista-com-pagaias.jpg";
import remadoraDePagaia from "@/fotos/remadora-de-pagaia.jpg";
import arquivoPretoEBrancoNoBote from "@/fotos/arquivo-preto-e-branco-no-bote.jpg";
import casaDosBotesGrupoESaoJoao from "@/fotos/casa-dos-botes-grupo-e-sao-joao.jpg";
import casaDosBotesECompanhasNaRampa from "@/fotos/casa-dos-botes-e-companhas-na-rampa.jpg";
import saoJoaquimCompanhaAoPorDoSol from "@/fotos/sao-joaquim-companha-ao-por-do-sol.jpg";
import arquivoRemadoresEmTroncoNu from "@/fotos/arquivo-remadores-em-tronco-nu.jpg";
import saoJoaquimCompanhaNoCais from "@/fotos/sao-joaquim-companha-no-cais.jpg";
import aBordoCincoSocios from "@/fotos/a-bordo-cinco-socios.jpg";
import arquivoClubeDesportivoRibeirense from "@/fotos/arquivo-clube-desportivo-ribeirense.jpg";
import aPrepararOsBotesPretoEBranco from "@/fotos/a-preparar-os-botes-preto-e-branco.jpg";
import companhaJuntoAoPorto from "@/fotos/companha-junto-ao-porto.jpg";
import entregaDeTacaSaoJoaquim from "@/fotos/entrega-de-taca-sao-joaquim.jpg";
import companhaDeVerde from "@/fotos/companha-de-verde.jpg";
import tacaAoAnoitecer from "@/fotos/taca-ao-anoitecer.jpg";
import tacasNasMaos from "@/fotos/tacas-nas-maos.jpg";
import companhaFemininaDeRosa from "@/fotos/companha-feminina-de-rosa.jpg";
import remoEGaivotas from "@/fotos/remo-e-gaivotas.jpg";
import duasTacasNaMesa from "@/fotos/duas-tacas-na-mesa.jpg";
import companhaJuntoAoMariaDaBoaViagem from "@/fotos/companha-junto-ao-maria-da-boa-viagem.jpg";
import companhaDePeAFestejar from "@/fotos/companha-de-pe-a-festejar.jpg";
import saoJoaquimCompanhaEBandeira from "@/fotos/sao-joaquim-companha-e-bandeira.jpg";

// Enviadas pela Direção a 22 de dezembro de 2026.
import boteAVelaAoEntardecer from "@/fotos/bote-a-vela-ao-entardecer.jpg";
import remadorNaBordaDoBote from "@/fotos/remador-na-borda-do-bote.jpg";
import companhaDeVermelhoABordo from "@/fotos/companha-de-vermelho-a-bordo.jpg";

// Enviadas por José Carlos Costa a 31 de dezembro de 2026, com autorização
// para publicar. As que têm marca de outro fotógrafo levam o crédito dele.
import aReboqueEmDiaCinzento from "@/fotos/a-reboque-em-dia-cinzento.jpg";
import ultimaLuzNoRegresso from "@/fotos/ultima-luz-no-regresso.jpg";
import tripulanteDeEncarnadoABordo from "@/fotos/tripulante-de-encarnado-a-bordo.jpg";
import aoLemeComABandeiraEncarnada from "@/fotos/ao-leme-com-a-bandeira-encarnada.jpg";
import remoDeEsparrelaAoFimDoDia from "@/fotos/remo-de-esparrela-ao-fim-do-dia.jpg";
import boteAoLongeAReboque from "@/fotos/bote-ao-longe-a-reboque.jpg";
import costaVistaDoBote from "@/fotos/costa-vista-do-bote.jpg";
import boteCheioAReboque from "@/fotos/bote-cheio-a-reboque.jpg";
import mariaDaBoaViagemAPagaia from "@/fotos/maria-da-boa-viagem-a-pagaia.jpg";
import tripulanteDoSaoJoaquimAColherOCabo from "@/fotos/tripulante-do-sao-joaquim-a-colher-o-cabo.jpg";
import mariaDaBoaViagemEAsLanchas from "@/fotos/maria-da-boa-viagem-e-as-lanchas.jpg";
import boteARemosVistoDoAr from "@/fotos/bote-a-remos-visto-do-ar.jpg";
import mariaDaBoaViagemLadoALado from "@/fotos/maria-da-boa-viagem-lado-a-lado.jpg";
import boteARemosEAsLanchasDeApoio from "@/fotos/bote-a-remos-e-as-lanchas-de-apoio.jpg";
import tresABordoNoNevoeiro from "@/fotos/tres-a-bordo-no-nevoeiro.jpg";
import remosAbertosDianteDaVila from "@/fotos/remos-abertos-diante-da-vila.jpg";
import aVelaVistoDeDentro from "@/fotos/a-vela-visto-de-dentro.jpg";
import saoJoaquimAVelaVistoDoAr from "@/fotos/sao-joaquim-a-vela-visto-do-ar.jpg";
import saoJoaquimAVelaNoMarClaro from "@/fotos/sao-joaquim-a-vela-no-mar-claro.jpg";
import companhaDeVelaDoSaoJoaquim from "@/fotos/companha-de-vela-do-sao-joaquim.jpg";
import remosArrumadosEmTerra from "@/fotos/remos-arrumados-em-terra.jpg";
import deRegressoAoAnoitecer from "@/fotos/de-regresso-ao-anoitecer.jpg";
import aoLemeComOSolBaixo from "@/fotos/ao-leme-com-o-sol-baixo.jpg";
import boteAReboqueComOPicoAoFundo from "@/fotos/bote-a-reboque-com-o-pico-ao-fundo.jpg";
import boteAReboqueEmContraluz from "@/fotos/bote-a-reboque-em-contraluz.jpg";
import bandaEntreAsVelas from "@/fotos/banda-entre-as-velas.jpg";
import aCaminhoAReboque from "@/fotos/a-caminho-a-reboque.jpg";
import boteDebaixoDeNuvens from "@/fotos/bote-debaixo-de-nuvens.jpg";
import boteEncostadoAosDegraus from "@/fotos/bote-encostado-aos-degraus.jpg";

/**
 * FOTOGRAFIAS DO CLUBE
 *
 * Todas as imagens desta pasta são do Clube Náutico de Santa Cruz das
 * Ribeiras. Não têm crédito externo nem licença a cumprir.
 *
 * Para trocar uma foto:
 *  1. Substitua o ficheiro em `src/fotos/` (mesmo nome, ou mude o `import`).
 *  2. Reescreva o `alt` — descreve o que se vê, para quem não vê a imagem.
 *  3. Acerte o `ano`, que é o que agrupa a galeria, e o `tema` (ver
 *     `temas`), que é o filtro.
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
 * A lancha baleeira Açoreana (LP-73-B) é da Junta de Freguesia das
 * Ribeiras, associada ao clube, e pode aparecer em qualquer página.
 */

export type Credito = {
  autor: string;
  licenca: string;
  /** Página de origem da imagem, quando houver. */
  url?: string;
};

export type Foto = {
  src: StaticImageData;
  /** Texto alternativo: o que se vê, não o nome do ficheiro. */
  alt: string;
  /** Legenda curta, quando a imagem é mostrada em grande. */
  legenda?: string;
  /** Só para imagens que não sejam do clube. */
  credito?: Credito;
  /** Ano da fotografia. A galeria só separa por ano a partir de 2026; antes disso, ou sem ano, fica em "Outros anos". */
  ano?: number;
  /** Assunto da fotografia: é o filtro de temas da galeria. */
  tema: Tema;
};

/**
 * Os temas da galeria, pela ordem em que aparecem nos filtros. Cada foto tem
 * um só tema: o que mais se vê nela.
 */
export const temas = {
  vela: "À vela",
  remo: "A remos",
  cais: "No cais",
  lanchas: "Lanchas e passeios",
  festa: "Festa e público",
  escola: "Escola e canoagem",
  vila: "A vila e a costa",
  pesca: "Pesca desportiva",
} as const;

export type Tema = keyof typeof temas;

export const fotos = {
  capaRegata: {
    src: capaRegata,
    tema: "vela",
    alt: "Dois botes baleeiros a navegar lado a lado à vista de Santa Cruz das Ribeiras, com a cruz de Cristo encarnada pintada na vela do primeiro e a encosta de vinha e casas atrás.",
    legenda: "Dois botes à vela, à vista das Ribeiras",
  },
  boteAVela: {
    src: boteAVela,
    tema: "vela",
    ano: 2021,
    alt: "Um bote baleeiro de borda amarela a navegar à vela com a tripulação sentada a bordo, o pano branco cheio de vento e outro bote ao longe.",
    legenda: "Bote baleeiro em prova, ao largo das Ribeiras",
  },
  velaAncora: {
    src: velaAncora,
    tema: "vela",
    ano: 2021,
    alt: "Um bote baleeiro adornado sob rajada, com uma âncora negra pintada na vela grande e a tripulação a barlavento.",
    legenda: "A vela da âncora, sob rajada",
  },
  regata: {
    src: regata,
    tema: "vela",
    ano: 2021,
    alt: "Dois botes baleeiros lado a lado em regata, de velas cheias, com o mar aberto em volta e uma embarcação de apoio ao fundo.",
    legenda: "Dois botes em regata",
  },
  tripulacao: {
    src: tripulacao,
    tema: "vela",
    ano: 2021,
    alt: "Tripulação de coletes salva-vidas azuis a bordo de um bote de borda encarnada, a trabalhar no pano enquanto o bote navega.",
    legenda: "A bordo, durante um passeio à vela",
  },
  aBordo: {
    src: aBordo,
    tema: "vela",
    ano: 2021,
    alt: "Vista próxima de um bote baleeiro em navegação, com a tripulação a manobrar as velas e o mastro de madeira ao centro.",
    legenda: "Manobra a bordo",
  },
  boteAmarelo: {
    src: boteAmarelo,
    tema: "vela",
    ano: 2021,
    alt: "Bote baleeiro de casco branco e borda amarela a navegar com as duas velas abertas e a tripulação de coletes encarnados.",
    legenda: "Bote de borda amarela, com as velas abertas",
  },
  boteRosa: {
    src: boteRosa,
    tema: "vela",
    ano: 2021,
    alt: "Bote baleeiro de borda rosa e azul a navegar junto à costa, com a vela grande cheia e a encosta verde do Pico ao fundo.",
    legenda: "Junto à costa, com a encosta do Pico ao fundo",
  },
  casaDosBotes: {
    src: casaDosBotes,
    tema: "cais",
    ano: 2021,
    alt: 'Sócios a tirar um bote da casa dos botes, um edifício branco com portões azuis e as letras "Clube Náutico de Santa Cruz" na fachada.',
    legenda: "A casa dos botes, em dia de regata",
  },
  botesNoCais: {
    src: botesNoCais,
    tema: "cais",
    ano: 2021,
    alt: "Um grupo de sócios a preparar dois botes baleeiros no cais, com os mastros e as velas pousados dentro do casco.",
    legenda: "A preparar os botes, antes de ir ao mar",
  },
  vistaRibeiras: {
    src: vistaRibeiras,
    tema: "vila",
    ano: 2026,
    alt: "Santa Cruz das Ribeiras vista do ar ao fim da tarde: a piscina junto ao mar, o porto com os barcos em terra, a igreja e as casas de telhado vermelho encostadas à encosta verde.",
    legenda: "Santa Cruz das Ribeiras, vista do mar",
    credito: {
      autor: "Enfocus Collective",
      licenca: "Direitos reservados ao autor",
    },
  },
  porto: {
    src: porto,
    tema: "vila",
    ano: 2018,
    alt: "O porto das Ribeiras visto de cima: o molhe a entrar pelo mar turquesa, a rampa, a piscina natural e a vila logo atrás.",
    legenda: "O porto e o molhe das Ribeiras",
  },
  piscina: {
    src: piscina,
    tema: "vila",
    ano: 2018,
    alt: "A piscina da vila, construída sobre a rocha de lava à beira-mar, com as casas e a igreja das Ribeiras atrás.",
    legenda: "A piscina, sobre a rocha",
  },
  costa: {
    src: costa,
    tema: "vila",
    ano: 2018,
    alt: "A costa sul do Pico vista do ar, com a encosta verde a descer até ao mar azul-escuro e a vila das Ribeiras no canto inferior.",
    legenda: "A costa sul do Pico, a partir das Ribeiras",
  },
  aldeia: {
    src: aldeia,
    tema: "vila",
    ano: 2018,
    alt: "As casas de Santa Cruz das Ribeiras vistas de cima, com os telhados vermelhos, os currais de vinha e o cais junto ao mar.",
    legenda: "A vila das Ribeiras",
  },
  molhe: {
    src: molhe,
    tema: "vila",
    ano: 2018,
    alt: "O molhe das Ribeiras a entrar pelo mar, com embarcações encostadas ao cais e a rebentação nas rochas.",
    legenda: "O molhe, a abrigar o porto",
  },
  frota: {
    src: frota,
    tema: "vela",
    ano: 2016,
    alt: "Vários botes baleeiros a navegar juntos à vista da costa, durante a Semana dos Baleeiros.",
    legenda: "A frota de botes, na Semana dos Baleeiros",
  },
  remo: {
    src: remo,
    tema: "remo",
    ano: 2016,
    alt: "Tripulação a bogar um bote baleeiro à pagaia dentro do porto, com o quebra-mar e a montanha do Pico ao fundo.",
    legenda: "A remar, com a montanha ao fundo",
  },
  remoPico: {
    src: remoPico,
    tema: "remo",
    ano: 2016,
    alt: "Um bote baleeiro a remos junto à costa de lava, com a montanha do Pico a erguer-se atrás.",
    legenda: "A remos, junto à costa",
  },
  partidaDaFrota: {
    src: partidaDaFrota,
    tema: "vela",
    ano: 2026,
    alt: "A frota de botes baleeiros agrupada antes da partida, com as velas sobrepostas contra a encosta.",
  },
  remoEquipa: {
    src: remoEquipa,
    tema: "remo",
    ano: 2026,
    alt: "Companha a remar um bote baleeiro de borda verde, os remos de madeira a sair da água em conjunto.",
  },
  remoEsforco: {
    src: remoEsforco,
    tema: "remo",
    ano: 2026,
    alt: "Remadores de camisola azul a puxar os remos de madeira a bordo do bote do clube, vistos de perto.",
  },
  boteCauda: {
    src: boteCauda,
    tema: "vela",
    ano: 2026,
    alt: "Bote baleeiro com uma cauda de baleia pintada no casco, a navegar à vela com a tripulação de coletes a bordo.",
  },
  velaPintada: {
    src: velaPintada,
    tema: "vela",
    ano: 2026,
    alt: "Pormenor de uma vela de bote baleeiro com uma ave pintada a encarnado, e o mastro de madeira ao lado.",
  },
  mergulhoNoCais: {
    src: mergulhoNoCais,
    tema: "festa",
    ano: 2026,
    alt: "Um rapaz a mergulhar do cais para a água, com a igreja e as casas das Ribeiras ao fundo.",
  },
  companhaFeminina: {
    src: companhaFeminina,
    tema: "remo",
    ano: 2023,
    alt: "Companha feminina a bordo de um bote de borda encarnada, com as pagaias preparadas.",
  },
  botesNaRampa: {
    src: botesNaRampa,
    tema: "cais",
    ano: 2023,
    alt: "Botes baleeiros de outros clubes na rampa e no cais do porto, com o Ester em primeiro plano.",
  },
  publicoNoMolhe: {
    src: publicoNoMolhe,
    tema: "festa",
    ano: 2023,
    alt: "Lancha baleeira cheia de gente a assistir à regata, junto ao molhe onde se juntou mais público.",
  },
  escolaDeVela: {
    src: escolaDeVela,
    tema: "escola",
    ano: 2019,
    alt: "Pequenos barcos à vela da escola náutica dentro do porto, com jovens ao leme.",
  },
  escolaDeVelaIgreja: {
    src: escolaDeVelaIgreja,
    tema: "escola",
    ano: 2019,
    alt: "Dois barcos à vela de iniciação dentro do porto das Ribeiras, com a igreja e a vila atrás.",
  },
  remoFeminino: {
    src: remoFeminino,
    tema: "remo",
    ano: 2019,
    alt: "Três tripulantes a bogar um bote baleeiro à pagaia, vistas de perto.",
  },
  passeioDeBote: {
    src: passeioDeBote,
    tema: "lanchas",
    ano: 2019,
    alt: "Passageiros de colete salva-vidas sentados num bote baleeiro durante um passeio, com a costa do Pico atrás.",
  },
  passeioDeLancha: {
    src: passeioDeLancha,
    tema: "lanchas",
    ano: 2019,
    alt: "Lancha baleeira em navegação com passageiros a bordo e a esteira branca atrás.",
  },
  remoCompanhaFeminina: {
    src: remoCompanhaFeminina,
    tema: "remo",
    ano: 2023,
    alt: "A companha feminina do clube a bogar o bote LP-59-B à pagaia, de faixa azul-escura e interior rosa, dentro do porto.",
  },
  remoCompanha: {
    src: remoCompanha,
    tema: "remo",
    ano: 2023,
    alt: "Companha feminina a remar um bote junto à costa de lava, com a lancha de apoio atrás.",
  },
  boteAVela2026: {
    src: boteAVela2026,
    tema: "vela",
    ano: 2026,
    alt: "Bote do clube, de faixa azul-escura, a navegar à vela junto à costa com a tripulação a bordo.",
  },
  doisRemadores: {
    src: doisRemadores,
    tema: "remo",
    ano: 2026,
    alt: "Dois tripulantes a bordo de um bote do clube, vistos de perto, com a faixa azul-escura e o interior rosa à vista.",
  },
  embarque: {
    src: embarque,
    tema: "cais",
    ano: 2026,
    alt: "Tripulações a entrar nos botes junto à costa, com os remos de madeira já preparados.",
  },
  botesEncostados: {
    src: botesEncostados,
    tema: "cais",
    ano: 2021,
    alt: "Dois botes baleeiros encostados ao cais, com sócios a arrumar o aparelho dentro do casco.",
  },
  aMeterNaAgua: {
    src: aMeterNaAgua,
    tema: "cais",
    ano: 2021,
    alt: "Sócios a empurrar um bote baleeiro para a água, junto ao paredão do porto.",
  },
  saidaDoPorto: {
    src: saidaDoPorto,
    tema: "cais",
    ano: 2021,
    alt: "Bote baleeiro a sair do porto, visto de popa, com a companha sentada a bordo.",
  },
  velasAoLargoCosta: {
    src: velasAoLargoCosta,
    tema: "vela",
    ano: 2021,
    alt: "Dois botes baleeiros à vela ao largo, com a costa escura do Pico ao fundo.",
  },
  boteBordaAmarelaVela: {
    src: boteBordaAmarelaVela,
    tema: "vela",
    ano: 2021,
    alt: "Bote baleeiro de borda amarela a navegar com o pano cheio, visto de través.",
  },
  cruzDeCristoNaVela: {
    src: cruzDeCristoNaVela,
    tema: "vela",
    ano: 2021,
    alt: "Bote com a cruz de Cristo encarnada pintada na vela, a navegar junto à costa de lava.",
  },
  doisBotesEmProva: {
    src: doisBotesEmProva,
    tema: "vela",
    ano: 2021,
    alt: "Dois botes baleeiros bordo a bordo em prova, de velas cheias.",
  },
  velaDaAncoraAoLargo: {
    src: velaDaAncoraAoLargo,
    tema: "vela",
    ano: 2021,
    alt: "Bote com uma âncora pintada na vela, sozinho em mar aberto.",
  },
  duasVelasBrancas: {
    src: duasVelasBrancas,
    tema: "vela",
    ano: 2021,
    alt: "Dois botes à vela em mar aberto, as velas brancas recortadas no azul.",
  },
  aVerDeBordo: {
    src: aVerDeBordo,
    tema: "festa",
    ano: 2021,
    alt: "Espectadores encostados à amurada de uma embarcação, a ver a regata ao longe.",
  },
  velaJuntoAEncosta: {
    src: velaJuntoAEncosta,
    tema: "vela",
    ano: 2021,
    alt: "Bote baleeiro à vela rente à encosta verde, com a tripulação a bordo.",
  },
  boteDeVelasAbertas: {
    src: boteDeVelasAbertas,
    tema: "vela",
    ano: 2021,
    alt: "Bote baleeiro com as duas velas abertas, a navegar junto à costa.",
  },
  lanchaAcoreanaAoLargo: {
    src: lanchaAcoreanaAoLargo,
    tema: "lanchas",
    ano: 2021,
    alt: "A lancha baleeira Açoreana a navegar ao largo, com gente a bordo.",
  },
  boteDoClubeAVela: {
    src: boteDoClubeAVela,
    tema: "vela",
    ano: 2021,
    alt: "Bote do clube, de faixa azul-escura e interior rosa, a navegar à vela junto à costa.",
  },
  velaDaAve: {
    src: velaDaAve,
    tema: "vela",
    ano: 2021,
    alt: "Bote do clube com uma ave encarnada pintada na vela, a navegar com a encosta atrás.",
  },
  boteDaAncoraAVela: {
    src: boteDaAncoraAVela,
    tema: "vela",
    ano: 2021,
    alt: "Bote do clube a navegar com a vela da âncora, visto de proa.",
  },
  boteJuntoARocha: {
    src: boteJuntoARocha,
    tema: "vela",
    ano: 2021,
    alt: "Bote do clube junto à rocha, com a tripulação sentada ao longo da borda.",
  },
  aArmarOMastro: {
    src: aArmarOMastro,
    tema: "vela",
    ano: 2021,
    alt: "Tripulantes de colete a armar o mastro a bordo de um bote do clube.",
  },
  companhaDeColete: {
    src: companhaDeColete,
    tema: "vela",
    ano: 2016,
    alt: "Companha de coletes azuis a bordo de um bote, durante a Semana dos Baleeiros.",
  },
  boteEmVelocidade: {
    src: boteEmVelocidade,
    tema: "vela",
    ano: 2016,
    alt: "Bote do clube a navegar com a companha a bordo e a proa a levantar espuma.",
  },
  fabricaDaBaleia: {
    src: fabricaDaBaleia,
    tema: "vila",
    ano: 2016,
    // São as casas dos botes das Lajes do Pico, não as de Santa Cruz: não
    // serve para ilustrar o clube, só as idas às regatas das Lajes.
    alt: "As casas dos botes e a rampa das Lajes do Pico, vistas do mar.",
  },
  doisBotesMarAberto: {
    src: doisBotesMarAberto,
    tema: "vela",
    ano: 2016,
    alt: "Dois botes baleeiros à vela em mar aberto, de bordos opostos.",
  },
  boteCostaVerde: {
    src: boteCostaVerde,
    tema: "vela",
    ano: 2016,
    alt: "Bote baleeiro a navegar rente à costa, com os currais de vinha na encosta.",
  },
  frotaJuntoAEncosta: {
    src: frotaJuntoAEncosta,
    tema: "vela",
    ano: 2016,
    alt: "A frota de botes à vela alinhada junto à encosta, durante a Semana dos Baleeiros.",
  },
  tripulacaoAoPano: {
    src: tripulacaoAoPano,
    tema: "vela",
    ano: 2016,
    alt: "Tripulação de camisola azul a trabalhar no pano, a bordo de um bote do clube.",
  },
  boteVistoDeProa: {
    src: boteVistoDeProa,
    tema: "vela",
    ano: 2016,
    alt: "Bote do clube visto de proa, em navegação, com a companha a bordo.",
  },
  aBordoEmProva: {
    src: aBordoEmProva,
    tema: "vela",
    ano: 2016,
    alt: "A bordo de um bote do clube durante a prova, com a companha a postos.",
  },
  companhaSentada: {
    src: companhaSentada,
    tema: "vela",
    ano: 2016,
    alt: "Companha sentada ao longo da borda de um bote do clube, em navegação.",
  },
  frotaDeVelas: {
    src: frotaDeVelas,
    tema: "vela",
    ano: 2016,
    alt: "Várias velas de botes baleeiros juntas, com a encosta do Pico atrás.",
  },
  manobraNoBote: {
    src: manobraNoBote,
    tema: "vela",
    ano: 2016,
    alt: "Tripulante de pé a manobrar o aparelho, a bordo de um bote do clube.",
  },
  picoEaFrota: {
    src: picoEaFrota,
    tema: "vela",
    ano: 2016,
    alt: "A montanha do Pico com a frota de botes espalhada pelo mar.",
  },
  boteComRemoAoAlto: {
    src: boteComRemoAoAlto,
    tema: "remo",
    ano: 2016,
    alt: "Tripulante com um remo de madeira ao alto, a bordo de um bote do clube.",
  },
  boteCostaDeLava: {
    src: boteCostaDeLava,
    tema: "vela",
    ano: 2016,
    alt: "Bote do clube a navegar junto à costa de lava, com a companha a bordo.",
  },
  aVelejarDePerto: {
    src: aVelejarDePerto,
    tema: "vela",
    ano: 2016,
    alt: "Vista próxima da popa de um bote do clube em navegação.",
  },
  aRebocarOBote: {
    src: aRebocarOBote,
    tema: "cais",
    ano: 2016,
    alt: "Bote do clube a ser rebocado para o porto, com a companha a bordo.",
  },
  picoEVelas: {
    src: picoEVelas,
    tema: "vela",
    ano: 2016,
    alt: "O cone da montanha do Pico acima das velas dos botes.",
  },
  companhaAoRemo: {
    src: companhaAoRemo,
    tema: "remo",
    ano: 2016,
    alt: "Companha a pegar nos remos de madeira a bordo de um bote do clube.",
  },
  portoCheioDeBotes: {
    src: portoCheioDeBotes,
    tema: "cais",
    ano: 2016,
    alt: "O porto cheio de botes e de lanchas, em dia de Semana dos Baleeiros.",
  },
  aEntrarNoPorto: {
    src: aEntrarNoPorto,
    tema: "cais",
    ano: 2016,
    alt: "Bote do clube a entrar no porto, com a vila atrás.",
  },
  boteDeVelaEPano: {
    src: boteDeVelaEPano,
    tema: "vela",
    ano: 2016,
    alt: "Bote do clube à vela, visto de proa, com o pano cheio.",
  },
  boteContraARocha: {
    src: boteContraARocha,
    tema: "vela",
    ano: 2016,
    alt: "Bote à vela recortado contra um ilhéu de rocha escura.",
  },
  companhaAoLeme: {
    src: companhaAoLeme,
    tema: "vela",
    ano: 2016,
    alt: "Companha de coletes azuis a bordo, com o patrão ao leme.",
  },
  aEntrarPeloMolhe: {
    src: aEntrarPeloMolhe,
    tema: "cais",
    ano: 2016,
    alt: "Bote a entrar pelo molhe do porto, rebocado por uma lancha.",
  },
  casaDosBotesECompanhasNaRampa: {
    src: casaDosBotesECompanhasNaRampa,
    tema: "cais",
    alt: "A Casa dos Botes, branca com portões azuis e o nome do clube na fachada, com dois botes na rampa e companhas a prepará-los.",
  },
  velaDaAncoraPerto: {
    src: velaDaAncoraPerto,
    tema: "vela",
    ano: 2016,
    alt: "A vela da âncora cheia de vento, vista de perto, junto à costa.",
  },
  remadoresDeChapeu: {
    src: remadoresDeChapeu,
    tema: "remo",
    ano: 2016,
    alt: "Dois tripulantes a remar um bote, com remos de madeira compridos.",
  },
  boteCheioDeGente: {
    src: boteCheioDeGente,
    tema: "cais",
    ano: 2016,
    alt: "Bote do clube cheio de gente, a sair para o mar.",
  },
  botesARemosNoPorto: {
    src: botesARemosNoPorto,
    tema: "remo",
    ano: 2016,
    alt: "Botes a remos dentro do porto, com a vila atrás.",
  },
  portoVistoDeCima: {
    src: portoVistoDeCima,
    tema: "vila",
    ano: 2018,
    alt: "O porto das Ribeiras visto a direito de cima, com o molhe e a piscina.",
  },
  piscinaDeCima: {
    src: piscinaDeCima,
    tema: "vila",
    ano: 2018,
    alt: "A piscina da vila vista do ar, encaixada na rocha negra.",
  },
  pontaDaVila: {
    src: pontaDaVila,
    tema: "vila",
    ano: 2018,
    alt: "A ponta da vila vista do ar, com a piscina, o cais e as casas.",
  },
  encostaEVinhas: {
    src: encostaEVinhas,
    tema: "vila",
    ano: 2018,
    alt: "A encosta das Ribeiras vista do ar, com as vinhas e as casas dispersas.",
  },
  montanhaDoPicoDoAr: {
    src: montanhaDoPicoDoAr,
    tema: "vila",
    ano: 2018,
    alt: "A montanha do Pico vista do ar, acima das pastagens.",
  },
  vilaEOPorto: {
    src: vilaEOPorto,
    tema: "vila",
    alt: "A vila e o porto das Ribeiras vistos do alto da encosta.",
  },
  ruaDaVila: {
    src: ruaDaVila,
    tema: "vila",
    alt: "A rua principal da vila, com as casas brancas e os telhados vermelhos.",
  },
  acoreanaAtracada: {
    src: acoreanaAtracada,
    tema: "lanchas",
    alt: "A lancha baleeira Açoreana, LP-73-B, atracada no cais.",
  },
  muralDoCais: {
    src: muralDoCais,
    tema: "festa",
    alt: "Um casal a ver o mural pintado no paredão do cais.",
  },
  entradaDoPorto: {
    src: entradaDoPorto,
    tema: "vila",
    alt: "A entrada do porto das Ribeiras, com o molhe e a água clara.",
  },
  vilaEIgreja: {
    src: vilaEIgreja,
    tema: "vila",
    alt: "A vila das Ribeiras, com a igreja e o cais, vista do alto.",
  },
  molheDeCima: {
    src: molheDeCima,
    tema: "vila",
    alt: "O molhe das Ribeiras a entrar pelo mar, visto do alto.",
  },
  guindasteDoCais: {
    src: guindasteDoCais,
    tema: "vila",
    alt: "O guindaste antigo do cais, com gente a apanhar sol no paredão.",
  },
  botesNaRampaAlinhados: {
    src: botesNaRampaAlinhados,
    tema: "cais",
    ano: 2023,
    alt: "Botes baleeiros alinhados na rampa do porto, antes da prova.",
  },
  lanchasNoPorto: {
    src: lanchasNoPorto,
    tema: "lanchas",
    ano: 2023,
    alt: "Lanchas baleeiras fundeadas no porto, com a costa ao fundo.",
  },
  lanchasAtracadas: {
    src: lanchasAtracadas,
    tema: "lanchas",
    ano: 2023,
    alt: "As lanchas Senhora de Fátima e José Alexandre atracadas lado a lado.",
  },
  botesEmTerra: {
    src: botesEmTerra,
    tema: "cais",
    ano: 2023,
    alt: "Botes em terra no cais, com os remos e as velas ao lado.",
  },
  aLevarOBote: {
    src: aLevarOBote,
    tema: "cais",
    ano: 2023,
    alt: "Companhas a levar um bote para a água, na rampa do porto.",
  },
  companhaAoRemoNoPorto: {
    src: companhaAoRemoNoPorto,
    tema: "remo",
    ano: 2023,
    alt: "A companha feminina do bote Ester, de outro clube, a remar dentro do porto.",
  },
  companhaFemininaNoPorto: {
    src: companhaFemininaNoPorto,
    tema: "remo",
    ano: 2023,
    alt: "Companha feminina a bordo do bote do clube, dentro do porto.",
  },
  aArrumarOsRemos: {
    src: aArrumarOsRemos,
    tema: "remo",
    ano: 2023,
    alt: "Duas remadoras a arrumar os remos de madeira dentro do bote.",
  },
  remosNaAgua: {
    src: remosNaAgua,
    tema: "remo",
    ano: 2023,
    alt: "Companha feminina do clube a remar, com os remos de madeira na água.",
  },
  publicoNaLancha: {
    src: publicoNaLancha,
    tema: "festa",
    ano: 2023,
    alt: "Público a assistir à regata de bordo de uma lancha baleeira.",
  },
  remoEmProva: {
    src: remoEmProva,
    tema: "remo",
    ano: 2023,
    alt: "Companha do clube a remar em prova, os remos de madeira a bater na água.",
  },
  companhaRosa: {
    src: companhaRosa,
    tema: "remo",
    ano: 2023,
    alt: "Companha de camisola rosa a remar um bote, junto à costa.",
  },
  regataVistaDoCais: {
    src: regataVistaDoCais,
    tema: "festa",
    ano: 2023,
    alt: "A regata vista do cais, com os botes ao longe e público a assistir.",
  },
  publicoNoMolheLancha: {
    src: publicoNoMolheLancha,
    tema: "festa",
    ano: 2023,
    alt: "O molhe cheio de público e a lancha LP-70-B carregada de gente.",
  },
  lanchasEMolhe: {
    src: lanchasEMolhe,
    tema: "lanchas",
    ano: 2023,
    alt: "Lanchas fundeadas junto ao molhe, com público no paredão.",
  },
  concertoNaMareCheia: {
    src: concertoNaMareCheia,
    tema: "festa",
    ano: 2019,
    alt: "Concerto ao ar livre durante a Maré Cheia, com a banda em palco.",
  },
  aFritarNaFesta: {
    src: aFritarNaFesta,
    tema: "festa",
    ano: 2019,
    alt: "Sócio a fritar massa na cozinha da sede, durante a festa.",
  },
  escolaDeVelaAoLargo: {
    src: escolaDeVelaAoLargo,
    tema: "escola",
    ano: 2019,
    alt: "Pequenos barcos à vela da escola, ao largo, com a costa atrás.",
  },
  malassadas: {
    src: malassadas,
    tema: "festa",
    ano: 2019,
    alt: "Travessa de malassadas acabadas de fritar, na festa do clube.",
  },
  boteASairDoCais: {
    src: boteASairDoCais,
    tema: "cais",
    ano: 2019,
    alt: "Bote a sair do cais com a companha a bordo, em dia de festa.",
  },
  remoFemininoNoPorto: {
    src: remoFemininoNoPorto,
    tema: "remo",
    ano: 2019,
    alt: "Companha feminina a remar o bote SR-27-B, de outro clube, dentro do porto.",
  },
  remoNoPorto: {
    src: remoNoPorto,
    tema: "remo",
    ano: 2019,
    alt: "Companha a remar um bote do clube, com os remos de madeira na água.",
  },
  casasSobreARocha: {
    src: casasSobreARocha,
    tema: "vila",
    ano: 2019,
    alt: "Casas brancas das Ribeiras assentes sobre a rocha, à beira-mar.",
  },
  variosBotesARemos: {
    src: variosBotesARemos,
    tema: "remo",
    ano: 2019,
    alt: "Vários botes a remos juntos no porto, com gente a bordo.",
  },
  remosAoAlto: {
    src: remosAoAlto,
    tema: "remo",
    ano: 2019,
    alt: "Companha com os remos ao alto, a bordo do bote SR-27-B, de outro clube.",
  },
  companhaVermelha: {
    src: companhaVermelha,
    tema: "remo",
    ano: 2019,
    alt: "Companha de camisola encarnada a remar um bote junto ao paredão.",
  },
  remadoresDePerto: {
    src: remadoresDePerto,
    tema: "remo",
    ano: 2019,
    alt: "Remadores a puxar os remos de madeira, vistos de perto.",
  },
  igrejaEOsBotes: {
    src: igrejaEOsBotes,
    tema: "cais",
    ano: 2019,
    alt: "A igreja das Ribeiras e os botes alinhados no cais, com gente em volta.",
  },
  velaAoEntardecer: {
    src: velaAoEntardecer,
    tema: "vela",
    ano: 2019,
    alt: "Bote à vela ao entardecer, com a lancha de apoio ao lado.",
  },
  doisBotesAoAnoitecer: {
    src: doisBotesAoAnoitecer,
    tema: "vela",
    ano: 2019,
    alt: "Dois botes à vela ao fim da tarde, com o mar calmo.",
  },
  acoreanaCompleta: {
    src: acoreanaCompleta,
    tema: "lanchas",
    ano: 2019,
    alt: "A lancha baleeira Açoreana, LP-73-B, vista de través.",
  },
  acoreanaEmNavegacao: {
    src: acoreanaEmNavegacao,
    tema: "lanchas",
    ano: 2019,
    alt: "A Açoreana em navegação, a deixar esteira branca.",
  },
  apopaDaAcoreana: {
    src: apopaDaAcoreana,
    tema: "lanchas",
    ano: 2019,
    alt: "A popa da Açoreana, com o nome das Lajes do Pico e passageiros a bordo.",
  },
  boteDePasseio: {
    src: boteDePasseio,
    tema: "lanchas",
    ano: 2019,
    alt: "Bote do clube com passageiros de colete, num passeio pela costa.",
  },
  aBordoDoPasseio: {
    src: aBordoDoPasseio,
    tema: "lanchas",
    ano: 2019,
    alt: "Passageiros de colete a bordo de um bote do clube, durante um passeio.",
  },
  moinhoDoPico: {
    src: moinhoDoPico,
    tema: "vila",
    ano: 2019,
    alt: "Um moinho de vento encarnado na encosta, visto do mar.",
  },
  igrejaDaCosta: {
    src: igrejaDaCosta,
    tema: "vila",
    ano: 2019,
    alt: "Uma igreja branca na costa do Pico, vista do mar.",
  },
  costaDoPico: {
    src: costaDoPico,
    tema: "vila",
    ano: 2019,
    alt: "A costa sul do Pico vista do mar, verde até à beira da água.",
  },
  avesNoMar: {
    src: avesNoMar,
    tema: "vila",
    ano: 2019,
    alt: "Um bando de aves marinhas a pescar à superfície, ao largo da costa do Pico.",
  },
  pontaDoPico: {
    src: pontaDoPico,
    tema: "vila",
    ano: 2019,
    alt: "A montanha do Pico a aparecer acima da costa, vista do mar.",
  },
  proaDoBoteEaMontanha: {
    src: proaDoBoteEaMontanha,
    tema: "lanchas",
    ano: 2019,
    alt: "A proa rosa de um bote do clube, com a montanha do Pico ao fundo.",
  },
  aSeguirALancha: {
    src: aSeguirALancha,
    tema: "lanchas",
    ano: 2019,
    alt: "A lancha de apoio a abrir caminho, vista da proa de um bote.",
  },
  vilaVistaDoMar: {
    src: vilaVistaDoMar,
    tema: "vila",
    ano: 2019,
    alt: "Santa Cruz das Ribeiras vista do mar, com a igreja e o cais.",
  },
  lanchaARebocarBotes: {
    src: lanchaARebocarBotes,
    tema: "lanchas",
    ano: 2019,
    alt: "A lancha a rebocar dois botes para fora do porto.",
  },
  boteJuntoAoMolhe: {
    src: boteJuntoAoMolhe,
    tema: "cais",
    ano: 2019,
    alt: "Bote do clube junto ao molhe, com a companha a bordo.",
  },
  boteASairVistoDeCima: {
    src: boteASairVistoDeCima,
    tema: "cais",
    ano: 2019,
    alt: "Bote a sair do porto, visto de cima, com a companha de colete.",
  },
  caudaDeBaleiaCosta: {
    src: caudaDeBaleiaCosta,
    tema: "vela",
    ano: 2026,
    alt: "O bote da cauda de baleia a navegar junto à costa de lava.",
  },
  acoreanaComBoias: {
    src: acoreanaComBoias,
    tema: "lanchas",
    ano: 2026,
    alt: "A lancha Açoreana com as boias de percurso a bordo, a sair para a prova.",
  },
  lanchaVerde: {
    src: lanchaVerde,
    tema: "lanchas",
    ano: 2026,
    alt: "Lancha baleeira de casco verde e encarnado, junto à costa.",
  },
  remoDoClube: {
    src: remoDoClube,
    tema: "remo",
    ano: 2026,
    alt: "Companha do clube a remar o bote, com os remos de madeira abertos.",
  },
  grelhadosNaFesta: {
    src: grelhadosNaFesta,
    tema: "festa",
    ano: 2026,
    alt: "Sócios a grelhar carne na festa do clube, no cais.",
  },
  naGrelha: {
    src: naGrelha,
    tema: "festa",
    ano: 2026,
    alt: "Sócio a pôr carne na grelha, durante a festa do clube.",
  },
  barDoClube: {
    src: barDoClube,
    tema: "festa",
    ano: 2026,
    alt: "O bar do clube em dia de prova, com sócios a servir.",
  },
  botesARemosJuntos: {
    src: botesARemosJuntos,
    tema: "remo",
    ano: 2026,
    alt: "Dois botes a remos lado a lado, junto à costa.",
  },
  caisCheioDeBotes: {
    src: caisCheioDeBotes,
    tema: "cais",
    ano: 2026,
    alt: "O cais cheio de botes e de gente, com a igreja ao fundo.",
  },
  botesEmTerraNaProva: {
    src: botesEmTerraNaProva,
    tema: "cais",
    ano: 2026,
    alt: "Botes alinhados em terra antes da prova, com as companhas em volta.",
  },
  aMeterOsBotesNaAgua: {
    src: aMeterOsBotesNaAgua,
    tema: "cais",
    ano: 2026,
    alt: "Companhas a meter os botes à água na rampa do porto.",
  },
  botesASairDoPorto: {
    src: botesASairDoPorto,
    tema: "remo",
    ano: 2026,
    alt: "Botes a sair do porto a remos, um atrás do outro.",
  },
  boteSolitarioAVela: {
    src: boteSolitarioAVela,
    tema: "vela",
    ano: 2026,
    alt: "Bote baleeiro sozinho à vela, em mar calmo.",
  },
  tresVelas: {
    src: tresVelas,
    tema: "vela",
    ano: 2026,
    alt: "Três botes à vela juntos, em frente à vila.",
  },
  aOrganizacaoNoCais: {
    src: aOrganizacaoNoCais,
    tema: "cais",
    ano: 2026,
    alt: "A organização da prova debaixo da tenda, no cais.",
  },
  vilaDoMarComPublico: {
    src: vilaDoMarComPublico,
    tema: "festa",
    ano: 2026,
    alt: "A vila vista do mar, com público no paredão a assistir.",
  },
  frotaEmProva: {
    src: frotaEmProva,
    tema: "vela",
    ano: 2026,
    alt: "A frota de botes à vela em prova, junto à encosta.",
  },
  velasAoLongeEncosta: {
    src: velasAoLongeEncosta,
    tema: "vela",
    ano: 2026,
    alt: "Botes à vela ao longe, recortados contra a encosta escura.",
  },
  doisBotesDeVelaCheia: {
    src: doisBotesDeVelaCheia,
    tema: "vela",
    ano: 2026,
    alt: "Dois botes de velas cheias, lado a lado, junto à costa.",
  },
  velaComEmblema: {
    src: velaComEmblema,
    tema: "vela",
    ano: 2026,
    alt: "Bote baleeiro à vela com um emblema pintado no pano, junto à encosta.",
  },
  botesEmLinhaDeProva: {
    src: botesEmLinhaDeProva,
    tema: "vela",
    ano: 2026,
    alt: "Botes em linha de prova, com as velas sobrepostas.",
  },
  publicoNoParedao: {
    src: publicoNoParedao,
    tema: "festa",
    ano: 2026,
    alt: "Público sentado no paredão a ver a regata.",
  },
  aBordoDaLancha: {
    src: aBordoDaLancha,
    tema: "lanchas",
    ano: 2026,
    alt: "A bordo da lancha de apoio, com a bandeira portuguesa à popa.",
  },
  frotaEaLancha: {
    src: frotaEaLancha,
    tema: "vela",
    ano: 2026,
    alt: "A frota de botes à vela com a lancha de apoio pelo meio.",
  },
  frotaDianteDaVila: {
    src: frotaDianteDaVila,
    tema: "vela",
    ano: 2026,
    alt: "A frota de botes à vela em frente à vila.",
  },
  velasAoLongeMarCalmo: {
    src: velasAoLongeMarCalmo,
    tema: "vela",
    ano: 2026,
    alt: "As velas dos botes ao longe, em mar liso.",
  },
  doisBotesEncosta: {
    src: doisBotesEncosta,
    tema: "vela",
    ano: 2026,
    alt: "Dois botes à vela junto à encosta de rocha escura.",
  },
  boteDeBanhistas: {
    src: boteDeBanhistas,
    tema: "lanchas",
    ano: 2026,
    alt: "Bote cheio de banhistas, parado junto à costa.",
  },
  remadoresDeBranco: {
    src: remadoresDeBranco,
    tema: "remo",
    ano: 2026,
    alt: "Companha de camisola branca a remar um bote, junto à lancha.",
  },
  remadoresNaAgua: {
    src: remadoresNaAgua,
    tema: "remo",
    ano: 2026,
    alt: "Remadores vistos de perto, com os remos de madeira a entrar na água.",
  },
  garajauNaBoia: {
    src: garajauNaBoia,
    tema: "vila",
    ano: 2026,
    alt: "Um garajau pousado na boia amarela que marca o percurso.",
  },
  vilaEaCostaDoMar: {
    src: vilaEaCostaDoMar,
    tema: "vila",
    ano: 2026,
    alt: "A vila das Ribeiras e a costa de lava, vistas do mar.",
  },
  lanchaVerdeFundeada: {
    src: lanchaVerdeFundeada,
    tema: "lanchas",
    ano: 2026,
    alt: "Lancha baleeira verde fundeada, com dois tripulantes a bordo.",
  },
  canoagemDoAr: {
    src: canoagemDoAr,
    tema: "escola",
    ano: 2019,
    alt: "Canoas a treinar à saída do porto, vistas do ar.",
  },
  canoagemNoCais: {
    src: canoagemNoCais,
    tema: "escola",
    ano: 2019,
    alt: "Canoas junto ao cais das Ribeiras, vistas do ar.",
  },
  marGrossoNoMolhe: {
    src: marGrossoNoMolhe,
    tema: "vila",
    ano: 2021,
    alt: "Mar grosso a varrer o molhe das Ribeiras, em dia de temporal.",
  },
  ondasNaVila: {
    src: ondasNaVila,
    tema: "vila",
    ano: 2021,
    alt: "Ondas a rebentar sobre o paredão, junto às casas da vila.",
  },
  pauDeSebo: {
    src: pauDeSebo,
    tema: "festa",
    alt: "O pau de sebo armado sobre a água do porto, na festa da Senhora da Boa Viagem.",
  },
  corridaDeSacos: {
    src: corridaDeSacos,
    tema: "festa",
    alt: "Crianças numa corrida de sacos em frente à igreja, na festa da freguesia.",
  },
  saoJoaoAVela: {
    src: saoJoaoAVela,
    tema: "vela",
    alt: "O bote São João à vela junto à costa do Pico, com uma ave vermelha pintada na vela grande e a cruz de Cristo na giba.",
    legenda: "O São João (LP-39-B) à vela.",
    credito: {
      autor: "Magda Oliveira",
      licenca: "Direitos reservados à autora",
    },
  },
  saoMiguelAVela: {
    src: saoMiguelAVela,
    tema: "vela",
    alt: "O bote São Miguel à vela, adornado pelo vento junto à costa do Pico, com a âncora e a cruz pintadas na vela grande.",
    legenda: "O São Miguel (LP-51-B) à vela.",
    credito: {
      autor: "Magda Oliveira",
      licenca: "Direitos reservados à autora",
    },
  },
  // Enviadas pela Direção a 22 de dezembro de 2026, sem data. A do
  // remador traz a marca do autor, que não se corta.
  boteAVelaAoEntardecer: {
    src: boteAVelaAoEntardecer,
    tema: "vela",
    alt: "A proa do bote São Miguel à vela, com LP 51 B e uma seta vermelha pintados na vela de proa, um tripulante de pé junto ao mastro e o céu do fim do dia.",
    legenda: "O São Miguel (LP-51-B) à vela, ao fim do dia.",
  },
  // Publicada com o consentimento de quem aparece, confirmado pela Direção.
  companhaDeVermelhoABordo: {
    src: companhaDeVermelhoABordo,
    tema: "vela",
    alt: "Sete tripulantes a festejar a bordo de um bote de interior rosa e azul, quase todos de camisola vermelha, com o mastro e a vela arrumados no casco.",
    legenda: "A companha em festa, a bordo.",
  },
  remadorNaBordaDoBote: {
    src: remadorNaBordaDoBote,
    tema: "remo",
    alt: "Um remador de camisola vermelha e óculos escuros, debruçado na borda de um bote de faixa azul e filete vermelho, a puxar pela pagaia.",
    legenda: "À pagaia, com toda a força.",
    credito: {
      autor: "Anxo Cao",
      licenca: "Direitos reservados ao autor",
    },
  },
  mariaDaBoaViagemAVela: {
    src: mariaDaBoaViagemAVela,
    tema: "vela",
    ano: 2015,
    alt: "O bote Maria da Boa Viagem à vela junto à costa, com uma rosa dos ventos pintada na vela grande e a companha sentada na borda.",
    legenda: "O Maria da Boa Viagem (LP-53-B) à vela, em 2015.",
    credito: {
      autor: "José Macedo",
      licenca: "Direitos reservados ao autor",
    },
  },
  // Enviada pela Direção para a ficha do bote, com autorização para a usar
  // (confirmada pela Direção). Traz o logótipo do festival Cais Agosto 2024,
  // que não se corta: é o crédito de quem a fez. Na vela
  // de proa lê-se LP-39-B e no casco 53.
  mariaDaBoaViagemCaisAgosto: {
    src: mariaDaBoaViagemCaisAgosto,
    tema: "vela",
    ano: 2024,
    alt: "O bote Maria da Boa Viagem à vela em mar azul, com uma rosa dos ventos na vela grande, a companha deitada a bordo e o molhe do porto ao fundo.",
    legenda: "O Maria da Boa Viagem à vela, no Cais Agosto de 2024.",
    credito: {
      autor: "Cais Agosto 2024",
      licenca: "Direitos reservados ao autor",
    },
  },
  boavistaAVela: {
    src: boavistaAVela,
    tema: "vela",
    alt: "O bote Boavista à vela em mar aberto, com a cruz de Cristo vermelha na vela grande e a companha deitada a bordo.",
    legenda: "O Boavista (LP-59-B) à vela, na Semana do Mar, na Horta.",
    credito: {
      autor: "Semana do Mar (Horta)",
      licenca: "Direitos reservados à organização",
    },
  },
  // Do Drive do clube, 2026: a regata de vela (fotografias de Rui Costa),
  // as obras do Boavista e o festival.
  boteEACosta2026: {
    src: boteEACosta2026,
    tema: "vela",
    ano: 2026,
    alt: "Bote baleeiro à vela, de casco branco, visto da lancha de apoio, com a costa do Pico atrás e o céu carregado de nuvens.",
    legenda: "Regata de vela de 2026, vista da lancha.",
    credito: {
      autor: "Rui Costa",
      licenca: "Fotografia de sócio, cedida ao clube",
    },
  },
  boteDePerto2026: {
    src: boteDePerto2026,
    tema: "vela",
    ano: 2026,
    alt: "Bote baleeiro à vela a passar de perto, com a vela grande cheia e a esteira da lancha em primeiro plano.",
    legenda: "Regata de vela de 2026.",
    credito: {
      autor: "Rui Costa",
      licenca: "Fotografia de sócio, cedida ao clube",
    },
  },
  frotaAtras2026: {
    src: frotaAtras2026,
    tema: "vela",
    ano: 2026,
    alt: "Um bote à vela à frente e outros três atrás, vistos da popa da lancha, com a esteira branca na água.",
    legenda: "A frota à vela, na regata de 2026.",
    credito: {
      autor: "Rui Costa",
      licenca: "Fotografia de sócio, cedida ao clube",
    },
  },
  boteAdornado2026: {
    src: boteAdornado2026,
    tema: "vela",
    ano: 2026,
    alt: "Bote baleeiro adornado pelo vento, em mar azul e céu limpo.",
    legenda: "Regata de vela de 2026.",
    credito: {
      autor: "Rui Costa",
      licenca: "Fotografia de sócio, cedida ao clube",
    },
  },
  quatroVelas2026: {
    src: quatroVelas2026,
    tema: "vela",
    ano: 2026,
    alt: "Quatro botes à vela em fila, ao largo, debaixo de um céu de nuvens altas.",
    legenda: "Regata de vela de 2026.",
    credito: {
      autor: "Rui Costa",
      licenca: "Fotografia de sócio, cedida ao clube",
    },
  },
  doisBotes2026: {
    src: doisBotes2026,
    tema: "vela",
    ano: 2026,
    alt: "Dois botes à vela lado a lado: no primeiro, a companha sentada à borda; no segundo, um símbolo verde pintado na vela.",
    legenda: "Regata de vela de 2026.",
    credito: {
      autor: "Rui Costa",
      licenca: "Fotografia de sócio, cedida ao clube",
    },
  },
  aBolina2026: {
    src: aBolina2026,
    tema: "vela",
    ano: 2026,
    alt: "Bote baleeiro à vela, inclinado, a cortar um mar azul-escuro.",
    legenda: "Regata de vela de 2026.",
    credito: {
      autor: "Rui Costa",
      licenca: "Fotografia de sócio, cedida ao clube",
    },
  },
  companhaABorda2026: {
    src: companhaABorda2026,
    tema: "vela",
    ano: 2026,
    alt: "Bote à vela visto de muito perto, com a companha de azul sentada à borda, e outro bote atrás, junto à costa.",
    legenda: "Regata de vela de 2026.",
    credito: {
      autor: "Rui Costa",
      licenca: "Fotografia de sócio, cedida ao clube",
    },
  },
  obrasCavernasNovas: {
    src: obrasCavernasNovas,
    tema: "cais",
    ano: 2026,
    alt: "Cavernas novas de madeira, já cortadas à medida, alinhadas no chão da oficina.",
    legenda: "As cavernas novas do Boavista, nas obras de 2026.",
  },
  obrasCascoNu: {
    src: obrasCascoNu,
    tema: "cais",
    ano: 2026,
    alt: "O casco de um bote baleeiro em cavaletes na oficina, raspado até à madeira.",
    legenda: "O Boavista com o casco raspado, nas obras de 2026.",
  },
  obrasCostado: {
    src: obrasCostado,
    tema: "cais",
    ano: 2026,
    alt: "O costado de um bote visto de perto, com as tábuas de madeira à vista e restos de tinta azul junto à borda.",
    legenda: "O costado do Boavista, antes da pintura.",
  },
  obrasALuzDoFoco: {
    src: obrasALuzDoFoco,
    tema: "cais",
    ano: 2026,
    alt: "Dois sócios junto ao casco de madeira do bote, à luz de um foco, na oficina.",
    legenda: "Trabalho à noite no Boavista, nas obras de 2026.",
  },
  obrasPorDentro: {
    src: obrasPorDentro,
    tema: "cais",
    ano: 2026,
    alt: "O interior de um bote baleeiro visto da proa, com as cavernas e os bancos à vista, na oficina.",
    legenda: "O Boavista por dentro, nas obras de 2026.",
  },
  obrasSociosABordo: {
    src: obrasSociosABordo,
    tema: "cais",
    ano: 2026,
    alt: "Três sócios sentados dentro do bote, a trabalhar no fundo, entre bancos pintados de azul.",
    legenda: "Sócios a trabalhar dentro do Boavista, nas obras de 2026.",
  },
  obrasDeProa: {
    src: obrasDeProa,
    tema: "cais",
    ano: 2026,
    alt: "O bote visto de proa, em cavaletes, com um sócio de cada lado, na oficina.",
    legenda: "O Boavista visto de proa, nas obras de 2026.",
  },
  obrasInteriorRosa: {
    src: obrasInteriorRosa,
    tema: "cais",
    ano: 2026,
    alt: "O interior cor-de-rosa do bote, pintado de novo, visto da popa.",
    legenda: "O interior do Boavista, pintado de novo.",
  },
  obrasPintado: {
    src: obrasPintado,
    tema: "cais",
    ano: 2026,
    alt: "O casco do bote já pintado: branco, com a faixa azul e o filete vermelho, a brilhar à luz da oficina.",
    legenda: "O Boavista pintado, no fim das obras de 2026.",
  },
  obrasProaPintada: {
    src: obrasProaPintada,
    tema: "cais",
    ano: 2026,
    alt: "A proa do bote pintada de branco, com a faixa azul e a borda cor-de-rosa, sobre cavaletes.",
    legenda: "A proa do Boavista, pronta para voltar ao mar.",
  },
  velaJuntoAoCais2026: {
    src: velaJuntoAoCais2026,
    tema: "escola",
    ano: 2026,
    alt: "Um pequeno barco à vela a navegar junto ao cais, com a encosta verde e casas brancas ao fundo.",
    legenda: "Vela ligeira na baía de Santa Cruz, em 2026.",
  },
  velaNaBaia2026: {
    src: velaNaBaia2026,
    tema: "escola",
    ano: 2026,
    alt: "Um pequeno barco à vela sozinho na baía, com nuvens baixas sobre a encosta.",
    legenda: "Vela ligeira na baía de Santa Cruz, em 2026.",
  },
  boavistaFemininoDeFrente: {
    src: boavistaFemininoDeFrente,
    tema: "remo",
    ano: 2026,
    alt: "A companha feminina a remar num bote do clube, vista de frente, com a oficial de pé à popa.",
    legenda: "A companha feminina do Boavista, em 2026.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  trilhoGrupo2026: {
    src: trilhoGrupo2026,
    tema: "festa",
    ano: 2026,
    alt: "Um grupo grande de participantes do trilho, em pose, em frente à Casa dos Botes.",
    legenda: "O grupo do trilho, à porta do clube, no festival de 2026.",
  },
  trilhoNaLava2026: {
    src: trilhoNaLava2026,
    tema: "festa",
    ano: 2026,
    alt: "Participantes do trilho a caminhar em fila sobre a lava, entre erva alta, com o mar ao fundo.",
    legenda: "O trilho do festival de 2026.",
  },
  // A mesma fotografia do artigo do festival: o CAFRE Esperança, cedido
  // pelo Município, com que o clube fez a formação de 2026. Indicada pela
  // Direção para ilustrar a Formação. Vê-se uma criança a bordo.
  cafreEsperancaNaFesta: {
    src: cafreEsperancaNaFesta,
    tema: "escola",
    ano: 2026,
    alt: "Crianças de colete a embarcar no CAFRE Esperança, de casco azul-claro e borda cor-de-rosa, enquanto um jovem iça a vela, com a igreja de Santa Cruz ao fundo.",
    legenda: "O CAFRE Esperança no cais, na festa do clube de 2026.",
  },
  // Enviada pela Direção a 15 de dezembro de 2026.
  festaDoClubeANoite: {
    src: festaDoClubeANoite,
    tema: "festa",
    ano: 2026,
    alt: "O largo cheio de gente à noite, com a igreja de Santa Cruz iluminada e a vela de um bote a servir de fundo ao palco.",
    legenda: "A noite da festa do clube, no largo da igreja.",
  },
  // Enviada pela Direção a 15 de dezembro de 2026. A marca do fotógrafo
  // fica na imagem, sem cortes: é dele, com direitos reservados.
  saoJoaquimAVela: {
    src: saoJoaquimAVela,
    tema: "vela",
    ano: 2026,
    alt: "O bote São Joaquim à vela, adornado e a levantar espuma, com as iniciais SJ numa rosa dos ventos pintada na vela grande e quatro homens a bordo.",
    legenda: "O São Joaquim à vela, em 2026.",
    credito: {
      autor: "Pedro Silva",
      licenca: "Direitos reservados ao autor",
    },
  },
  // Pasta 2026 do Drive do clube (ver os imports).
  trilho2026PelaEstrada: {
    src: trilho2026PelaEstrada,
    tema: "festa",
    ano: 2026,
    alt: "Participantes do trilho a caminhar por uma estrada estreita entre árvores, vistos de costas.",
    legenda: "O trilho do festival, em 2026.",
  },
  trilho2026JuntoAoMuro: {
    src: trilho2026JuntoAoMuro,
    tema: "festa",
    ano: 2026,
    alt: "Dois caminhantes a subir um caminho de erva junto a um muro de pedra, com o mar ao fundo.",
  },
  trilho2026NaPonte: {
    src: trilho2026NaPonte,
    tema: "festa",
    ano: 2026,
    alt: "Caminhantes a atravessar uma pequena ponte metálica, com socalcos de pedra e vinha na encosta.",
  },
  trilho2026NoLargo: {
    src: trilho2026NoLargo,
    tema: "festa",
    ano: 2026,
    alt: "Grupos de caminhantes num terreiro aberto, com a encosta verde coberta de nuvens.",
  },
  trilho2026VistaDaCosta: {
    src: trilho2026VistaDaCosta,
    tema: "vila",
    ano: 2026,
    alt: "Estrada de terra preta com vista para a costa sul do Pico e para as casas na encosta.",
    legenda: "A costa das Ribeiras, vista do trilho.",
  },
  trilho2026SobAArvore: {
    src: trilho2026SobAArvore,
    tema: "festa",
    ano: 2026,
    alt: "O grupo do trilho a passar debaixo de uma árvore grande, a caminho do mar.",
  },
  trilho2026NaRua: {
    src: trilho2026NaRua,
    tema: "festa",
    ano: 2026,
    alt: "Caminhantes a descer uma rua estreita da freguesia, entre casas.",
  },
  trilho2026GrupoAChegar: {
    src: trilho2026GrupoAChegar,
    tema: "festa",
    ano: 2026,
    alt: "O grupo do trilho a avançar por um caminho de terra, com três homens a sorrir à frente.",
  },
  trilho2026NoMato: {
    src: trilho2026NoMato,
    tema: "festa",
    ano: 2026,
    alt: "Um caminhante num trilho estreito no meio da vegetação.",
  },
  trilho2026FilaNaLava: {
    src: trilho2026FilaNaLava,
    tema: "festa",
    ano: 2026,
    alt: "Uma fila de caminhantes num caminho de lava, entre canas, a caminho do mar.",
  },
  curraisJuntoAoMar: {
    src: curraisJuntoAoMar,
    tema: "vila",
    ano: 2026,
    alt: "Currais de pedra negra junto ao mar, com erva verde e ovelhas a pastar.",
    legenda: "Currais junto ao mar, nas Ribeiras.",
  },
  festa2026Musicos: {
    src: festa2026Musicos,
    tema: "festa",
    ano: 2026,
    alt: "Três músicos a tocar à noite debaixo de um toldo, num estrado enfeitado com hortênsias: teclas, voz e viola.",
    legenda: "Música ao vivo na festa de 2026.",
  },
  procissao2026BoteNoPorto: {
    src: procissao2026BoteNoPorto,
    tema: "remo",
    ano: 2026,
    alt: "Um bote do clube a remos dentro do porto, com o padre de pé a bordo e a vila ao fundo.",
    legenda: "A procissão no mar, na festa de 2026.",
  },
  procissao2026ImagemABordo: {
    src: procissao2026ImagemABordo,
    tema: "remo",
    ano: 2026,
    alt: "A imagem de Nossa Senhora, enfeitada com flores, levada num bote a remos com o padre a bordo.",
    legenda: "A imagem a bordo do bote, na procissão.",
  },
  festa2026LeituraJuntoAImagem: {
    src: festa2026LeituraJuntoAImagem,
    tema: "festa",
    ano: 2026,
    alt: "Um homem a ler ao microfone, ao lado da imagem de Nossa Senhora enfeitada com hortênsias e pousada no CAFRE Esperança.",
  },
  festa2026MissaNoLargo: {
    src: festa2026MissaNoLargo,
    tema: "festa",
    ano: 2026,
    alt: "A igreja de Santa Cruz com um bote de vela içada e o altar montados à porta, para a missa da festa.",
    legenda: "A missa da festa, com o bote à porta da igreja.",
  },
  acoreana2026Embandeirada: {
    src: acoreana2026Embandeirada,
    tema: "lanchas",
    ano: 2026,
    alt: "A lancha Açoreana embandeirada, com gente a bordo e as boias laranja, junto à rocha.",
    legenda: "A lancha Açoreana embandeirada, em 2026.",
  },
  festa2026ArranjosDeFlores: {
    src: festa2026ArranjosDeFlores,
    tema: "festa",
    ano: 2026,
    alt: "Duas senhoras a preparar arranjos de hortênsias e verdura numa mesa, à noite.",
    legenda: "A preparar as flores para a festa.",
  },
  festa2026JantarNaTenda: {
    src: festa2026JantarNaTenda,
    tema: "festa",
    ano: 2026,
    alt: "Mesas compridas cheias de gente a jantar debaixo da tenda, à noite.",
    legenda: "O jantar da festa, na tenda.",
  },
  festa2026Balcao: {
    src: festa2026Balcao,
    tema: "festa",
    ano: 2026,
    alt: "Dois homens ao balcão, de costas, com a tenda cheia de gente atrás.",
  },
  festa2026IgrejaEBotes: {
    src: festa2026IgrejaEBotes,
    tema: "festa",
    ano: 2026,
    alt: "A igreja iluminada à noite, com os botes em cavaletes no largo e a festa ao fundo.",
    legenda: "A igreja iluminada e os botes no largo.",
  },
  festa2026PalcoEIgreja: {
    src: festa2026PalcoEIgreja,
    tema: "festa",
    ano: 2026,
    alt: "A igreja iluminada à noite, com uma vela de bote a servir de fundo ao palco e o largo cheio.",
  },
  cafre2026AVelaNaBaia: {
    src: cafre2026AVelaNaBaia,
    tema: "escola",
    ano: 2026,
    alt: "Um pequeno barco à vela a navegar na baía, debaixo da encosta verde, visto do cais.",
    legenda: "O CAFRE à vela na baía, em 2026.",
  },
  cafre2026AVelaAoLargo: {
    src: cafre2026AVelaAoLargo,
    tema: "escola",
    ano: 2026,
    alt: "Um pequeno barco de vela branca a navegar junto à encosta, com as nuvens baixas.",
  },
  premios2026EquipaComTaca: {
    src: premios2026EquipaComTaca,
    tema: "festa",
    ano: 2026,
    alt: "Cinco remadores de camisola do São Joaquim agachados com a taça, e homens de pé atrás, na entrega de prémios.",
    legenda: "A companha do São Joaquim com a taça, em 2026.",
  },
  premios2026CamisolaDoClube: {
    src: premios2026CamisolaDoClube,
    tema: "festa",
    ano: 2026,
    alt: "Uma senhora a mostrar uma camisola do clube entre quatro homens, com uma taça na mesa.",
  },
  festival2026AArranjarLulas: {
    src: festival2026AArranjarLulas,
    tema: "festa",
    ano: 2026,
    alt: "Mãos a arranjar lulas à faca numa bancada, à volta de um alguidar azul.",
    legenda: "A arranjar as lulas para o festival de 2026.",
  },
  festival2026Chourico: {
    src: festival2026Chourico,
    tema: "festa",
    ano: 2026,
    alt: "Mãos a cortar chouriço às rodelas em tábuas de cozinha.",
    legenda: "A preparar o chouriço.",
  },
  festival2026Lulas: {
    src: festival2026Lulas,
    tema: "festa",
    ano: 2026,
    alt: "Lulas limpas numa caixa, prontas para a grelha.",
  },
  festival2026Espetadas: {
    src: festival2026Espetadas,
    tema: "festa",
    ano: 2026,
    alt: "Mãos a montar espetadas de lula, camarão e pimento, por cima de alguidares.",
    legenda: "A montar as espetadas.",
  },
  openDay2026Domino: {
    src: openDay2026Domino,
    tema: "cais",
    ano: 2026,
    alt: "Quatro homens sentados a jogar dominó à mesa.",
    legenda: "Dominó na Casa dos Botes, no Open Day de 2026.",
  },
  openDay2026NaProa: {
    src: openDay2026NaProa,
    tema: "cais",
    ano: 2026,
    alt: "Um rapaz de casaco vermelho de pé na proa do Maria da Boa Viagem, dentro do porto.",
  },
  openDay2026AoRemo: {
    src: openDay2026AoRemo,
    tema: "remo",
    ano: 2026,
    alt: "Um bote do clube a remos junto à costa, com o oficial de pé à popa e a companha a remar.",
    legenda: "Ao remo, no Open Day de 2026.",
  },
  openDay2026Remadoras: {
    src: openDay2026Remadoras,
    tema: "remo",
    ano: 2026,
    alt: "Duas mulheres a remar lado a lado num bote do clube, vistas de perto.",
  },
  openDay2026SaoMiguel: {
    src: openDay2026SaoMiguel,
    tema: "remo",
    ano: 2026,
    alt: "O nome S. Miguel pintado entre rosas na borda do bote, com os remadores sentados a bordo.",
    legenda: "O São Miguel, visto de perto.",
  },
  // Enviada pela Direção a 15 de dezembro de 2026, para a secção da Vela.
  // A marca do fotógrafo fica na imagem, sem cortes.
  botesAVelaEmRegata: {
    src: botesAVelaEmRegata,
    tema: "vela",
    alt: "Mais de uma dezena de botes baleeiros à vela em regata, com o São João em primeiro plano e bandeirinhas de festa desfocadas à frente.",
    legenda: "A frota à vela em regata, com o São João à frente.",
    credito: {
      autor: "Helder Silveira",
      licenca: "Direitos reservados ao autor",
    },
  },
  // Enviada pela Direção, com autorização para a usar (confirmada pela
  // Direção). O logótipo e o título da National Geographic não se cortam:
  // são o crédito de quem a publicou.
  baleeiroNationalGeographic: {
    src: baleeiroNationalGeographic,
    tema: "cais",
    alt: "Um antigo baleeiro de cabelo grisalho, óculos e camisola azul segura um arpão, com um rolo de cabo atrás. No canto, o logótipo da National Geographic e o título «Pictures of Azorean Whalers: The Last of Their Kind».",
    legenda:
      "Na National Geographic: «Pictures of Azorean Whalers: The Last of Their Kind».",
    credito: {
      autor: "National Geographic",
      licenca: "Direitos reservados; usada com autorização",
    },
  },
  acoreanaComGenteABordo: {
    src: acoreanaComGenteABordo,
    tema: "lanchas",
    alt: "A lancha baleeira Açoreana, LP-73-B, com gente a bordo e as boias cor de laranja do percurso, junto à costa de lava.",
    legenda: "A Açoreana (LP-73-B), a lancha de apoio nas regatas.",
  },
  dominoAPortaDaCasaDosBotes: {
    src: dominoAPortaDaCasaDosBotes,
    tema: "cais",
    alt: 'Um grupo de sócios a jogar dominó numa mesa à porta da Casa dos Botes, um edifício branco de portões azuis com as letras "Clube Náutico de Santa Cruz" na fachada.',
    legenda: "Dominó à porta da Casa dos Botes.",
  },
  pescaEmProvaCanal: {
    src: pescaEmProvaCanal,
    tema: "pesca",
    ano: 2024,
    alt: "Um pescador em prova, de colete e boné do clube, de pé na rocha de lava junto à placa do pesqueiro B.03, com o canal e a ilha do Faial ao fundo.",
  },
  pescaEmProvaRocha: {
    src: pescaEmProvaRocha,
    tema: "pesca",
    ano: 2024,
    alt: "Um pescador em prova, de cana na mão, na rocha de lava junto à placa do pesqueiro A.03, com o mar aberto atrás.",
  },
  // Pasta "Galeria / 2026" do Drive, 16 de dezembro de 2026 (ver os imports).
  boavista2026SeisRemadoras: {
    src: boavista2026SeisRemadoras,
    tema: "remo",
    ano: 2026,
    alt: "A companha feminina do Boavista a remar ao largo, com a oficial de pé à popa e o nome do bote na borda.",
    legenda: "O Boavista com a companha feminina, em 2026.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  boavista2026PasNaAgua: {
    src: boavista2026PasNaAgua,
    tema: "remo",
    ano: 2026,
    alt: "O Boavista a remos, com a oficial inclinada sobre o remo de esparrela e a água a saltar das pás.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  boavista2026EAsLanchas: {
    src: boavista2026EAsLanchas,
    tema: "remo",
    ano: 2026,
    alt: "O Boavista a passar a boia amarela, com as lanchas Açoreana e Medina cheias de público atrás.",
    legenda: "O Boavista junto à boia, com as lanchas atrás.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  boavista2026Pagaias: {
    src: boavista2026Pagaias,
    tema: "remo",
    ano: 2026,
    alt: "Quatro tripulantes do Boavista de camisola azul-clara: três com pagaias azuis e a oficial ao remo de esparrela.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  boavista2026EmProva: {
    src: boavista2026EmProva,
    tema: "remo",
    ano: 2026,
    alt: "O Boavista em prova, com a companha feminina a remar, e dois botes de outros clubes atrás.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  boavista2026TresTripulantes: {
    src: boavista2026TresTripulantes,
    tema: "remo",
    ano: 2026,
    alt: "Três tripulantes do Boavista de perto: duas com pagaias e a oficial ao remo de esparrela, junto à bandeira encarnada.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  boavista2026AoLargo: {
    src: boavista2026AoLargo,
    tema: "remo",
    ano: 2026,
    alt: "O Boavista a remos ao largo, visto pela popa, em mar azul.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  boavista2026APar: {
    src: boavista2026APar,
    tema: "remo",
    ano: 2026,
    alt: "A companha feminina do Boavista a remar a sorrir, com a oficial de pé, e a proa de outro bote ao lado.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  boavista2026ESaoPedro: {
    src: boavista2026ESaoPedro,
    tema: "remo",
    ano: 2026,
    alt: "A popa do Boavista em primeiro plano e o bote S. Pedro, de outro clube, a remar ao lado.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  boavista2026CeuAberto: {
    src: boavista2026CeuAberto,
    tema: "remo",
    ano: 2026,
    alt: "O Boavista parado ao largo com a companha feminina, sob um céu azul sem nuvens.",
  },
  boavista2026Horizonte: {
    src: boavista2026Horizonte,
    tema: "remo",
    ano: 2026,
    alt: "O Boavista a remos ao largo, com uma faixa de nuvens no horizonte.",
  },
  boavista2026RemosNoAr: {
    src: boavista2026RemosNoAr,
    tema: "remo",
    ano: 2026,
    alt: "A companha feminina do Boavista a remar ao largo, com os remos levantados e nuvens altas no céu.",
  },
  boavista2026ABordo: {
    src: boavista2026ABordo,
    tema: "remo",
    ano: 2026,
    alt: "A bordo do Boavista: o interior rosa e azul do bote, a bandeira encarnada à proa e as remadoras a olhar a costa.",
  },
  boavista2026Trofeu: {
    src: boavista2026Trofeu,
    tema: "festa",
    ano: 2026,
    alt: "A companha feminina do Boavista, de camisola azul-clara com a matrícula LP-59-B, a segurar um troféu de madeira em forma de cauda de baleia, junto a uma adega de pedra negra.",
    legenda:
      "A companha feminina do Boavista com o troféu da Regata Terra do Bom Jesus.",
  },
  saoJoaquim2025NaBoia: {
    src: saoJoaquim2025NaBoia,
    tema: "vela",
    ano: 2025,
    alt: "O São Joaquim à vela a rondar a boia amarela, com a companha de colete cor de laranja.",
    legenda: "O São Joaquim a rondar a boia, em 2025.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  boavista2025EALancha: {
    src: boavista2025EALancha,
    tema: "remo",
    ano: 2025,
    alt: "O bote LP-59-B a remos com a companha feminina e, atrás, uma lancha baleeira cheia de público.",
    legenda: "O Boavista (LP-59-B) em prova, em 2025.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  remo2019NoPorto: {
    src: remo2019NoPorto,
    tema: "remo",
    ano: 2019,
    alt: "Uma companha masculina a remar num bote dentro do porto, com o oficial de pé à popa e outras embarcações ao fundo.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  remo2017PelaPopa: {
    src: remo2017PelaPopa,
    tema: "remo",
    ano: 2017,
    alt: "Um bote a remos visto pela popa, com o oficial de chapéu de palha e a companha a descansar.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  remo2015DeCima: {
    src: remo2015DeCima,
    tema: "remo",
    ano: 2015,
    alt: "Uma companha masculina a remar, vista de cima pela popa, com o interior rosa e azul do bote.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  mariaDaBoaViagem2015JuntoACosta: {
    src: mariaDaBoaViagem2015JuntoACosta,
    tema: "vela",
    ano: 2015,
    alt: "O bote LP-53-B à vela junto à costa de lava, com a rosa dos ventos na vela e a companha sentada à borda.",
    legenda: "O Maria da Boa Viagem (LP-53-B) à vela, em 2015.",
    credito: {
      autor: "José Macedo",
      licenca: "Direitos reservados ao autor",
    },
  },
  remo2015Festejo: {
    src: remo2015Festejo,
    tema: "remo",
    ano: 2015,
    alt: "A companha de um bote de borda encarnada a festejar de remos ao alto, com o oficial de braços no ar junto à bandeira.",
    credito: {
      autor: "José Macedo",
      licenca: "Direitos reservados ao autor",
    },
  },
  saoJoaquim2016ARemos: {
    src: saoJoaquim2016ARemos,
    tema: "remo",
    ano: 2016,
    alt: "A companha do S. Joaquim, de camisola encarnada, parada aos remos, com o nome do bote pintado na borda.",
    legenda: "O São Joaquim a remos, em 2016.",
    credito: {
      autor: "José Macedo",
      licenca: "Direitos reservados ao autor",
    },
  },
  entregaDePremiosNaHorta: {
    src: entregaDePremiosNaHorta,
    tema: "festa",
    alt: "Entrega de prémios num palco com velas ao fundo: um grupo de homens, um deles com uma placa na mão.",
    credito: {
      autor: "José Macedo, Clube Naval da Horta",
      licenca: "Direitos reservados ao autor",
    },
  },
  remo2009AoFimDaTarde: {
    src: remo2009AoFimDaTarde,
    tema: "remo",
    ano: 2009,
    alt: "Um bote a remos ao fim da tarde, com a companha em tronco nu e um tripulante de pé à proa.",
    credito: {
      autor: "Artur Dutra",
      licenca: "Direitos reservados ao autor",
    },
  },
  mariaDaBoaViagemSemanaDosBaleeiros: {
    src: mariaDaBoaViagemSemanaDosBaleeiros,
    tema: "remo",
    alt: "O bote LP-53-B a remos junto a uma falésia de basalto, visto por trás de uma boia cor de laranja.",
    legenda: "O Maria da Boa Viagem (LP-53-B) na Semana dos Baleeiros.",
    credito: {
      autor: "Semana dos Baleeiros",
      licenca: "Direitos reservados ao autor",
    },
  },
  saoJoaquimAVelaAoLargo: {
    src: saoJoaquimAVelaAoLargo,
    tema: "vela",
    alt: "O São Joaquim à vela ao largo, com a companha sentada à borda, e outro bote ao fundo junto à ponta da ilha.",
    legenda: "O São Joaquim à vela.",
  },
  velaDaAncoraCeuAzul: {
    src: velaDaAncoraCeuAzul,
    tema: "vela",
    alt: "Um bote à vela ao largo, sozinho, com uma âncora pintada na vela e uma nuvem branca atrás.",
  },
  velaRosaDosVentosMarCalmo: {
    src: velaRosaDosVentosMarCalmo,
    tema: "vela",
    alt: "Um bote à vela em mar calmo, com a rosa dos ventos na vela e o casario na costa.",
  },
  oficialAoRemoDeEsparrela: {
    src: oficialAoRemoDeEsparrela,
    tema: "remo",
    alt: "O oficial de um bote, de boné azul-claro, de pé à popa com o remo de esparrela na mão.",
  },
  caisBotesAtracados: {
    src: caisBotesAtracados,
    tema: "cais",
    alt: "Um sócio sentado à popa de um bote, no meio de vários botes atracados: o São João Baptista, o Liberdade e o LP-30-B.",
  },
  caisBoloNaProa: {
    src: caisBoloNaProa,
    tema: "cais",
    alt: "Sete rapazes a sorrir à volta da proa de um bote, na rampa, com um bolo de chocolate em cima do bote.",
  },
  arquivoTacaNasEscadas: {
    src: arquivoTacaNasEscadas,
    tema: "festa",
    alt: "Fotografia antiga: duas mulheres sentadas numas escadas a segurar uma taça dourada.",
  },
  companhaNoCaisDePedra: {
    src: companhaNoCaisDePedra,
    tema: "cais",
    alt: "Uma companha masculina, quase toda em tronco nu, abraçada num cais de pedra ao lado de um bote, com as gruas de um porto ao fundo.",
  },
  botesAPrepararNoPorto: {
    src: botesAPrepararNoPorto,
    tema: "cais",
    alt: "Três botes no porto com as companhas a prepará-los: mastros e velas deitados dentro dos cascos e pagaias na mão.",
  },
  arquivoBrindeNaFesta: {
    src: arquivoBrindeNaFesta,
    tema: "festa",
    alt: "Fotografia antiga: um grupo de mulheres e um homem a brindar com copos de cerveja, numa barraca de festa.",
  },
  arquivoBrindeNoBar: {
    src: arquivoBrindeNoBar,
    tema: "festa",
    alt: "Fotografia antiga: um grupo de mulheres a brindar à mesa de um bar, com um cartaz da Semana dos Baleeiros na parede.",
  },
  boavistaFemininoDeAzul: {
    src: boavistaFemininoDeAzul,
    tema: "remo",
    alt: "A companha feminina do Boavista, de t-shirt azul, a remar com pagaias junto à rocha.",
  },
  companhaFemininaPosicoes: {
    src: companhaFemininaPosicoes,
    tema: "festa",
    alt: "Cinco mulheres de costas, ao balcão, com t-shirts azuis que dizem a posição de cada uma no bote: antaré, boga, oficial, antavante e mastro.",
    legenda: "Cada camisola com a sua posição no bote.",
  },
  boavistaComPagaias: {
    src: boavistaComPagaias,
    tema: "remo",
    alt: "O bote LP-59-B a navegar com pagaias, com a vela enrolada a bordo e dois homens de pé à popa.",
    legenda: "O Boavista (LP-59-B).",
  },
  remadoraDePagaia: {
    src: remadoraDePagaia,
    tema: "remo",
    alt: "Uma remadora de pagaia azul e um homem sentado atrás, a bordo de um bote.",
  },
  arquivoPretoEBrancoNoBote: {
    src: arquivoPretoEBrancoNoBote,
    tema: "cais",
    alt: "Fotografia antiga a preto e branco: seis homens de camisola interior branca dentro de um bote baleeiro encostado ao cais.",
    legenda: "Do arquivo: uma companha no bote, junto ao cais.",
  },
  casaDosBotesGrupoESaoJoao: {
    src: casaDosBotesGrupoESaoJoao,
    tema: "cais",
    alt: "Sete sócios dentro da Casa dos Botes, à frente do bote S. João, com as taças do clube nas prateleiras.",
    legenda: "Na Casa dos Botes, junto ao São João.",
  },
  saoJoaquimCompanhaAoPorDoSol: {
    src: saoJoaquimCompanhaAoPorDoSol,
    tema: "cais",
    alt: "A companha do S. Joaquim, de camisola encarnada, abraçada à frente do bote ao pôr do sol.",
    legenda: "A companha do São Joaquim.",
  },
  arquivoRemadoresEmTroncoNu: {
    src: arquivoRemadoresEmTroncoNu,
    tema: "remo",
    alt: "Fotografia antiga: seis remadores em tronco nu num bote de interior rosa, com o casario na costa.",
  },
  saoJoaquimCompanhaNoCais: {
    src: saoJoaquimCompanhaNoCais,
    tema: "cais",
    alt: "A companha do S. Joaquim a festejar no cais, de camisola encarnada, com um navio de passageiros atrás.",
  },
  aBordoCincoSocios: {
    src: aBordoCincoSocios,
    tema: "remo",
    alt: "Cinco homens a sorrir a bordo de um bote, no mar, com a costa do Pico ao fundo.",
  },
  arquivoClubeDesportivoRibeirense: {
    src: arquivoClubeDesportivoRibeirense,
    tema: "cais",
    alt: "Fotografia antiga: sete rapazes de camisola branca do Clube Desportivo Ribeirense, abraçados entre dois botes, na rampa.",
    legenda:
      "Do arquivo: a companha com a camisola do Clube Desportivo Ribeirense.",
  },
  aPrepararOsBotesPretoEBranco: {
    src: aPrepararOsBotesPretoEBranco,
    tema: "cais",
    alt: "Fotografia a preto e branco: sócios a preparar três botes na rampa, com os remos dentro dos cascos e a Casa dos Botes ao fundo.",
  },
  companhaJuntoAoPorto: {
    src: companhaJuntoAoPorto,
    tema: "cais",
    alt: "Sete homens abraçados atrás de um bote, com o porto e o casario branco ao fundo.",
  },
  entregaDeTacaSaoJoaquim: {
    src: entregaDeTacaSaoJoaquim,
    tema: "festa",
    alt: "Seis homens numa entrega de prémios; o do meio, com a camisola do S. Joaquim, segura uma taça.",
  },
  companhaDeVerde: {
    src: companhaDeVerde,
    tema: "cais",
    alt: 'Uma companha de t-shirt verde com a frase "Vento encanado com velocidade", encostada a um bote com a vela e os remos arrumados.',
    legenda: "Vento encanado, com velocidade.",
  },
  tacaAoAnoitecer: {
    src: tacaAoAnoitecer,
    tema: "festa",
    alt: "Seis sócios a segurar juntos uma taça, ao anoitecer, na rua do porto.",
  },
  tacasNasMaos: {
    src: tacasNasMaos,
    tema: "festa",
    alt: "Um homem e uma mulher de pé num salão, cada um com duas taças nas mãos.",
  },
  companhaFemininaDeRosa: {
    src: companhaFemininaDeRosa,
    tema: "cais",
    alt: "A companha feminina, de camisola rosa-clara com o emblema do clube, atrás de um bote no cais, com o casario do porto ao fundo.",
    legenda: "A companha feminina, com a camisola do clube.",
  },
  remoEGaivotas: {
    src: remoEGaivotas,
    tema: "remo",
    alt: "Um bote a remos junto à costa, com o oficial de pé à popa, a bandeira encarnada e gaivotas nas rochas.",
  },
  duasTacasNaMesa: {
    src: duasTacasNaMesa,
    tema: "festa",
    alt: "Sete homens abraçados atrás de uma mesa com duas taças.",
  },
  companhaJuntoAoMariaDaBoaViagem: {
    src: companhaJuntoAoMariaDaBoaViagem,
    tema: "cais",
    alt: "Uma companha masculina atrás do bote LP-53-B, em terra, com o público sentado no muro por cima.",
    legenda: "Junto ao Maria da Boa Viagem (LP-53-B).",
  },
  companhaDePeAFestejar: {
    src: companhaDePeAFestejar,
    tema: "remo",
    alt: "Uma companha de pé dentro do bote, de remos ao alto, a festejar e a bater palmas.",
  },
  saoJoaquimCompanhaEBandeira: {
    src: saoJoaquimCompanhaEBandeira,
    tema: "cais",
    alt: "A companha do S. Joaquim com a bandeira encarnada, à frente do bote, e o público no muro atrás.",
  },
  remosArrumadosEmTerra: {
    src: remosArrumadosEmTerra,
    tema: "cais",
    ano: 2024,
    alt: "Dezenas de remos de madeira arrumados lado a lado no chão, com os mastros ao lado e um bote baleeiro atrás.",
    legenda: "Os remos arrumados, em 2024.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  deRegressoAoAnoitecer: {
    src: deRegressoAoAnoitecer,
    tema: "lanchas",
    ano: 2024,
    alt: "Dois homens de costas, sentados num bote de interior rosa com o mastro deitado, a caminho de terra ao anoitecer.",
    legenda: "De regresso, ao anoitecer.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  aoLemeComOSolBaixo: {
    src: aoLemeComOSolBaixo,
    tema: "lanchas",
    ano: 2024,
    alt: "A mão de um tripulante no remo de esparrela, com o sol baixo a brilhar no mar e a costa ao fundo.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  boteAReboqueComOPicoAoFundo: {
    src: boteAReboqueComOPicoAoFundo,
    tema: "lanchas",
    ano: 2024,
    alt: "O interior rosa e azul de um bote com o mastro deitado, a ser rebocado, com a encosta do Pico ao fundo.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  boteAReboqueEmContraluz: {
    src: boteAReboqueEmContraluz,
    tema: "lanchas",
    ano: 2024,
    alt: "A silhueta de um bote a ser rebocado, com o mar a brilhar em contraluz.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  bandaEntreAsVelas: {
    src: bandaEntreAsVelas,
    tema: "festa",
    ano: 2025,
    alt: "Uma banda filarmónica a desfilar, vista de trás, entre botes em terra com as velas içadas.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  aCaminhoAReboque: {
    src: aCaminhoAReboque,
    tema: "lanchas",
    ano: 2026,
    alt: "Duas pessoas de costas num bote de interior rosa, a reboque, com outros botes e a lancha à frente.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  boteDebaixoDeNuvens: {
    src: boteDebaixoDeNuvens,
    tema: "lanchas",
    alt: "O interior de um bote com os remos e o mastro deitados, a reboque, com o sol atrás de nuvens carregadas.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  boteEncostadoAosDegraus: {
    src: boteEncostadoAosDegraus,
    tema: "cais",
    alt: "Um bote de interior rosa e azul encostado aos degraus do cais, com um homem a segurá-lo.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  aReboqueEmDiaCinzento: {
    src: aReboqueEmDiaCinzento,
    tema: "lanchas",
    ano: 2024,
    alt: "Dois homens num bote de interior rosa com o mastro deitado, a reboque, debaixo de um céu cinzento.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  ultimaLuzNoRegresso: {
    src: ultimaLuzNoRegresso,
    tema: "lanchas",
    ano: 2024,
    alt: "Dois homens de costas num bote, já quase de noite, com as luzes das casas na encosta.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  tripulanteDeEncarnadoABordo: {
    src: tripulanteDeEncarnadoABordo,
    tema: "lanchas",
    ano: 2024,
    alt: "Um tripulante de camisola e boné encarnados, de costas, num bote com os remos e duas boias a bordo.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  aoLemeComABandeiraEncarnada: {
    src: aoLemeComABandeiraEncarnada,
    tema: "lanchas",
    ano: 2024,
    alt: "A mão no remo de esparrela e uma bandeira encarnada ao vento, com o sol baixo sobre o mar.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  remoDeEsparrelaAoFimDoDia: {
    src: remoDeEsparrelaAoFimDoDia,
    tema: "lanchas",
    ano: 2024,
    alt: "O braço de um tripulante no remo de esparrela, com a costa da ilha ao fundo e o sol a pôr-se.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  boteAoLongeAReboque: {
    src: boteAoLongeAReboque,
    tema: "lanchas",
    ano: 2024,
    alt: "Um bote a reboque ao longe, em contraluz, com o cabo esticado sobre o mar.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  costaVistaDoBote: {
    src: costaVistaDoBote,
    tema: "vila",
    ano: 2024,
    alt: "A encosta com casas vista do mar, com uma lancha e dois botes junto à costa.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  boteCheioAReboque: {
    src: boteCheioAReboque,
    tema: "lanchas",
    ano: 2024,
    alt: "Um bote cheio de gente a sorrir, de toalhas pelos ombros, a reboque depois de um dia no mar.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  mariaDaBoaViagemAPagaia: {
    src: mariaDaBoaViagemAPagaia,
    tema: "remo",
    ano: 2026,
    alt: "Uma companha masculina a remar o LP-53-B à pagaia, com o oficial de pé à popa.",
    legenda: "O Maria da Boa Viagem (LP-53-B) à pagaia.",
    credito: {
      autor: "Enviada por José Carlos Costa",
      licenca: "Publicada com autorização de quem a enviou",
    },
  },
  tripulanteDoSaoJoaquimAColherOCabo: {
    src: tripulanteDoSaoJoaquimAColherOCabo,
    tema: "vela",
    ano: 2026,
    alt: "Um tripulante de colete azul e boné do São Joaquim a colher um cabo, a bordo.",
    legenda: "A colher o cabo, a bordo do São Joaquim.",
    credito: {
      autor: "Artur Filipe Simões, CNH",
      licenca: "Direitos reservados ao autor",
    },
  },
  mariaDaBoaViagemEAsLanchas: {
    src: mariaDaBoaViagemEAsLanchas,
    tema: "remo",
    ano: 2026,
    alt: "O LP-53-B a remos, com a companha de tronco nu e o oficial à popa, e duas lanchas e um semirrígido ao fundo.",
    legenda: "O Maria da Boa Viagem (LP-53-B) a remos, em 2026.",
    credito: {
      autor: "Paul Foster",
      licenca: "Direitos reservados ao autor",
    },
  },
  boteARemosVistoDoAr: {
    src: boteARemosVistoDoAr,
    tema: "remo",
    alt: "Um bote baleeiro a remos visto de cima, pequeno no meio do mar azul-escuro.",
    credito: {
      autor: "Álvaro RP",
      licenca: "Direitos reservados ao autor",
    },
  },
  mariaDaBoaViagemLadoALado: {
    src: mariaDaBoaViagemLadoALado,
    tema: "remo",
    alt: "O Maria da Boa Viagem, LP-53-B, a remos lado a lado com botes de outros clubes.",
    legenda: "O Maria da Boa Viagem (LP-53-B) em prova.",
    credito: {
      autor: "Artur Filipe Simões, CNH",
      licenca: "Direitos reservados ao autor",
    },
  },
  boteARemosEAsLanchasDeApoio: {
    src: boteARemosEAsLanchasDeApoio,
    tema: "remo",
    alt: "Um bote baleeiro a remos, com as lanchas de apoio atrás e um céu muito claro.",
    legenda: "Na Semana dos Baleeiros.",
    credito: {
      autor: "Semana dos Baleeiros",
      licenca: "Direitos reservados ao autor",
    },
  },
  tresABordoNoNevoeiro: {
    src: tresABordoNoNevoeiro,
    tema: "lanchas",
    alt: "Três homens a bordo de um bote no meio do nevoeiro, um deles embrulhado num pano escuro.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  remosAbertosDianteDaVila: {
    src: remosAbertosDianteDaVila,
    tema: "remo",
    alt: "Um bote baleeiro com os remos abertos, visto da popa, com uma vila e a igreja de duas torres ao fundo.",
    legenda: "Na Semana dos Baleeiros.",
    credito: {
      autor: "Semana dos Baleeiros",
      licenca: "Direitos reservados ao autor",
    },
  },
  aVelaVistoDeDentro: {
    src: aVelaVistoDeDentro,
    tema: "vela",
    ano: 2026,
    alt: "O interior rosa e azul de um bote à vela, com dois tripulantes e outro bote ao longe.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
  saoJoaquimAVelaVistoDoAr: {
    src: saoJoaquimAVelaVistoDoAr,
    tema: "vela",
    ano: 2026,
    alt: "O São Joaquim à vela visto de cima, com sete tripulantes de colete e a encosta verde atrás.",
    legenda: "O São Joaquim à vela, em 2026.",
    credito: {
      autor: "Pedro Silva",
      licenca: "Direitos reservados ao autor",
    },
  },
  saoJoaquimAVelaNoMarClaro: {
    src: saoJoaquimAVelaNoMarClaro,
    tema: "vela",
    alt: "O São Joaquim à vela, com as iniciais SJ numa rosa dos ventos na vela, num mar quase branco.",
    legenda: "O São Joaquim à vela.",
    credito: {
      autor: "Helder Silveira",
      licenca: "Direitos reservados ao autor",
    },
  },
  companhaDeVelaDoSaoJoaquim: {
    src: companhaDeVelaDoSaoJoaquim,
    tema: "vela",
    ano: 2026,
    alt: "A companha de vela a bordo, de coletes azuis e camisolas encarnadas, numa fotografia tirada por um dos tripulantes.",
    legenda: "A companha de vela do São Joaquim, em 2026.",
    credito: {
      autor: "José Carlos Costa",
      licenca: "Publicada com autorização do autor",
    },
  },
} as const satisfies Record<string, Foto>;

export type NomeFoto = keyof typeof fotos;

/** Fotos que precisam de atribuição: as que não são do clube. */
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
