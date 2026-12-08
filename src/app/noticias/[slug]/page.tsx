import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { noticias, noticiaPorSlug, noticiasOrdenadas } from "@/content/noticias";
import { formatarData } from "@/lib/format";
import { Section } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return noticias.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const noticia = noticiaPorSlug(slug);
  if (!noticia) return { title: "Notícia não encontrada" };

  return {
    title: noticia.titulo,
    description: noticia.resumo,
    alternates: { canonical: `/noticias/${noticia.slug}` },
    openGraph: {
      type: "article",
      title: noticia.titulo,
      description: noticia.resumo,
      publishedTime: noticia.data,
    },
  };
}

export default async function NoticiaPagina({ params }: Props) {
  const { slug } = await params;
  const noticia = noticiaPorSlug(slug);
  if (!noticia) notFound();

  const outras = noticiasOrdenadas
    .filter((n) => n.slug !== noticia.slug)
    .slice(0, 3);

  return (
    <>
      <div className="border-b border-mar-900/10 bg-mar-950">
        <div className="container-page py-14 sm:py-20">
          <nav aria-label="Migalhas" className="text-sm">
            <Link
              href="/noticias"
              className="text-mar-200 underline-offset-4 hover:text-white hover:underline"
            >
              ← Todas as notícias
            </Link>
          </nav>
          <div className="mt-6 flex items-center gap-3 text-xs">
            <span className="rounded-full bg-white/10 px-2.5 py-1 font-semibold text-coral-200">
              {noticia.categoria}
            </span>
            <time dateTime={noticia.data} className="text-mar-200">
              {formatarData(noticia.data)}
            </time>
          </div>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold text-white sm:text-5xl">
            {noticia.titulo}
          </h1>
          {noticia.autor && (
            <p className="mt-5 text-sm text-mar-200">Por {noticia.autor}</p>
          )}
        </div>
      </div>

      <Section>
        <article className="mx-auto max-w-2xl">
          <p className="text-xl leading-relaxed font-medium text-basalto-900">
            {noticia.resumo}
          </p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-basalto-800">
            {noticia.corpo.map((paragrafo, i) => (
              <p key={i}>{paragrafo}</p>
            ))}
          </div>
        </article>
      </Section>

      {outras.length > 0 && (
        <div className="bg-areia-50">
          <Section>
            <h2 className="text-2xl font-semibold text-mar-900">
              Outras notícias
            </h2>
            <ul className="mt-8 grid gap-8 sm:grid-cols-3">
              {outras.map((n) => (
                <li key={n.slug}>
                  <article>
                    <time
                      dateTime={n.data}
                      className="text-xs text-basalto-600"
                    >
                      {formatarData(n.data)}
                    </time>
                    <h3 className="mt-2 font-display text-lg font-semibold text-mar-900">
                      <Link
                        href={`/noticias/${n.slug}`}
                        className="underline-offset-4 hover:underline"
                      >
                        {n.titulo}
                      </Link>
                    </h3>
                  </article>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      )}
    </>
  );
}
