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
    linha1: "Largo do Ramal",
    linha2: "Santa Cruz das Ribeiras",
    codigoPostal: "9930-309",
    localidade: "Lajes do Pico",
    pais: "Portugal",
  },

  contactos: {
    email: "geral@clubenauticosantacruz.pt",
    emailSocios: "socios@clubenauticosantacruz.pt",
    emailPresidente: "presidente@clubenauticosantacruz.pt",
    telefone: "A CONFIRMAR",
  },

  /** Endereços por área, como no site anterior. */
  departamentos: [
    { nome: "Tesouraria", email: "tesouraria@clubenauticosantacruz.pt" },
    { nome: "Eventos", email: "eventos@clubenauticosantacruz.pt" },
    { nome: "Pesca", email: "pesca@clubenauticosantacruz.pt" },
    { nome: "Regatas", email: "regatas@clubenauticosantacruz.pt" },
  ],

  identificacao: {
    nif: "A CONFIRMAR", // NIPC da associação
    iban: "A CONFIRMAR", // ex.: "PT50 0000 0000 0000 0000 0000 0"
  },

  redes: {
    instagram: "https://www.instagram.com/clubenauticodesantacruz/",
    facebook: "", // A CONFIRMAR — deixar vazio esconde o link
  },

  /**
   * Coordenadas aproximadas de Santa Cruz das Ribeiras (código postal
   * 9930-309). ⚠️ A CONFIRMAR: ajustar ao ponto exato do Largo do Ramal.
   */
  coordenadas: { lat: 38.406, lng: -28.1897 },
} as const;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * LOGÓTIPO
 *
 * Enquanto for `null`, o site usa o emblema desenhado em SVG
 * (`src/components/logo.tsx`), que é um redesenho, não o original.
 *
 * Para usar o ficheiro verdadeiro do clube: ponha-o em `public/` (por
 * exemplo `public/logo.png`, ou `.svg`, que é melhor) e escreva aqui o
 * caminho, com barra à frente:
 *
 *   export const logoFicheiro = "/logo.png";
 *
 * O cabeçalho, o rodapé e o resto do site passam a mostrá-lo. O ficheiro
 * deve ter fundo transparente e ser quadrado.
 */
export const logoFicheiro: string | null = null;

export const navegacao = [
  { href: "/o-clube", label: "O Clube" },
  { href: "/atividades", label: "Atividades" },
  { href: "/servicos", label: "Serviços" },
  { href: "/socios", label: "Sócios" },
  { href: "/galeria", label: "Galeria" },
  { href: "/noticias", label: "Notícias" },
  { href: "/contactos", label: "Contactos" },
] as const;
