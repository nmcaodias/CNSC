import type { Metadata } from "next";
import { IconeAtividade } from "@/components/icones";
import { atividades, eventos, resumoAtividades } from "@/content/atividades";
import { clube } from "@/content/clube";
import { ButtonLink, PageHeader, Section, SectionTitle } from "@/components/ui";
import { Foto } from "@/components/foto";
import { fotos } from "@/content/fotos";

export const metadata: Metadata = {
  title: "Atividades",
  description: resumoAtividades,
  alternates: { canonical: "/atividades" },
};

export default function Atividades() {
  return (
    <>
      <PageHeader
        sobretitulo="Atividades"
        titulo="O que fazemos no clube"
        descricao={resumoAtividades}
      />

      {/* Índice rápido */}
      <div className="border-b border-tinta-200">
        <nav aria-label="Atividades" className="container-page py-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {atividades.map((a, i) => (
              <li key={a.slug}>
                <a
                  href={`#${a.slug}`}
                  className="group inline-flex items-baseline gap-2 text-[0.9375rem] text-tinta-500 transition-colors hover:text-tinta-950"
                >
                  <span className="numeral">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {a.nome}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Cada atividade, em linha editorial */}
      <Section>
        <ul className="divide-y divide-tinta-200 border-b border-tinta-200">
          {atividades.map((a, i) => (
            <li
              key={a.slug}
              id={a.slug}
              className="scroll-mt-24 py-12 first:pt-0 sm:py-16"
            >
              <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                <div>
                  <div className="flex items-center gap-5">
                    <span className="numeral">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <IconeAtividade
                      slug={a.slug}
                      className="w-14 text-tinta-400"
                    />
                  </div>
                  <h2 className="mt-4 text-3xl sm:text-[2.5rem] sm:leading-[1.1]">
                    {a.nome}
                  </h2>
                  {a.foto && (
                    <div className="mt-8">
                      <Foto
                        foto={fotos[a.foto]}
                        proporcao="paisagem"
                        sizes="(min-width: 1024px) 26rem, 100vw"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-xl leading-relaxed text-tinta-900">
                    {a.resumo}
                  </p>
                  <p className="mt-5 leading-relaxed text-tinta-700">
                    {a.descricao}
                  </p>
                  {a.detalhes && (
                    <p className="mt-4 border-l border-tinta-300 pl-4 text-[0.9375rem] leading-relaxed text-tinta-500">
                      {a.detalhes}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Mosaico */}
      <Section className="!pt-0">
        <SectionTitle rotulo="Imagens">No mar e em terra</SectionTitle>
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[
            fotos.remoDoClube,
            fotos.aArmarOMastro,
            fotos.escolaDeVelaAoLargo,
            fotos.boteCostaDeLava,
            fotos.remadoresNaAgua,
            fotos.lanchaAcoreanaAoLargo,
            fotos.barDoClube,
            fotos.molheDeCima,
          ].map((f) => (
            <li key={f.src.src}>
              <Foto
                foto={f}
                proporcao="quadrada"
                sizes="(min-width: 1024px) 18rem, 45vw"
              />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[0.9375rem] text-tinta-500">
          Mais fotografias na{" "}
          <a
            className="underline decoration-tinta-300 underline-offset-4 transition-colors hover:text-tinta-950"
            href="/galeria"
          >
            galeria
          </a>
          .
        </p>
      </Section>

      {/* Provas e encontros */}
      <Section className="!pt-0">
        <SectionTitle rotulo="Calendário">Provas e encontros</SectionTitle>
        <p className="mt-6 max-w-xl leading-relaxed text-tinta-700">
          As datas de cada edição são anunciadas em Notícias e nas redes sociais
          do clube.
        </p>

        <dl className="mt-12 divide-y divide-tinta-200 border-y border-tinta-200">
          {eventos.map((e) => (
            <div
              key={e.nome}
              className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8"
            >
              <dt>
                <span className="text-lg font-medium tracking-tight text-tinta-950">
                  {e.nome}
                </span>
                <span className="rotulo mt-1 block">{e.quando}</span>
              </dt>
              <dd className="leading-relaxed text-tinta-700">{e.detalhe}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Participar */}
      <section className="border-t border-tinta-200">
        <div className="container-page py-16 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionTitle rotulo="Participar">
              Como entrar numa companha
            </SectionTitle>

            <div>
              <ul className="space-y-4">
                {[
                  "Não é preciso experiência prévia: quase toda a gente começa pelo remo.",
                  "Menores precisam de autorização escrita do encarregado de educação.",
                  "Comunique ao responsável qualquer condição de saúde relevante.",
                  "As sessões dependem do estado do mar e podem ser canceladas no próprio dia.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex gap-4 border-b border-tinta-200 pb-4 leading-relaxed text-tinta-700 last:border-0"
                  >
                    <span aria-hidden="true" className="text-tinta-300">
                      —
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href="/socios/adesao">Tornar-me sócio</ButtonLink>
                <ButtonLink
                  href={`mailto:${clube.contactos.email}?subject=Informa%C3%A7%C3%B5es%20sobre%20atividades`}
                  variante="secundario"
                >
                  Pedir informações
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
