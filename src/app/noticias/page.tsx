import type { Metadata } from "next";
import Link from "next/link";
import { noticiasOrdenadas } from "@/content/noticias";
import { formatarData } from "@/lib/format";
import { Aviso, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Notícias",
  description:
    "Resultados de regatas, avisos aos sócios, convocatórias e novidades do Clube Náutico de Santa Cruz das Ribeiras.",
  alternates: { canonical: "/noticias" },
};

export default function Noticias() {
  const [destaque, ...restantes] = noticiasOrdenadas;

  return (
    <>
      <PageHeader
        sobretitulo="Notícias"
        titulo="O que vai acontecendo"
        descricao="Resultados das provas, avisos aos sócios e convocatórias para as Assembleias Gerais."
      />

      <Section>
        <Aviso tom="atencao" titulo="Conteúdo de demonstração">
          As notícias abaixo são exemplos para mostrar o aspeto da página.
          Substitua-as pelas notícias reais em{" "}
          <code className="rounded bg-white/60 px-1 py-0.5 text-xs">
            src/content/noticias.ts
          </code>
          .
        </Aviso>

        {/* Destaque */}
        <article className="mt-12 grid gap-8 border-b border-mar-900/10 pb-12 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <div className="flex items-center justify-center rounded-xl bg-mar-800 p-10">
            <p className="text-center font-display text-2xl leading-snug font-semibold text-white">
              {destaque.categoria}
            </p>
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-3 text-xs">
              <span className="rounded-full bg-coral-100 px-2.5 py-1 font-semibold text-coral-700">
                Mais recente
              </span>
              <time dateTime={destaque.data} className="text-basalto-600">
                {formatarData(destaque.data)}
              </time>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold text-mar-900">
              <Link
                href={`/noticias/${destaque.slug}`}
                className="underline-offset-4 hover:underline"
              >
                {destaque.titulo}
              </Link>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-basalto-700">
              {destaque.resumo}
            </p>
            <Link
              href={`/noticias/${destaque.slug}`}
              className="mt-6 self-start text-sm font-semibold text-coral-700 underline-offset-4 hover:underline"
            >
              Ler a notícia →
            </Link>
          </div>
        </article>

        {/* Arquivo */}
        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {restantes.map((n) => (
            <li key={n.slug}>
              <article className="flex h-full flex-col">
                <div className="flex items-center gap-3 text-xs">
                  <span className="rounded-full bg-mar-50 px-2.5 py-1 font-semibold text-mar-800">
                    {n.categoria}
                  </span>
                  <time dateTime={n.data} className="text-basalto-600">
                    {formatarData(n.data)}
                  </time>
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold text-mar-900">
                  <Link
                    href={`/noticias/${n.slug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {n.titulo}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-basalto-700">
                  {n.resumo}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
