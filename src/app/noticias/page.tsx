import type { Metadata } from "next";
import Link from "@/components/ligacao";
import { obterNoticias } from "@/lib/noticias";
import { formatarData, formatarMes } from "@/lib/format";
import { PageHeader, Section } from "@/components/ui";
import { CapaNoticia, temCapa } from "@/components/noticia";

// As notícias vêm do Drive: a página volta a lê-lo de hora a hora.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Notícias",
  description:
    "O diário de bordo do Clube Náutico de Santa Cruz das Ribeiras: regatas e resultados, festas, obras nos botes, formação, avisos aos sócios e convocatórias.",
  alternates: { canonical: "/noticias" },
};

export default async function Noticias() {
  const { noticias } = await obterNoticias();
  const [destaque, ...restantes] = noticias;

  // O arquivo lê-se como um diário: mês a mês, do mais recente para trás.
  const meses: { mes: string; noticias: typeof restantes }[] = [];
  for (const n of restantes) {
    const mes = n.data.slice(0, 7);
    const ultimo = meses.at(-1);
    if (ultimo?.mes === mes) ultimo.noticias.push(n);
    else meses.push({ mes, noticias: [n] });
  }

  return (
    <>
      <PageHeader
        sobretitulo="Notícias"
        titulo="Diário de bordo"
        descricao="As regatas e os resultados, as festas e os dias abertos, as obras nos botes e a formação dos mais novos: a vida do clube, contada mês a mês. É também aqui que saem os avisos aos sócios e as convocatórias das Assembleias Gerais."
      />

      <Section>
        {!destaque && (
          <p className="max-w-2xl text-lg leading-relaxed text-tinta-500">
            Ainda não há notícias publicadas. Volte em breve.
          </p>
        )}

        {/* Destaque */}
        {destaque && (
          <article className="pb-2">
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

        {/* Arquivo, mês a mês */}
        {meses.map(({ mes, noticias: doMes }) => (
          // O mês abre um grupo novo: mais espaço por cima, linha forte por
          // cima e letra maior, para não parecer parte da notícia anterior.
          <section
            key={mes}
            aria-labelledby={`mes-${mes}`}
            className="pt-16 sm:pt-24"
          >
            <h2
              id={`mes-${mes}`}
              className="border-t-2 border-tinta-950 pt-4 text-2xl font-medium tracking-tight text-tinta-950 sm:text-3xl"
            >
              {formatarMes(mes)}
            </h2>
            <ul className="mt-2 divide-y divide-tinta-200">
              {doMes.map((n) => (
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
                      <h3 className="text-xl font-medium tracking-tight text-tinta-950 transition-colors group-hover:text-mar-600 sm:text-2xl">
                        {n.titulo}
                      </h3>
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
          </section>
        ))}
      </Section>
    </>
  );
}
