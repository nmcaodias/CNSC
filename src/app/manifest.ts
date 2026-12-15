import type { MetadataRoute } from "next";
import { clube } from "@/content/clube";

/**
 * Deixa "Adicionar ao ecrã principal" no telemóvel com o nome e o emblema
 * do clube, em vez de um atalho genérico do browser.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: clube.nome,
    short_name: clube.nomeCurto,
    description: `${clube.nome} — ${clube.concelho}, ilha do ${clube.ilha}, ${clube.regiao}.`,
    lang: "pt-PT",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/icone-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icone-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
