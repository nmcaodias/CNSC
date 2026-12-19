/**
 * Dados institucionais do clube.
 *
 * Os valores vêm do site anterior do clube. Os poucos que continuam por
 * confirmar estão marcados com `A CONFIRMAR` — substitua-os antes de publicar.
 * Este ficheiro é a única fonte de verdade: alterar aqui reflete-se em todo
 * o site.
 */

export const clube = {
  nome: "Clube Náutico de Santa Cruz das Ribeiras",
  nomeCurto: "CNSC",
  fundacao: "7 de junho de 2001",
  anoFundacao: 2001,
  lema: "Da herança baleeira à competição e à formação",

  localidade: "Santa Cruz das Ribeiras",
  freguesia: "Ribeiras",
  concelho: "Lajes do Pico",
  ilha: "Pico",
  regiao: "Açores",

  morada: {
    linha1: "Cima da Ponte",
    codigoPostal: "9930-309",
    localidade: "Santa Cruz, Lajes do Pico",
    pais: "Portugal",
  },

  // Um endereço só. Os endereços por área do site anterior (sócios,
  // tesouraria, eventos, pesca, regatas, presidência) deixaram de funcionar:
  // não os volte a pôr sem confirmar que alguém os lê.
  contactos: {
    email: "geral@clubenauticosantacruz.pt",
    telefone: "A CONFIRMAR",
  },

  identificacao: {
    nif: "512 060 231", // NIPC da associação
    // Conta à ordem no Crédito Agrícola (Lajes do Pico), a única forma de
    // pagamento das quotas e da adesão.
    iban: "PT50 0045 8067 4030 6657 3625 2",
    bic: "CCCMPTPL",
    banco: "Crédito Agrícola",
    titular: "Clube Náutico de Santa Cruz",
  },

  redes: {
    instagram: "https://www.instagram.com/clubenauticodesantacruz/",
    facebook: "https://www.facebook.com/clubenauticosantacruz",
  },

  /**
   * Coordenadas aproximadas de Santa Cruz das Ribeiras (código postal
   * 9930-309). ⚠️ A CONFIRMAR: ajustar ao ponto exato de Cima da Ponte.
   */
  coordenadas: { lat: 38.406, lng: -28.1897 },
} as const;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * LOGÓTIPO
 *
 * O emblema original do clube, em `public/logo.png`. É ele que aparece no
 * cabeçalho e no rodapé. Para o trocar, substitua esse ficheiro (quadrado,
 * fundo transparente) ou ponha outro em `public/` e escreva aqui o caminho.
 *
 * O ícone do separador do browser é à parte: `src/app/icon.png`.
 */
export const logoFicheiro = "/logo.png";

export type LigacaoMenu = { href: string; label: string };
export type ItemMenu =
  | LigacaoMenu
  | { label: string; filhos: readonly LigacaoMenu[] };

/** Menu do cabeçalho. Um item com `filhos` abre um submenu. */
export const navegacao: readonly ItemMenu[] = [
  {
    label: "O Clube",
    filhos: [
      { href: "/o-clube", label: "Quem somos" },
      { href: "/o-clube/historia", label: "História" },
      { href: "/servicos", label: "Serviços" },
      { href: "/galeria", label: "Galeria" },
    ],
  },
  { href: "/atividades", label: "Atividades" },
  {
    label: "Competição",
    filhos: [
      { href: "/competicao/regatas", label: "Regatas" },
      { href: "/competicao/pesca", label: "Pesca" },
    ],
  },
  { href: "/socios", label: "Sócios" },
  { href: "/noticias", label: "Notícias" },
  { href: "/transparencia", label: "Transparência" },
  { href: "/contactos", label: "Contactos" },
];

/** Todas as ligações do menu, sem submenus: é a lista do rodapé. */
export const ligacoesMenu: readonly LigacaoMenu[] = navegacao.flatMap((i) =>
  "filhos" in i ? i.filhos : [i],
);

/**
 * Entidades que apoiam o clube, na faixa "Com o apoio de" do rodapé.
 * Cada logótipo tem duas versões de fundo transparente, em `public/apoios/`:
 * `-claro` (tinta escura, para o tema claro) e `-escuro` (branco, para o
 * tema escuro). Sem `logo`, aparece o nome por extenso, com o serviço
 * (`detalhe`) por baixo; com `logo`, o `detalhe` entra no texto alternativo.
 */
export type Apoio = {
  nome: string;
  detalhe?: string;
  logo?: { claro: string; escuro: string; largura: number; altura: number };
};

export const apoios: readonly Apoio[] = [
  // Apoio à Salvaguarda do Património Baleeiro: obras nos botes e formação.
  // O logótipo é o da Cultura do Governo dos Açores, enviado pela Direção.
  {
    nome: "Governo dos Açores",
    detalhe: "Direção Regional da Cultura",
    logo: {
      claro: "/apoios/governo-dos-acores-cultura-claro.png",
      escuro: "/apoios/governo-dos-acores-cultura-escuro.png",
      largura: 532,
      altura: 156,
    },
  },
  {
    nome: "Município das Lajes do Pico",
    logo: {
      claro: "/apoios/municipio-lajes-do-pico-claro.png",
      escuro: "/apoios/municipio-lajes-do-pico-escuro.png",
      largura: 224,
      altura: 105,
    },
  },
  {
    nome: "Junta de Freguesia das Ribeiras",
    logo: {
      claro: "/apoios/junta-de-freguesia-das-ribeiras-claro.png",
      escuro: "/apoios/junta-de-freguesia-das-ribeiras-escuro.png",
      largura: 272,
      altura: 105,
    },
  },
];
