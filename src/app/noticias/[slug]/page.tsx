import type { Metadata } from "next";
import Link from "@/components/ligacao";
import { notFound } from "next/navigation";
import { obterNoticia, obterNoticias } from "@/lib/noticias";
import { formatarData } from "@/lib/format";
import { fotos } from "@/content/fotos";
import { clube, SITE_URL } from "@/content/clube";
import type { Noticia } from "@/content/noticias";
import { JsonLdNoticia } from "@/components/json-ld";
import { Section, Seta } from "@/components/ui";
import {
  CapaDeFundo,
  CapaNoticia,
  CorpoNoticia,
  temCapa,
} from "@/components/noticia";

type Props = { params: Promise<{ slug: string }> };

// Tantas colunas quantas notícias houver, para não sobrar cinzento.
const colunas: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
};

// Notícias novas no Drive ganham página no primeiro pedido; as que já
// existem voltam a ser lidas de hora a hora (ou logo, com /api/drive/atualizar).
export const revalidate = 3600;

export async function generateStaticParams() {
  const { noticias } = await obterNoticias();
  return noticias.map((n) => ({ slug: n.slug }));
}

/**
 * A fotografia de capa, para a partilha nas redes e para os motores de
 * busca. Sem capa, a notícia partilha-se com a imagem geral do site.
 *
 * Vai pelo otimizador de imagens do Next, a 1080 px de largura (tem de ser uma
 * das larguras aceites em next.config.ts, senão o otimizador recusa): uma
 * fotografia posta no Drive tal como saiu do telemóvel pesa vários MB, e
 * o WhatsApp não mostra pré-visualizações desse tamanho.
 */
const LARGURA_PARTILHA = 1080;

