import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/clube";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/pagamento/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
