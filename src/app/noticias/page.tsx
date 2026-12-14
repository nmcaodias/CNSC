import type { Metadata } from "next";
import Link from "next/link";
import { obterNoticias } from "@/lib/noticias";
import { formatarData } from "@/lib/format";
import { Aviso, PageHeader, Section } from "@/components/ui";
import { CapaNoticia, temCapa } from "@/components/noticia";

// As notícias vêm do Drive: a página volta a lê-lo de 10 em 10 minutos.
export const revalidate = 600;

export const metadata: Metadata = {
  title: "Notícias",
  description:
    "Resultados de regatas, avisos aos sócios, convocatórias e novidades do Clube Náutico de Santa Cruz das Ribeiras.",
  alternates: { canonical: "/noticias" },
};

export default async function Noticias() {
  const { noticias, demonstracao } = await obterNoticias();
  const [destaque, ...restantes] = noticias;

  return (
    <>
      <PageHeader
        sobretitulo="Notícias"
        titulo="O que vai acontecendo"
        descricao="Resultados das provas, avisos aos sócios e convocatórias para as Assembleias Gerais."
      />

      <Section>
        {demonstracao && (
          <div className="mb-14">
            <Aviso tom="atencao" titulo="Conteúdo de demonstração">
              As notícias abaixo são exemplos para mostrar o aspeto da página.
              Vão ser substituídas pelas notícias reais do clube.
            </Aviso>
          </div>
        )}

        {!destaque && (
          <p className="max-w-2xl text-lg leading-relaxed text-tinta-500">
            Ainda não há notícias publicadas. Volte em breve.
          </p>
        )}

        {/* Destaque */}
        {destaque && (
          <article className="border-b border-tinta-200 pb-14">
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
            {temCapa(destaque) && (
              <Link
                href={`/noticias/${destaque.slug}`}
                className="mt-8 block"
                tabIndex={-1}
                aria-hidden="true"
              >
                <CapaNoticia
                  noticia={destaque}
                  proporcao="larga"
                  sizes="(min-width: 1280px) 76rem, 100vw"
                />
              </Link>
            )}
          </article>
        )}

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
                {temCapa(n) ? (
                  <CapaNoticia
                    noticia={n}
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