function imagemDePartilha(noticia: Noticia) {
  const capa = noticia.imagem
    ? {
        src: fotos[noticia.imagem].src.src,
        alt: fotos[noticia.imagem].alt,
        largura: fotos[noticia.imagem].src.width,
        altura: fotos[noticia.imagem].src.height,
      }
    : noticia.capa;
  if (!capa) return null;

  const largura = Math.min(LARGURA_PARTILHA, capa.largura);
  return {
    url:
      capa.largura > LARGURA_PARTILHA
        ? `/_next/image?url=${encodeURIComponent(capa.src)}&w=${LARGURA_PARTILHA}&q=75`
        : capa.src,
    width: largura,
    height: Math.round((capa.altura * largura) / capa.largura),
    alt: capa.alt,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { noticia } = await obterNoticia(slug);
  if (!noticia) return { title: "Notícia não encontrada" };
  const imagem = imagemDePartilha(noticia);

  return {
    title: noticia.titulo,
    description: noticia.resumo,
    alternates: { canonical: `/noticias/${noticia.slug}` },
    openGraph: {
      type: "article",
      title: noticia.titulo,
      description: noticia.resumo,
      publishedTime: noticia.data,
      url: `/noticias/${noticia.slug}`,
      locale: "pt_PT",
      siteName: clube.nome,
      images: [imagem ?? "/opengraph-image"],
    },
  };
}

export default async function NoticiaPagina({ params }: Props) {
  const { slug } = await params;
  const { noticia, noticias } = await obterNoticia(slug);
  if (!noticia) notFound();

  // As notícias vêm da mais recente para a mais antiga.
  const i = noticias.findIndex((n) => n.slug === noticia.slug);
  const maisRecente = noticias[i - 1];
  const maisAntiga = noticias[i + 1];
  const outras = noticias
    .filter((n) => ![noticia, maisRecente, maisAntiga].includes(n))
    .slice(0, 3);

  const comFoto = temCapa(noticia);
  const imagem = imagemDePartilha(noticia);
  const data = (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <span className={`rotulo ${comFoto ? "!text-white/75" : ""}`}>
        {noticia.categoria}
      </span>
      <time
        dateTime={noticia.data}
        className={`numeral ${comFoto ? "!text-white/75" : ""}`}
      >
        {formatarData(noticia.data)}
      </time>
    </div>
  );

  return (
    <>
      <JsonLdNoticia
        noticia={noticia}
        imagem={imagem ? new URL(imagem.url, SITE_URL).href : undefined}
      />
      {comFoto ? (
        /* Abertura com a fotografia de capa e o título por cima */
        <header className="relative isolate flex min-h-[34rem] items-end overflow-hidden bg-noite-950 text-white sm:min-h-[40rem] lg:min-h-[78vh]">
          <div className="absolute inset-0 -z-10">
            <CapaDeFundo noticia={noticia} sizes="100vw" />
            {/* Escurece o fundo onde está o texto, para se ler sempre. */}
            <div className="absolute inset-0 bg-gradient-to-t from-noite-950/90 via-noite-950/45 to-noite-950/10" />
          </div>
          <div className="container-page w-full pt-24 pb-12 sm:pb-16">
            <Link
              href="/noticias"
              className="text-[0.9375rem] font-medium text-white/75 transition-colors hover:text-white"
            >
              ← Todas as notícias
            </Link>
            <div className="mt-8">{data}</div>
            <h1 className="mt-5 max-w-4xl text-[2.25rem] leading-[1.05] text-white sm:text-6xl">
              {noticia.titulo}
            </h1>
            {noticia.autor && (
              <p className="mt-6 text-[0.9375rem] text-white/75">
                Por {noticia.autor}
              </p>
            )}
          </div>
        </header>
      ) : (
        <header className="border-b border-tinta-200">
          <div className="container-page pt-12 pb-14 sm:pt-16 sm:pb-20">
            <Link
              href="/noticias"
              className="text-[0.9375rem] font-medium text-tinta-500 transition-colors hover:text-tinta-950"
            >
              ← Todas as notícias
            </Link>
            <div className="mt-10">{data}</div>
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
      )}

      {/* O texto numa coluna centrada, à medida de uma leitura confortável */}
      <Section>
        <article className="mx-auto max-w-[42rem]">
          {noticia.capa?.legenda && (
            <p className="-mt-6 mb-10 border-b border-tinta-200 pb-5 text-[0.9375rem] leading-relaxed text-tinta-500 sm:-mt-10">
              {noticia.capa.legenda}
            </p>
          )}
          {noticia.resumo && (
            <p className="mb-10 text-[1.375rem] leading-[1.6] text-tinta-950 sm:text-2xl">
              {noticia.resumo}
            </p>
          )}
          <CorpoNoticia corpo={noticia.corpo} />
        </article>
      </Section>

      {/* Ler a seguir */}
      {(maisAntiga || maisRecente) && (
        <nav
          aria-label="Notícia anterior e seguinte"
          className="container-page"
        >
          <div className="grid border-t border-tinta-200 sm:grid-cols-2">
            {[
              { n: maisAntiga, rotulo: "← Anterior", lado: "" },
              {
                n: maisRecente,
                rotulo: "Seguinte →",
                lado: "sm:border-l sm:text-right",
              },
            ].map(({ n, rotulo, lado }) =>
              n ? (
                <Link
                  key={rotulo}
                  href={`/noticias/${n.slug}`}
                  className={`group border-tinta-200 py-10 first:border-b sm:py-12 sm:first:border-b-0 ${lado} ${lado ? "sm:pl-10" : "sm:pr-10"}`}
                >
                  <span className="rotulo">{rotulo}</span>
                  <span className="mt-3 block text-xl font-medium tracking-tight text-tinta-950 transition-colors group-hover:text-mar-600 sm:text-2xl">
                    {n.titulo}
                  </span>
                </Link>
              ) : (
                <span key={rotulo} aria-hidden="true" />
              ),
            )}
          </div>
        </nav>
      )}

      {outras.length > 0 && (
        <Section className="border-t border-tinta-200 !pt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="rotulo">Outras notícias</h2>
            <Seta href="/noticias">Ver todas</Seta>
          </div>
          <ul
            className={`mt-8 grid gap-10 sm:gap-8 ${colunas[outras.length] ?? "sm:grid-cols-3"}`}
          >
            {outras.map((n) => (
              <li key={n.slug}>
                <Link href={`/noticias/${n.slug}`} className="group block">
                  {temCapa(n) && (
                    <CapaNoticia
                      noticia={n}
                      proporcao="cartao"
                      sizes="(min-width: 640px) 24rem, 100vw"
                      className="mb-5"
                    />
                  )}
                  <time dateTime={n.data} className="numeral">
                    {formatarData(n.data)}
                  </time>
                  <h3 className="mt-3 text-lg font-medium tracking-tight text-tinta-950 transition-colors group-hover:text-mar-600">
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
