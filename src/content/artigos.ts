/**
 * ARTIGOS DO CLUBE
 *
 * Os artigos escritos pela Direção, passados do site anterior a 15 de
 * dezembro de 2026 e guardados aqui, com as suas fotografias (em
 * `src/fotos/noticias/`). Aparecem sempre na página Notícias, juntos com
 * os Documentos Google da pasta do Drive.
 *
 * O endereço de cada artigo faz-se a partir do título. Um Documento Google
 * com o mesmo título dá lugar ao artigo daqui; `substitui` indica outros
 * documentos do Drive (pelo endereço) que contam a mesma coisa e deixam de
 * aparecer.
 *
 * O primeiro parágrafo é o `resumo`: lê-se nas listas e abre o artigo.
 */

import type { StaticImageData } from "next/image";
import type { Bloco, ImagemRemota, Noticia } from "./noticias";

import openSaoMiguel from "@/fotos/noticias/open-regatta-sao-miguel-companha-mista.jpg";
import openPrimeiraVez from "@/fotos/noticias/open-regatta-primeira-vez-ao-remo.jpg";
import openOficial from "@/fotos/noticias/open-regatta-oficial-a-popa.jpg";
import openSantaCruz from "@/fotos/noticias/open-regatta-santa-cruz-vista-do-bote.jpg";
import openMariaDaBoaViagem from "@/fotos/noticias/open-regatta-maria-da-boa-viagem.jpg";
import openTardeDeMar from "@/fotos/noticias/open-regatta-tarde-de-mar.jpg";
import festivalPorto from "@/fotos/noticias/festival-porto-a-noite.jpg";
import festivalTrilho from "@/fotos/noticias/festival-trilho.jpg";
import festivalCurrais from "@/fotos/noticias/festival-currais.jpg";
import festivalPasseios from "@/fotos/noticias/festival-passeios-em-botes.jpg";
import festivalBaia from "@/fotos/noticias/festival-baia.jpg";
import festivalProcissaoBotes from "@/fotos/noticias/festival-procissao-botes.jpg";
import festivalProcissaoLancha from "@/fotos/noticias/festival-procissao-lancha.jpg";
import festivalRefeicoes from "@/fotos/noticias/festival-refeicoes.jpg";
import saoJoaquimCampeao from "@/fotos/noticias/sao-joaquim-campeao.jpg";
import boavistaFeminino from "@/fotos/noticias/boavista-remo-feminino.jpg";
import velaRota from "@/fotos/noticias/vela-rota-dos-baleeiros.jpg";
import saoMiguelSummit from "@/fotos/noticias/sao-miguel-a-vela-summit.jpg";
import cafreAssinatura from "@/fotos/noticias/cafre-assinatura-do-contrato.jpg";

export type Artigo = Omit<Noticia, "slug"> & {
  /** Endereços de notícias do Drive a que este artigo toma o lugar. */
  substitui?: readonly string[];
};

const foto = (
  f: StaticImageData,
  alt: string,
  legenda?: string,
): ImagemRemota => ({
  src: f.src,
  alt,
  largura: f.width,
  altura: f.height,
  legenda,
});

/** A menção das atividades do contrato-programa com o Município. */
const apoioDoMunicipio: Bloco = {
  tipo: "paragrafo",
  trechos: [
    {
      texto: "Com o apoio da Câmara Municipal das Lajes do Pico.",
      italico: true,
    },
  ],
};

const fonteDaRota = "Classificações oficiais da Rota dos Baleeiros 2026.";

