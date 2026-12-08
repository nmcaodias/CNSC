import type { Metadata } from "next";
import Link from "next/link";
import { noticiasOrdenadas } from "@/content/noticias";
import { formatarData } from "@/lib/format";
import { Aviso, PageHeader, Section } from "@/components/ui";
import { Foto } from "@/components/foto";
import { fotos } from "@/content/fotos";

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
          <code className="font-mono text-xs">src/content/noticias.ts</code>.
        </Aviso>

        {/* Destaque */}
        <article className="mt-14 border-b border-tinta-200 pb-14">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="rotulo">{destaque.categoria}</span>
            <time dateTime={destaque.data} className="numeral">
              {formatarData(destaque.data)}
            </time>
          </div>
          <h2 className="mt-6 max-w-4xl text-3xl leading-[1.1] sm:text-5xl">
            <Link
              href={`/noticias/${destaque.slug}`}
              className="transition-colors hover:text-mar-600"
            >
              {destaque.titulo}
            </Link>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-tinta-700">
            {destaque.resumo}
          </p>
          {destaque.imagem && (
            <Link
              href={`/noticias/${destaque.slug}`}
              className="mt-8 block"
              tabIndex={-1}
              aria-hidden="true"
            >
              <Foto
                foto={fotos[destaque.imagem]}
                proporcao="larga"
                sizes="(min-width: 1280px) 76rem, 100vw"
              />
            </Link>
          )}
        </article>

        {/* Arquivo */}
        <ul className="divide-y divide-tinta-200">
          {restantes.map((n) => (
            <li key={n.slug}>
              <Link
                href={`/noticias/${n.slug}`}
                className="group grid gap-3 py-8 sm:grid-cols-[11rem_1fr_11rem] sm:gap-10"
              >
                <div className="flex flex-col gap-1">
                  <time dateTime={n.data} className="numeral">
                    {formatarData(n.data)}
                  </time>
                  <span className="rotulo">{n.categoria}</span>
                </div>
                <div>
                  <h2 className="text-xl font-medium tracking-tight text-tinta-950 transition-colors group-hover:text-mar-600 sm:text-2xl">
                    {n.titulo}
                  </h2>
                  <p className="mt-2 max-w-2xl leading-relaxed text-tinta-500">
                    {n.resumo}
                  </p>
                </div>
                {n.imagem ? (
                  <Foto
                    foto={fotos[n.imagem]}
                    proporcao="cartao"
                    sizes="11rem"
                    className="hidden sm:block"
                  />
                ) : (
                  <span aria-hidden="true" className="hidden sm:block" />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
