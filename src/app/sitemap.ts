import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/clube";
import { obterNoticias } from "@/lib/noticias";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const agora = new Date();
  const { noticias } = await obterNoticias();

  const paginas = [
    { url: "", priority: 1 },
    { url: "/o-clube", priority: 0.8 },
    { url: "/o-clube/historia", priority: 0.6 },
    { url: "/apoiar", priority: 0.6 },
    { url: "/atividades", priority: 0.8 },
    { url: "/competicao/regatas", priority: 0.8 },
    { url: "/competicao/pesca", priority: 0.6 },
    { url: "/servicos", priority: 0.7 },
    { url: "/socios", priority: 0.9 },
    { url: "/socios/adesao", priority: 0.9 },
    { url: "/socios/quotas", priority: 0.8 },
    { url: "/galeria", priority: 0.6 },
    { url: "/noticias", priority: 0.7 },
    { url: "/contactos", priority: 0.7 },
    { url: "/transparencia", priority: 0.6 },
    { url: "/transparencia/relatorios", priority: 0.5 },
    { url: "/transparencia/documentos", priority: 0.5 },
    { url: "/privacidade", priority: 0.3 },
    { url: "/creditos", priority: 0.2 },
  ];

  return [
    ...paginas.map((p) => ({
      url: `${SITE_URL}${p.url}`,
      lastModified: agora,
      changeFrequency: "monthly" as const,
      priority: p.priority,
    })),
    ...noticias.map((n) => ({
      url: `${SITE_URL}/noticias/${n.slug}`,
      lastModified: new Date(`${n.data}T12:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
