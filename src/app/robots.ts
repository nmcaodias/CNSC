import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/clube";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Só o que não é conteúdo. As fotografias das notícias são servidas
      // por /api/drive/foto e /api/drive/imagem e têm de poder ser lidas:
      // é delas que o WhatsApp e o Facebook tiram a imagem da partilha.
      disallow: ["/api/adesao", "/api/drive/atualizar"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
