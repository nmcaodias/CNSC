import { clube, SITE_URL } from "@/content/clube";
import type { Noticia } from "@/content/noticias";

/**
 * Dados estruturados (schema.org) para os motores de busca: quem é o clube
 * e, em cada notícia, o que ela é. Não se vê na página.
 */

function JsonLd({ dados }: { dados: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // "<" escapado para o texto nunca poder fechar a etiqueta <script>.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(dados).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const idClube = `${SITE_URL}/#clube`;

/** Fundação por extenso → ISO. Muda só se `clube.fundacao` mudar. */
const FUNDACAO_ISO = "2001-06-07";

export function JsonLdClube() {
  const redes = Object.values(clube.redes).filter(Boolean);
  return (
    <JsonLd
      dados={{
        "@context": "https://schema.org",
        "@type": "SportsOrganization",
        "@id": idClube,
        name: clube.nome,
        alternateName: clube.nomeCurto,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
        image: `${SITE_URL}/opengraph-image`,
        slogan: clube.lema,
        foundingDate: FUNDACAO_ISO,
        email: clube.contactos.email,
        sport: ["Vela", "Remo", "Pesca desportiva"],
        address: {
          "@type": "PostalAddress",
          streetAddress: `${clube.morada.linha1}, ${clube.morada.linha2}`,
          postalCode: clube.morada.codigoPostal,
          addressLocality: clube.morada.localidade,
          addressRegion: clube.regiao,
          addressCountry: "PT",
        },
        ...(redes.length > 0 && { sameAs: redes }),
      }}
    />
  );
}

export function JsonLdNoticia({
  noticia,
  imagem,
}: {
  noticia: Noticia;
  /** Endereço absoluto da fotografia de capa, se a notícia a tiver. */
  imagem?: string;
}) {
  const url = `${SITE_URL}/noticias/${noticia.slug}`;
  return (
    <JsonLd
      dados={{
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: noticia.titulo,
        description: noticia.resumo,
        datePublished: noticia.data,
        inLanguage: "pt-PT",
        articleSection: noticia.categoria,
        url,
        mainEntityOfPage: url,
        ...(imagem && { image: [imagem] }),
        author: noticia.autor
          ? {
              // "Direção do CNSC" é o clube a assinar; um nome é uma pessoa.
              "@type": /dire[cç][aã]o|clube|cnsc/i.test(noticia.autor)
                ? "Organization"
                : "Person",
              name: noticia.autor,
            }
          : { "@id": idClube },
        publisher: { "@id": idClube },
      }}
    />
  );
}
