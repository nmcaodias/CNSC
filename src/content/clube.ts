/**
 * Dados institucionais do clube.
 *
 * ⚠️ PREENCHER: os campos marcados com `A CONFIRMAR` são valores de exemplo.
 * Substitua-os pelos dados reais do clube antes de publicar o site.
 * Este ficheiro é a única fonte de verdade — alterar aqui reflete-se em todo o site.
 */

export const clube = {
  nome: "Clube Náutico de Santa Cruz das Ribeiras",
  nomeCurto: "CNSC",
  fundacao: "A CONFIRMAR", // ex.: "1985"
  lema: "O mar é a nossa casa desde sempre",

  localidade: "Santa Cruz das Ribeiras",
  freguesia: "Ribeiras",
  concelho: "Lajes do Pico",
  ilha: "Pico",
  regiao: "Açores",

  morada: {
    linha1: "Casa dos Botes de Santa Cruz das Ribeiras", // A CONFIRMAR
    linha2: "Santa Cruz das Ribeiras",
    codigoPostal: "9930-407", // A CONFIRMAR
    localidade: "Lajes do Pico",
    pais: "Portugal",
  },

  contactos: {
    email: "geral@cnsantacruz.pt", // A CONFIRMAR
    emailSocios: "socios@cnsantacruz.pt", // A CONFIRMAR
    telefone: "+351 292 000 000", // A CONFIRMAR
    telefoneFormatado: "292 000 000", // A CONFIRMAR
  },

  identificacao: {
    nif: "A CONFIRMAR", // NIPC da associação
    iban: "A CONFIRMAR", // ex.: "PT50 0000 0000 0000 0000 0000 0"
  },

  redes: {
    facebook: "https://www.facebook.com/", // A CONFIRMAR
    instagram: "https://www.instagram.com/clubenauticodesantacruz/",
  },

  /**
   * Coordenadas aproximadas de Santa Cruz das Ribeiras, ilha do Pico.
   * Valor do código postal 9930-309, coincidente com o centro da freguesia
   * das Ribeiras. ⚠️ A CONFIRMAR: ajustar ao ponto exato da sede do clube.
   */
  coordenadas: { lat: 38.4060, lng: -28.1897 },

  horario: [
    { dias: "Segunda a sexta", horas: "17h00 – 20h00" },
    { dias: "Sábado", horas: "09h00 – 13h00" },
    { dias: "Domingo e feriados", horas: "Encerrado (salvo em dias de prova)" },
  ],
} as const;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const navegacao = [
  { href: "/o-clube", label: "O Clube" },
  { href: "/atividades", label: "Atividades" },
  { href: "/servicos", label: "Serviços" },
  { href: "/socios", label: "Sócios" },
  { href: "/noticias", label: "Notícias" },
  { href: "/contactos", label: "Contactos" },
] as const;
