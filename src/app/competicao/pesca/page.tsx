import type { Metadata } from "next";
import { ButtonLink, PageHeader, Section, SectionTitle } from "@/components/ui";
import { IconeAtividade } from "@/components/icones";
import { Foto } from "@/components/foto";
import { fotos } from "@/content/fotos";
import { clube } from "@/content/clube";
import { pesca } from "@/content/competicao";

export const metadata: Metadata = {
  title: "Pesca desportiva",
  description:
    "A secção de pesca desportiva do clube: filiada na federação, compete no campeonato da ilha do Pico e organiza uma prova no Porto de Santa Cruz.",
  alternates: { canonical: "/competicao/pesca" },
};

const emailPesca =
  clube.departamentos.find((d) => d.nome === "Pesca")?.email ??
  clube.contactos.email;

export default function Pesca() {
  const numeros = [
    {
      valor: String(pesca.pescadores),
      legenda: "pescadores inscritos em 2026",
    },
    {
      valor: "08",
      legenda: "provas no campeonato da ilha, de abril a setembro",
    },
    {
      valor: pesca.numeroFiliacao,
      legenda: "número de filiação na federação",
    },
  ];

  return (
    <>
      <PageHeader
        sobretitulo="Competição"
        titulo="Pesca desportiva"
        descricao={`Uma equipa filiada na ${pesca.federacao}, que compete no campeonato da ilha do Pico e organiza uma prova em casa.`}
      />

      <div className="border-b border-tinta-200">
        <dl className="container-page grid sm:grid-cols-3">
          {numeros.map((n, i) => (
            <div
              key={n.legenda}
              className={`border-tinta-200 py-8 ${
                i === 0
                  ? "sm:pr-8"
                  : "border-t sm:border-t-0 sm:border-l sm:px-8"
              }`}
            >
              <dt className="sr-only">{n.legenda}</dt>
              <dd>
                <span className="block text-4xl font-medium tracking-tight tabular-nums">
                  {n.valor}
                </span>
                <span className="mt-2 block text-[0.9375rem] leading-snug text-tinta-500">
                  {n.legenda}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <IconeAtividade
              slug="pesca-desportiva"
              className="w-14 text-tinta-400"
            />
            <div className="mt-8">
              <SectionTitle rotulo="A época">Do Pico a São Jorge</SectionTitle>
            </div>
            <p className="mt-6 leading-relaxed text-tinta-700">
              Para 2027 o objetivo é estar em todas as provas do campeonato.
            </p>
          </div>

          <ul className="divide-y divide-tinta-200 border-y border-tinta-200">
            {pesca.epoca.map((p) => (
              <li
                key={p.titulo}
                className="grid gap-2 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8"
              >
                <h3 className="text-lg font-medium tracking-tight">
                  {p.titulo}
                </h3>
                <p className="leading-relaxed text-tinta-700">{p.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Em prova */}
      <Section className="border-t border-tinta-200">
        <figure>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            <Foto
              foto={fotos.pescaEmProvaCanal}
              proporcao="quadrada"
              sizes="(min-width: 640px) 50vw, 100vw"
            />
            <Foto
              foto={fotos.pescaEmProvaRocha}
              proporcao="quadrada"
              sizes="(min-width: 640px) 50vw, 100vw"
            />
          </div>
          <figcaption className="mt-5 text-[0.9375rem] leading-relaxed text-tinta-500">
            Em prova, em setembro de 2024. Cada pescador tem o seu pesqueiro,
            marcado com uma placa.
          </figcaption>
        </figure>
      </Section>

      <section className="border-t border-tinta-200">
        <div className="container-page py-16 text-center sm:py-24">
          <h2 className="mx-auto max-w-[20ch] text-3xl leading-[1.1] sm:text-[2.75rem]">
            Quer pescar pelo clube?
          </h2>
          <p className="mx-auto mt-6 max-w-lg leading-relaxed text-tinta-700">
            A secção é para sócios, com ou sem experiência de competição. A
            inscrição faz-se por época, e é o clube que trata da filiação na
            federação.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink
              href={`mailto:${emailPesca}?subject=Sec%C3%A7%C3%A3o%20de%20pesca`}
            >
              Falar com a secção
            </ButtonLink>
            <ButtonLink href="/socios/adesao" variante="secundario">
              Tornar-me sócio
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