export const artigosDoClube: readonly Artigo[] = [
  {
    titulo:
      "CAFRE: contrato assinado para construir nas Ribeiras a embarcação de formação do Clube",
    data: "2026-12-10",
    categoria: "Formação",
    capa: foto(
      cafreAssinatura,
      "Três representantes sentados a uma mesa de vidro, a assinar o contrato-programa.",
      "Assinatura do contrato-programa, a 10 de dezembro de 2026. Fotografia: Município das Lajes do Pico.",
    ),
    resumo:
      "A 10 de dezembro de 2026, o Município das Lajes do Pico, o Clube Náutico de Santa Cruz e a Associação Cultural Terra Baleeira assinaram um Contrato-Programa de Desenvolvimento Desportivo para promover a vela e o remo, ligando a formação desportiva à preservação do património marítimo e cultural açoriano.",
    corpo: [
      { tipo: "titulo", texto: "O que prevê o contrato" },
      "A Associação Cultural Terra Baleeira cede gratuitamente ao Clube um kit de construção de uma embarcação do tipo CAFRE, inspirada no bote baleeiro açoriano. A construção fica a cargo do Clube, tendo como referência o modelo «CAFRE Esperança». Depois de pronta, a embarcação será usada em atividades de iniciação e formação em vela e remo.",
      { tipo: "titulo", texto: "Porque é importante para as Ribeiras" },
      "É o passo que faltava ao Programa de Formação em Vela e Remo Tradicional, aprovado pela Direção a 6 de julho de 2026. Em 2026, cerca de 40 participantes experimentaram o mar nas atividades com o CAFRE Esperança, cedido pelo Município. Agora o Clube vai ter a sua própria embarcação, construída aqui, para que cada criança e cada jovem das Ribeiras possa ter o primeiro contacto com o mar e com o bote baleeiro.",
      "O saber do bote passou sempre de mão em mão, no porto e no mar. O CAFRE é a forma de o continuar a passar às novas gerações, com quem tem muita experiência no remo e na vela do bote baleeiro a ensinar os mais novos.",
      { tipo: "titulo", texto: "Os próximos passos" },
      {
        tipo: "tabela",
        cabecalho: ["Etapa", "O que vamos fazer", "Quando"],
        linhas: [
          [
            "Construir",
            "Construção da embarcação nas Ribeiras, com o kit cedido e o trabalho voluntário dos sócios; o material que o kit não inclui fica por conta do Clube, com receitas próprias e patrocinadores",
            "A partir de agora",
          ],
          [
            "Lançar",
            "Pôr a embarcação na água e apresentá-la à freguesia",
            "2027",
          ],
          [
            "Ensinar",
            "Sessões de iniciação e formação em vela e remo para crianças, jovens e comunidade",
            "A partir do verão de 2027",
          ],
        ],
      },
      "O Clube agradece ao Município das Lajes do Pico e à Associação Cultural Terra Baleeira a confiança e o apoio a este projeto.",
      { tipo: "titulo", texto: "Como ajudar" },
      {
        tipo: "paragrafo",
        trechos: [
          {
            texto:
              "Pode ajudar na construção, apoiar o projeto como patrocinador ou inscrever uma criança ou um jovem nas sessões de 2027. Escreva para ",
          },
          {
            texto: "geral@clubenauticosantacruz.pt",
            href: "mailto:geral@clubenauticosantacruz.pt",
          },
          { texto: "." },
        ],
      },
      apoioDoMunicipio,
    ],
  },
  {
    titulo: "São Miguel vence a regata de vela do Whaleboat Summit",
    data: "2026-10-05",
    categoria: "Resultados",
    capa: foto(
      saoMiguelSummit,
      "Bote baleeiro de casco branco a navegar à vela, com a vela grande branca cheia de vento.",
      "O São Miguel (LP-51-B) à vela.",
    ),
    resumo:
      "O bote São Miguel (LP-51-B), do Clube Náutico de Santa Cruz, venceu a regata de vela do Whaleboat Summit, a 5 de outubro de 2026.",
    corpo: [
      "O Clube respondeu ao convite do Município das Lajes do Pico para a 4.ª edição do encontro, que reúne quem guarda e faz navegar o bote baleeiro. Vencer em casa, perante quem vem de fora conhecer esta tradição, tem um valor especial.",
      "O São Miguel é um dos quatro botes do Clube classificados como património baleeiro regional e terminou também o campeonato de vela da Rota dos Baleeiros no 3.º lugar.",
      apoioDoMunicipio,
    ],
  },
  {
    titulo:
      "Assembleia Municipal aprova por unanimidade voto de congratulação pelos 25 anos do Clube",
    data: "2026-09-28",
    categoria: "Clube",
    resumo:
      "A Assembleia Municipal das Lajes do Pico aprovou por unanimidade, na sessão ordinária de 28 de setembro de 2026, um voto de congratulação pelos 25 anos do Clube Náutico de Santa Cruz, assinalados a 7 de junho.",
    corpo: [
      "O voto foi apresentado pelo Grupo Municipal da Coligação PSD/CDS-PP e teve o voto favorável de todos os membros da Assembleia e dos presidentes de junta de freguesia. O Presidente da Assembleia Municipal, António Carrilho Simas Santos, comunicou-o ao Clube por ofício de 29 de setembro.",
      {
        tipo: "citacao",
        texto:
          "Uma data que evoca o extraordinário contributo que esta instituição tem prestado à preservação da memória baleeira e à valorização de um dos mais marcantes legados culturais da ilha do Pico.",
        origem: "Voto de congratulação, Assembleia Municipal das Lajes do Pico",
      },
      "O texto lembra as Ribeiras como terra moldada pelo mar e pelo trabalho de gerações, evoca o baleeiro açoriano retratado por Dias de Melo e Vitorino Nemésio, e recorda o passo dado há 25 anos pelos sócios das armações baleeiras das Ribeiras, que criaram a comissão instaladora do Clube para proteger as embarcações, os equipamentos, os saberes e as memórias da baleação.",
      { tipo: "titulo", texto: "Um reconhecimento de todos" },
      "O Clube agradece à Assembleia Municipal e a todos os eleitos este reconhecimento. Ele pertence a quem fundou o Clube, às famílias que lhe confiaram os botes, aos sócios, às companhas e a toda a comunidade das Ribeiras que, ano após ano, mantém o património baleeiro no mar.",
      "É também um compromisso: continuar a cuidar dos botes, a abrir o Clube à comunidade e a passar este saber às novas gerações.",
    ],
  },
  {
    titulo: "São Joaquim, campeão da Rota dos Baleeiros 2026 no remo masculino",
    data: "2026-08-30",
    categoria: "Resultados",
    substitui: ["duas-companhas-do-clube-campeas-da-rota-dos-baleeiros"],
    capa: foto(
      saoJoaquimCampeao,
      "Cinco remadores de camisola vermelha, agachados com a taça, e outras pessoas de pé atrás deles.",
      "A companha do São Joaquim, campeã da Rota dos Baleeiros 2026 no remo masculino.",
    ),
    resumo:
      "A companha masculina do São Joaquim, em representação do Clube Náutico de Santa Cruz, sagrou-se campeã da Rota dos Baleeiros 2026 no remo masculino.",
    corpo: [
      "Venceu as seis provas do campeonato: São João, Calheta, São Mateus, Cais Agosto, Ribeiras e Semana dos Baleeiros. Na Regata João Baptista Medina, em casa, no Porto das Ribeiras, o São Joaquim e o Boavista ocuparam os dois primeiros lugares. O Boavista fechou o campeonato no 3.º lugar.",
      "Fora da Rota, o Clube venceu também o remo masculino da 2.ª Regata Cidade de Ponta Delgada, a 6 e 7 de junho, no bote São Miguel.",
      "Um título feito de treino, de constância e do gosto pelo mar que caracteriza esta terra. Parabéns à companha.",
      {
        tipo: "tabela",
        cabecalho: ["Prova", "Classificação"],
        linhas: [
          ["São João", "1.º"],
          ["Calheta", "1.º"],
          ["São Mateus", "1.º"],
          ["Cais Agosto", "1.º"],
          ["Ribeiras", "1.º"],
          ["Semana dos Baleeiros", "1.º"],
          ["Classificação final", "1.º"],
        ],
        nota: fonteDaRota,
      },
      apoioDoMunicipio,
    ],
  },
  {
    titulo: "Boavista, campeão da Rota dos Baleeiros 2026 no remo feminino",
    data: "2026-08-30",
    categoria: "Resultados",
    capa: foto(
      boavistaFeminino,
      "Companha feminina a remar num bote baleeiro de interior cor-de-rosa, em prova.",
      "A companha feminina do Boavista, campeã da Rota dos Baleeiros 2026 no remo feminino. Fotografia: Paul Foster.",
    ),
    resumo:
      "A companha feminina do Boavista sagrou-se campeã da Rota dos Baleeiros 2026 no remo feminino.",
    corpo: [
      "Abriu a época com quatro vitórias seguidas, em São João, na Calheta, em São Mateus e no Cais Agosto, e fechou com o 2.º lugar nas Ribeiras e o 3.º na Semana dos Baleeiros. Nessas duas provas venceu a companha feminina do São Joaquim. O Clube ganhou assim as seis provas do remo feminino de 2026.",
      "Uma época que mostra a força das mulheres no bote baleeiro e o futuro desta tradição nas Ribeiras. Parabéns à companha.",
      {
        tipo: "tabela",
        cabecalho: ["Prova", "Boavista", "São Joaquim"],
        linhas: [
          ["São João", "1.º", "·"],
          ["Calheta", "1.º", "·"],
          ["São Mateus", "1.º", "·"],
          ["Cais Agosto", "1.º", "·"],
          ["Ribeiras", "2.º", "1.º"],
          ["Semana dos Baleeiros", "3.º", "1.º"],
          ["Classificação final", "1.º", "4.º"],
        ],
        nota: fonteDaRota,
      },
      apoioDoMunicipio,
    ],
  },
  {
    titulo:
      "Vela: quatro companhas do Clube entre os oito primeiros da Rota dos Baleeiros",
    data: "2026-08-30",
    categoria: "Resultados",
    capa: foto(
      velaRota,
      "Bote baleeiro à vela ao largo da costa do Pico, sob um céu de nuvens.",
      "Bote do Clube à vela na Rota dos Baleeiros 2026.",
    ),
    resumo:
      "No campeonato de vela da Rota dos Baleeiros 2026, o Clube Náutico de Santa Cruz levou cinco companhas à água e somou 27 participações.",
    corpo: [
      "O São Miguel venceu as provas de São João e de São Mateus e terminou no 3.º lugar. O São Joaquim foi 4.º, o Boavista 6.º e o São João 8.º: quatro companhas do Clube entre os oito primeiros. O Maria da Boa Viagem completou a participação do Clube.",
      "A vela é a forma mais exigente de navegar o bote baleeiro: lê-se o vento, o mar e a companha ao mesmo tempo. Uma época de grande nível, que prepara a de 2027.",
      {
        tipo: "tabela",
        cabecalho: ["Bote", "Classificação final"],
        linhas: [
          ["São Miguel", "3.º"],
          ["São Joaquim", "4.º"],
          ["Boavista", "6.º"],
          ["São João", "8.º"],
          ["Maria da Boa Viagem", "15.º"],
        ],
        nota: "Classificações oficiais da Rota dos Baleeiros 2026; a lista de vela pontua quatro provas.",
      },
      apoioDoMunicipio,
    ],
  },
  {
    titulo: "Santa Cruz, Terra do Mar: três dias de festa nos 25 anos do Clube",
    data: "2026-08-16",
    categoria: "Eventos",
    capa: foto(
      festivalBaia,
      "Botes baleeiros a remos e lanchas embandeiradas na baía de Santa Cruz.",
      "Na baía de Santa Cruz. Fotografia: Paul Foster.",
    ),
    resumo:
      "De 14 a 16 de agosto de 2026, o festival Santa Cruz, Terra do Mar juntou a freguesia no porto de Santa Cruz das Ribeiras durante três dias, à volta dos botes baleeiros, das tradições e da família que volta a casa no verão. Este ano teve um significado especial: coincidiu com os 25 anos do Clube.",
    corpo: [
      {
        tipo: "citacao",
        texto:
          "Uma comunidade que sempre olhou para o mar como a sua esperança. Dele veio a vida, o trabalho e a energia que ainda hoje caracterizam este lugar.",
      },
      { tipo: "titulo", texto: "O programa" },
      {
        tipo: "tabela",
        legenda: "Sexta, 14",
        cabecalho: ["Hora", "Programa"],
        linhas: [
          ["14h00", "Jogos Populares"],
          ["14h30", "Trilho das Ribeiras"],
          ["17h30", "Passeio em Botes Baleeiros"],
          ["19h30", "Caldo de Peixe"],
          ["22h00", "Cantigas e Tocadores da Nossa Terra, Fado e Chamarritas"],
          ["01h00", "Bailarico Eletrónico"],
        ],
      },
      {
        tipo: "tabela",
        legenda: "Sábado, 15: Regata João Baptista Medina",
        cabecalho: ["Hora", "Programa"],
        linhas: [
          ["10h30", "Regata de Remo"],
          ["15h00", "Regata de Vela"],
          ["18h00", "Entrega de Prémios"],
          ["20h00", "Jantar da Regata, com DJ Kappa"],
          ["22h00", "Neveda com Figo"],
          ["23h30", "West Side"],
          ["01h00", "DJ Staicka"],
        ],
      },
      {
        tipo: "tabela",
        legenda: "Domingo, 16",
        cabecalho: ["Hora", "Programa"],
        linhas: [
          ["17h00", "Missa Campal"],
          ["18h00", "Procissão Marítima"],
          ["19h00", "Porco no Espeto"],
          ["20h00", "Concerto da Filarmónica SFRR"],
        ],
      },
      { tipo: "titulo", texto: "A Regata João Baptista Medina" },
      "No sábado correu-se a prova anual do Clube, autorizada pela Capitania do Porto da Horta e declarada de interesse público pelo Governo Regional. O Clube pôs no mar dez companhas, cerca de 70 atletas, e o São Joaquim e o Boavista ocuparam os dois primeiros lugares, tanto no remo masculino como no feminino. O Clube voltou a receber companhas de São Miguel, a quem assegurou estadia e alimentação.",
      { tipo: "titulo", texto: "Três dias de comunidade" },
      "Do Trilho das Ribeiras aos passeios em bote baleeiro, da Missa Campal à Procissão Marítima, o festival foi de todos: residentes, emigrantes e visitantes. As refeições comunitárias, o Jantar da Regata e o Porco no Espeto, juntaram centenas de pessoas à mesma mesa, e só foram possíveis com o trabalho de muitos voluntários.",
      {
        tipo: "galeria",
        imagens: [
          foto(
            festivalPorto,
            "A igreja iluminada e os botes em terra, no porto, à noite.",
            "O porto de Santa Cruz das Ribeiras na noite do festival.",
          ),
          foto(
            festivalTrilho,
            "Grupo de caminhantes num caminho de terra junto ao mar, debaixo de uma árvore grande.",
            "Trilho das Ribeiras.",
          ),
          foto(
            festivalCurrais,
            "Muros de pedra negra a formar currais num prado verde, à beira-mar.",
            "Os currais de pedra, no caminho do trilho.",
          ),
          foto(
            festivalPasseios,
            "Famílias a embarcar no CAFRE Esperança junto aos degraus do cais, com a igreja ao fundo.",
            "A embarcar no CAFRE Esperança, no cais.",
          ),
        ],
      },
      {
        tipo: "galeria",
        imagens: [
          foto(
            festivalProcissaoBotes,
            "Botes cheios de gente, com o padre paramentado e a imagem da santa a bordo.",
            "Procissão Marítima.",
          ),
          foto(
            festivalProcissaoLancha,
            "Lancha embandeirada, com gente a bordo, a sair do porto.",
            "Procissão Marítima.",
          ),
          foto(
            festivalRefeicoes,
            "Mesas corridas cheias de gente, à noite, debaixo de uma tenda iluminada.",
            "As refeições comunitárias, abertas a todos.",
          ),
        ],
      },
      "Obrigado a todos os que fizeram a festa. Em 2027 o festival está previsto para o fim de semana de 13 a 15 de agosto, com o mesmo espírito.",
      apoioDoMunicipio,
    ],
  },
  {
    titulo: "Open Day e 1.ª CNSC Open Regatta: o bote aberto à comunidade",
    data: "2026-06-27",
    categoria: "Eventos",
    substitui: ["1-cnsc-open-regatta-leva-40-pessoas-ao-bote"],
    capa: foto(
      openSaoMiguel,
      "Bote baleeiro a remos junto à costa de rocha, com remadores e remadoras a bordo.",
      "O São Miguel com uma companha mista na 1.ª CNSC Open Regatta.",
    ),
    resumo:
      "A 27 de junho de 2026, no ano dos 25 anos do Clube, a baía de Santa Cruz encheu-se de gente para a 1.ª CNSC Open Regatta: uma tarde aberta a todos, de inscrição gratuita, para remar e velejar nos botes do Clube.",
    corpo: [
      {
        tipo: "citacao",
        texto:
          "Somos um povo de botes e de mar. Venhas de onde vieres, daqui, da ilha ou de fora, há lugar para ti.",
      },
      "Era este o convite, e foi assim que aconteceu. Praticantes, iniciados e visitantes formaram companhas à maneira das companhas baleeiras, com um oficial e seis tripulantes; no remo, as companhas eram obrigatoriamente mistas, com três remadores e três remadoras. Para muitos foi a primeira vez com um remo na mão.",
      { tipo: "titulo", texto: "O dia" },
      {
        tipo: "tabela",
        cabecalho: ["Hora", "Programa"],
        linhas: [
          ["14h30", "Receção e briefing de segurança"],
          ["15h00", "Provas de remo, em companhas mistas"],
          ["17h00", "Provas de vela"],
          ["19h00", "Convívio no porto"],
        ],
      },
      "Todos os participantes tiveram colete e embarcação de apoio e ficaram cobertos por seguro de acidentes pessoais. No fim, fechámos o dia juntos, no convívio do porto, entre quem já tem muitos anos de bote e quem acabava de chegar.",
      {
        tipo: "citacao",
        texto:
          "No bote não se transmite apenas uma técnica: passam-se valores, reúne-se a comunidade e diz-se, com autenticidade, aquilo que somos.",
      },
      {
        tipo: "galeria",
        imagens: [
          foto(
            openPrimeiraVez,
            "Gente sentada aos remos num bote, vista de perto, com o oficial de pé à popa.",
            "A primeira vez ao remo, com quem sabe ao lado.",
          ),
          foto(
            openSantaCruz,
            "As casas brancas de Santa Cruz das Ribeiras por cima do cais, vistas do mar.",
            "Santa Cruz das Ribeiras, vista do bote.",
          ),
          foto(
            openOficial,
            "Bote a remos junto à rocha, com o oficial de pé à popa.",
            "Prova de remo, oficial em pé à popa.",
          ),
          foto(
            openTardeDeMar,
            "Três pessoas num bote de interior cor-de-rosa, com um veleiro ao fundo.",
            "Uma tarde de mar para todos.",
          ),
        ],
      },
      { tipo: "titulo", texto: "Para repetir" },
      {
        tipo: "imagem",
        imagem: foto(
          openMariaDaBoaViagem,
          "O bote Maria da Boa Viagem, com a matrícula LP-53-B à proa, e a companha a bordo.",
          "O Maria da Boa Viagem na baía de Santa Cruz.",
        ),
      },
      "É um dia que queremos voltar a fazer. Para 2027, o Clube prevê encontros Porto Aberto de junho a setembro e uma nova Open Regatta, com os botes ao dispor de quem quiser experimentar. As datas serão anunciadas aqui.",
      apoioDoMunicipio,
    ],
  },
  // A notícia de 6 de julho, com o texto corrigido: quem cede o kit é a
  // Associação Cultural Terra Baleeira, não o Município. Fica aqui para
  // tomar o lugar do documento do Drive com o mesmo título, que tem o erro.
  {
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
      "No Open Day de 27 de junho já houve sessões de formação com o CAFRE Esperança, cedido pelo Município.",
    ],
    autor: "Direção do CNSC",
  },
  // Toma o lugar do documento do Drive que lhe chamava «a última prova do
  // campeonato»: a Direção diz que não foi a última. É a 8.ª do calendário
  // da Associação (Campeonato APDIP 2026), e é só isso que aqui se afirma.
  {
    imagem: "pescaEmProvaCanal",
    titulo: "Pesca desportiva: a 8.ª prova do campeonato foi em Santa Cruz",
    data: "2026-09-20",
    categoria: "Pesca",
    substitui: [
      "pesca-desportiva-a-ultima-prova-do-campeonato-foi-em-santa-cruz",
    ],
    resumo:
      "O clube organizou no Porto de Santa Cruz a 8.ª prova do campeonato da Associação de Pesca Desportiva da Ilha do Pico.",
    corpo: [
      "A 20 de setembro, o clube organizou no Porto de Santa Cruz a 8.ª prova do campeonato da Associação de Pesca Desportiva da Ilha do Pico. A prova foi aberta à comunidade, com pesagem, almoço convívio e entrega de taças.",
      "O calendário de 2026 teve oito provas, cada uma organizada por um clube: as Lajes do Pico abriram a 12 de abril, seguiram-se São João, o Cais do Galego, o Cais do Mourato e a ilha do Faial, e Santa Cruz das Ribeiras recebeu a oitava.",
      "O clube é filiado na Federação Portuguesa de Pesca Desportiva e teve 11 pescadores inscritos em 2026. Além do campeonato da ilha, esteve no Festival de Julho, na Calheta de São Jorge, e em novembro foi a Santa Maria.",
      "Para 2027 o objetivo é estar em todas as provas do campeonato e ter mais pescadores inscritos. Quem se quiser juntar pode falar com o clube.",
    ],
    autor: "Direção do CNSC",
  },
  // Este texto é também a página História (`/o-clube/historia`).
  {
    titulo:
      "25 Anos do Clube Náutico de Santa Cruz: um legado de mar, memória e futuro",
    data: "2026-06-07",
    categoria: "Clube",
    autor: "Mário Tomé, sócio fundador do Clube Náutico de Santa Cruz",
    resumo:
      "Celebrar os 25 anos do Clube Náutico de Santa Cruz é assinalar um percurso de dedicação, perseverança e profundo respeito pela identidade marítima da ilha do Pico e dos Açores. Ao longo deste quarto de século, o Clube soube afirmar-se como uma instituição de referência na preservação, valorização e transmissão de um património que faz parte da alma do nosso povo: o património baleeiro.",
    corpo: [
      "Nesta data comemorativa, é justo recordar aqueles que, vindos do tempo das armações baleeiras e dos botes que rasgavam a baía das Ribeiras, compreenderam a importância de não deixar perder os conhecimentos, as técnicas e as tradições ligadas à baleação açoriana. Homens que fizeram da sua experiência um legado para as novas gerações e que ajudaram a transformar um passado de trabalho duro e de sobrevivência num futuro dedicado à náutica de recreio, à cultura marítima e ao desporto.",
      "Entre esses nomes destacam-se João Batista Medina, Manuel Homem da Silva, Manuel Hildebrando Tavares e Rui Fernando Azevedo Costa, figuras que colocaram o seu saber ao serviço da comunidade. Foram eles, entre muitos outros, que transmitiram aos mais jovens os conhecimentos da palamenta dos botes baleeiros, a sua funcionalidade, a arte da navegação à vela e a compreensão de cada peça e de cada manobra que fazem do bote baleeiro açoriano uma embarcação única no mundo. Graças ao seu empenho, muito do conhecimento acumulado ao longo de gerações não se perdeu e continua hoje vivo nas regatas, nos treinos e nas atividades promovidas pelo Clube.",
      "Importa igualmente prestar homenagem aos antigos sócios das armações baleeiras que, num gesto de rara generosidade e elevado sentido comunitário, decidiram doar ao Clube Náutico de Santa Cruz as suas quotas da sociedade. Um ato nobre e singular que permitiu reforçar a ligação entre o passado baleeiro e o futuro da instituição. O seu contributo material e simbólico constitui uma marca indelével da história do Clube, razão pela qual merecidamente foram distinguidos como sócios de mérito, perpetuando um exemplo de desprendimento e devoção à causa coletiva.",
      "A celebração deste percurso não ficaria completa sem uma palavra de profundo reconhecimento aos sócios fundadores que acreditaram na criação de uma instituição capaz de preservar a herança marítima e baleeira de Santa Cruz do Pico. Entre eles, merece especial destaque o Padre Luciano Oliveira, cuja visão, dedicação e capacidade mobilizadora foram determinantes para congregar vontades e transformar uma ideia num projeto ao serviço da comunidade. É igualmente de inteira justiça recordar a primeira Comissão Instaladora do Clube Náutico de Santa Cruz, presidida por Mário Tomé, tendo como vice-presidentes Manuel Hildebrando Tavares e Fernando Goulart. A estes dirigentes coube a difícil e exigente tarefa de lançar as bases da instituição, reunir apoios, definir objetivos e criar as condições para que o Clube pudesse afirmar-se e crescer. O seu empenho, espírito de missão e dedicação desinteressada constituem parte fundamental da história destes 25 anos e um exemplo inspirador para todos quantos continuaram a construir esta obra coletiva.",
      "Estes 25 anos são também uma oportunidade para reconhecer o papel desempenhado pelos diferentes Governos Regionais que, ao longo das últimas décadas, compreenderam a importância estratégica da recuperação do património baleeiro açoriano. Um compromisso que foi além da recuperação física de embarcações, casas de botes e infraestruturas históricas. Houve igualmente a visão de preservar a própria figura do bote baleeiro açoriano, promovendo a sua utilização, a sua presença nas regatas e a sua afirmação como símbolo maior da cultura marítima dos Açores.",
      "Essa aposta permitiu que o bote baleeiro deixasse de ser apenas uma relíquia do passado para se transformar num embaixador vivo da nossa história, da nossa capacidade de adaptação e da relação secular dos açorianos com o mar. Hoje, graças ao trabalho conjunto das instituições, das comunidades e dos homens do mar, este património continua a inspirar novas gerações, mantendo viva a memória de quem enfrentou “os mares” em tempos difíceis e transmitindo valores de coragem, solidariedade e resistência.",
      "Ao celebrar os seus 25 anos, o Clube Náutico de Santa Cruz celebra também todos aqueles que contribuíram para esta caminhada, aos seus fundadores, dirigentes, atletas, sócios e demais colaboradores. Entre estes, é de inteira justiça destacar o papel desempenhado pelos presidentes e as suas equipas que, ao longo dos anos, assumiram a responsabilidade de liderar os destinos da instituição, colocando sempre o interesse do Clube e da comunidade marítima em primeiro lugar. Merecem, por isso, um reconhecimento especial Mário Tomé, Manuel Hildebrando Tavares, Rui Costa, Carlos Costa e o atual Presidente, Rodrigo Quadros, exemplos de dedicação, espírito de missão e compromisso com o desenvolvimento do Clube Náutico de Santa Cruz. Em diferentes momentos da sua história, cada um deles contribuiu, com visão, trabalho e perseverança, para reforçar a capacidade organizativa do Clube, promover a prática dos desportos náuticos, preservar o património baleeiro Ribeirense e afirmar a instituição como uma referência na ilha do Pico e nos Açores.",
      "Que este aniversário seja, por isso, um momento de gratidão e reconhecimento, mas também de renovado compromisso com a defesa da nossa identidade marítima. Porque preservar o bote baleeiro açoriano, as suas tradições e o conhecimento dos homens que o navegaram é preservar uma parte essencial da história da freguesia das Ribeiras, da Ilha do Pico, dos Açores e daquilo que somos como povo. Hoje, como há 25 anos, o Clube Náutico de Santa Cruz continua a cumprir essa missão com orgulho, dignidade e sentido de responsabilidade perante as gerações que hão de vir.",
    ],
  },
];

/** O texto dos 25 anos, de Mário Tomé: é ele que abre a página História. */
export const artigoDaHistoria = artigosDoClube.find((a) =>
  a.titulo.startsWith("25 Anos do Clube"),
)!;
