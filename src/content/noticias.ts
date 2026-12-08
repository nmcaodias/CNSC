/**
 * Notícias do clube.
 *
 * ⚠️ CONTEÚDO DE EXEMPLO: todas as notícias abaixo são fictícias e servem
 * apenas para demonstrar a página. Substitua-as por notícias reais antes
 * de publicar. Para acrescentar uma notícia, adicione um objeto a esta lista;
 * a página e o sitemap atualizam-se automaticamente.
 */

export type Noticia = {
  slug: string;
  titulo: string;
  data: string; // ISO (AAAA-MM-DD)
  categoria: "Competição" | "Clube" | "Formação" | "Comunidade";
  resumo: string;
  /** Corpo em parágrafos. */
  corpo: readonly string[];
  autor?: string;
};

export const noticias: readonly Noticia[] = [
  {
    slug: "exemplo-regata-encerramento-epoca",
    titulo: "Botes do clube fecham a época com pódio em Lajes do Pico",
    data: "2026-09-21",
    categoria: "Competição",
    resumo:
      "As tripulações de vela e de remo terminaram o circuito regional com dois segundos lugares e uma vitória na prova de honra.",
    corpo: [
      "A última jornada do circuito regional de botes baleeiros levou as nossas duas tripulações à baía das Lajes, num dia de vento irregular que obrigou a trocar de bordo mais vezes do que o habitual.",
      "Na vela, o bote do clube cortou a meta em segundo lugar, a menos de um minuto do vencedor. No remo, a tripulação principal confirmou o segundo lugar da classificação geral, resultado que repete o da época anterior.",
      "A prova de honra, disputada ao final da tarde, trouxe a melhor notícia do dia: primeira posição, com uma margem confortável sobre o segundo classificado.",
      "A direção agradece a todos os atletas, aos pais que asseguraram o transporte e aos sócios que acompanharam a comitiva. A preparação para a próxima época começa em fevereiro.",
    ],
    autor: "Direção do CNSC",
  },
  {
    slug: "exemplo-travessia-santa-cruz",
    titulo: "Travessia de Santa Cruz reuniu 84 nadadores",
    data: "2026-06-28",
    categoria: "Comunidade",
    resumo:
      "A prova de mar aberto juntou nadadores de todas as freguesias do concelho e, pela primeira vez, participantes vindos do Faial.",
    corpo: [
      "A edição deste ano da Travessia de Santa Cruz contou com 84 inscritos, o número mais alto desde que a prova passou a ser organizada pelo clube.",
      "O percurso de 1500 metros entre o porto e a ponta das Ribeiras foi cumprido por todos os participantes, com três embarcações de apoio a acompanhar o pelotão.",
      "A organização agradece à Junta de Freguesia das Ribeiras, aos Bombeiros Voluntários das Lajes do Pico e aos voluntários que asseguraram a segurança do percurso.",
    ],
    autor: "Direção do CNSC",
  },
  {
    slug: "exemplo-escola-de-mar-novo-modulo",
    titulo: "Escola de Mar abre inscrições para o módulo de outono",
    data: "2026-09-05",
    categoria: "Formação",
    resumo:
      "Vinte vagas para crianças dos 8 aos 14 anos, com sessões aos sábados de manhã a partir de outubro.",
    corpo: [
      "O módulo de outono da Escola de Mar arranca no primeiro sábado de outubro e decorre ao longo de oito sessões.",
      "O programa inclui segurança aquática, nós e cabos, leitura de marés e previsões meteorológicas, e uma sessão dedicada à história baleeira da freguesia, na Casa dos Botes.",
      "As inscrições fazem-se na sede do clube ou por email. A participação é gratuita para filhos de sócios com a quota em dia.",
    ],
    autor: "Coordenação da Escola de Mar",
  },
  {
    slug: "exemplo-obras-casa-dos-botes",
    titulo: "Casa dos Botes com cobertura e portas recuperadas",
    data: "2026-04-14",
    categoria: "Clube",
    resumo:
      "A intervenção devolveu estanquidade ao abrigo histórico e permite voltar a guardar os dois botes no interior durante o inverno.",
    corpo: [
      "A recuperação da cobertura e a substituição das portas da Casa dos Botes ficaram concluídas a tempo do arranque da época.",
      "A obra resolve as infiltrações que, nos últimos invernos, obrigavam a cobrir os botes com oleados e a deslocar material para a sede.",
      "A direção agradece o apoio institucional que tornou a intervenção possível e sublinha que o edifício é parte do património baleeiro da freguesia, não apenas uma garagem de embarcações.",
    ],
    autor: "Direção do CNSC",
  },
  {
    slug: "exemplo-assembleia-geral-ordinaria",
    titulo: "Convocatória: Assembleia Geral Ordinária",
    data: "2026-11-02",
    categoria: "Clube",
    resumo:
      "Reunião marcada para 29 de novembro, com apreciação do plano de atividades e do orçamento para o ano seguinte.",
    corpo: [
      "Nos termos dos estatutos, são convocados todos os sócios efetivos para a Assembleia Geral Ordinária, a realizar na sede do clube.",
      "Ordem de trabalhos: 1) apreciação e votação do plano de atividades e orçamento; 2) informações da direção sobre a época desportiva; 3) outros assuntos de interesse para o clube.",
      "Só podem votar os sócios efetivos com as quotas em dia. O pagamento pode ser regularizado na própria noite, antes do início dos trabalhos, ou online na área de sócios deste site.",
    ],
    autor: "Mesa da Assembleia Geral",
  },
] as const;

export const noticiasOrdenadas = [...noticias].sort((a, b) =>
  b.data.localeCompare(a.data),
);

export const noticiaPorSlug = (slug: string): Noticia | undefined =>
  noticias.find((n) => n.slug === slug);
