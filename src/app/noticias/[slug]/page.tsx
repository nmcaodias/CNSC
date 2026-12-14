import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obterNoticia, obterNoticias } from "@/lib/noticias";
import { formatarData } from "@/lib/format";
import { Aviso, Section, Seta } from "@/components/ui";
import { CapaNoticia, CorpoNoticia, temCapa } from "@/components/noticia";

type Props = { params: Promise<{ slug: string }> };

// Tantas colunas quantas notícias houver, para não sobrar cinzento.
const colunas: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
};

// Notícias novas no Drive ganham página no primeiro pedido; as que já
// existem voltam a ser lidas de 10 em 10 minutos.
export const revalidate = 600;

export async function generateStaticParams() {
  const { noticias } = await obterNoticias();
  return noticias.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { noticia } = await obterNoticia(slug);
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
  const { noticia, noticias, demonstracao } = await obterNoticia(slug);
  if (!noticia) notFound();

  const outras = noticias.filter((n) => n.slug !== noticia.slug).slice(0, 3);

  return (
    <>
      <header className="border-b border-tinta-200">
        <div className="container-page pt-12 pb-14 sm:pt-16 sm:pb-20">
          <nav aria-label="Migalhas">
            <Link
              href="/noticias"
              className="text-[0.9375rem] font-medium text-tinta-500 transition-colors hover:text-tinta-950"
            >
              ← Todas as notícias
            </Link>
          </nav>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="rotulo">{noticia.categoria}</span>
            <time dateTime={noticia.data} className="numeral">
              {formatarData(noticia.data)}
            </time>
          </div>

          <h1 className="mt-6 max-w-4xl text-[2.25rem] leading-[1.05] sm:text-6xl">
            {noticia.titulo}
          </h1>

          {noticia.autor && (
            <p className="mt-7 text-[0.9375rem] text-tinta-500">
              Por {noticia.autor}
            </p>
          )}
        </div>
      </header>

      {temCapa(noticia) && (
        <div className="container-page pt-12">
          <CapaNoticia
            noticia={noticia}
            proporcao="larga"
            sizes="(min-width: 1280px) 76rem, 100vw"
            priority
          />
        </div>
      )}

      <Section>
        {demonstracao && (
          <div className="mb-10 max-w-[40rem]">
            <Aviso tom="atencao" titulo="Conteúdo de demonstração">
              Este texto é um exemplo, escrito à volta de factos reais do clube,
              para mostrar o aspeto de uma notícia. Vai ser substituído pela
              notícia verdadeira.
            </Aviso>
          </div>
        )}

        <article className="max-w-[40rem]">
          {noticia.resumo && (
            <p className="mb-8 text-xl leading-relaxed text-tinta-950">
              {noticia.resumo}
            </p>
          )}
          <CorpoNoticia corpo={noticia.corpo} />
        </article>
      </Section>

      {outras.length > 0 && (
        <Section className="border-t border-tinta-200 !pt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="rotulo">Outras notícias</h2>
            <Seta href="/noticias">Ver todas</Seta>
          </div>
          <ul
            className={`mt-8 grid gap-px bg-tinta-200 ${colunas[outras.length] ?? "sm:grid-cols-3"}`}
          >
            {outras.map((n) => (
              <li key={n.slug} className="bg-papel">
                <Link href={`/noticias/${n.slug}`} className="group block p-7">
                  <time dateTime={n.data} className="numeral">
                    {formatarData(n.data)}
                  </time>
                  <h3 className="mt-4 text-lg font-medium tracking-tight text-tinta-950 transition-colors group-hover:text-mar-600">
                    {n.titulo}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
