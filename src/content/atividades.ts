/**
 * Atividades desportivas e formativas do clube.
 * ⚠️ PREENCHER: horários, treinadores e épocas são exemplos a validar.
 */

export type Atividade = {
  slug: string;
  nome: string;
  resumo: string;
  descricao: string;
  epoca: string;
  horario: string;
  idades: string;
  icone: "bote" | "remo" | "caiaque" | "natacao" | "mergulho" | "escola";
};

export const atividades: readonly Atividade[] = [
  {
    slug: "botes-baleeiros",
    nome: "Vela de botes baleeiros",
    resumo:
      "A modalidade que nos define: botes à vela latina, herdados da época baleeira, hoje em regata.",
    descricao:
      "Os botes baleeiros deixaram a caça para trás e ganharam uma segunda vida na competição. O clube mantém e arma a sua frota, prepara as tripulações e representa Santa Cruz das Ribeiras nas regatas regionais do circuito açoriano. Treina-se a leitura do vento, a manobra de vela latina e o trabalho coordenado a bordo — não há posição dispensável num bote.",
    epoca: "Abril a setembro, com preparação a partir de fevereiro",
    horario: "Sábados às 09h00 e quartas às 18h00",
    idades: "Maiores de 14 anos",
    icone: "bote",
  },
  {
    slug: "remo",
    nome: "Remo de botes",
    resumo:
      "Força, cadência e silêncio. O remo é a escola mais exigente e a mais honesta.",
    descricao:
      "As provas de remo de botes baleeiros percorrem distâncias curtas a um ritmo que não perdoa falhas de sincronia. Os treinos combinam trabalho na baía, preparação física em terra e muita repetição de técnica de pá. É também a porta de entrada mais comum para quem quer chegar depois à vela.",
    epoca: "Todo o ano, com pico de maio a agosto",
    horario: "Terças e quintas às 18h30",
    idades: "Maiores de 14 anos",
    icone: "remo",
  },
  {
    slug: "canoagem",
    nome: "Canoagem e caiaque de mar",
    resumo:
      "Da baía abrigada às falésias da costa sul, com o canal do Faial sempre à vista.",
    descricao:
      "Saídas guiadas em caiaque de mar ao longo da costa das Ribeiras, com paragens nas piscinas naturais e nas grutas acessíveis em dias de pouca ondulação. Para quem está a começar, há sessões de iniciação na zona abrigada do porto, com material e colete fornecidos pelo clube.",
    epoca: "Maio a outubro",
    horario: "Sábados às 10h00 e domingos às 10h00 (marcação prévia)",
    idades: "Maiores de 10 anos, com adulto acompanhante até aos 14",
    icone: "caiaque",
  },
  {
    slug: "natacao-mar-aberto",
    nome: "Natação em mar aberto",
    resumo:
      "Travessias e treinos de águas abertas, com apoio de embarcação e boia de segurança.",
    descricao:
      "Grupo de treino de águas abertas com percursos balizados entre o porto e a ponta das Ribeiras. Todas as sessões têm acompanhamento de embarcação de apoio e uso obrigatório de boia de arrasto. Durante o verão, o clube organiza uma travessia aberta à comunidade.",
    epoca: "Junho a setembro",
    horario: "Domingos às 09h00",
    idades: "Maiores de 16 anos, com atestado médico",
    icone: "natacao",
  },
  {
    slug: "mergulho",
    nome: "Mergulho e apneia",
    resumo:
      "Fundos vulcânicos, arcos de basalto e uma visibilidade que surpreende quem chega de fora.",
    descricao:
      "Saídas de mergulho em apneia e sessões de observação dos fundos próximos, em parceria com operadores certificados da ilha. O clube organiza a logística, o transporte de equipamento e o briefing de segurança. Não ministramos certificação — quem quiser progredir é encaminhado para escolas credenciadas.",
    epoca: "Junho a outubro",
    horario: "Saídas pontuais, anunciadas com uma semana de antecedência",
    idades: "Maiores de 16 anos",
    icone: "mergulho",
  },
  {
    slug: "escola-de-mar",
    nome: "Escola de Mar",
    resumo:
      "Aprender o mar antes de o enfrentar: segurança, nós, marés e respeito pela costa.",
    descricao:
      "Programa de formação para crianças e jovens da freguesia e das escolas do concelho. Cobre noções de segurança aquática, nós e cabos, leitura de marés e previsões, história baleeira local e primeiros contactos com o remo. Funciona em módulos curtos, articulados com o calendário escolar.",
    epoca: "Setembro a junho, em módulos",
    horario: "Sábados às 10h30",
    idades: "Dos 8 aos 14 anos",
    icone: "escola",
  },
] as const;

export const calendario = [
  {
    mes: "Fevereiro",
    titulo: "Arranque da preparação",
    detalhe: "Revisão da frota, armação dos botes e início dos treinos em terra.",
  },
  {
    mes: "Abril",
    titulo: "Primeira regata da época",
    detalhe: "Prova de abertura do circuito regional de botes baleeiros.",
  },
  {
    mes: "Junho",
    titulo: "Travessia de Santa Cruz",
    detalhe: "Prova de natação em mar aberto aberta à comunidade.",
  },
  {
    mes: "Agosto",
    titulo: "Festas de Santa Cruz das Ribeiras",
    detalhe: "Regata de honra, demonstrações e dia aberto na Casa dos Botes.",
  },
  {
    mes: "Setembro",
    titulo: "Encerramento da época",
    detalhe: "Última prova do circuito e entrega de prémios aos atletas.",
  },
  {
    mes: "Novembro",
    titulo: "Assembleia Geral",
    detalhe: "Aprovação do plano de atividades e do orçamento do ano seguinte.",
  },
] as const;
