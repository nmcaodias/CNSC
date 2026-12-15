import type { Metadata } from "next";
import { botesConhecidos } from "@/content/botes";
import { ButtonLink, PageHeader, Section, SectionTitle } from "@/components/ui";
import { Frota } from "@/components/frota";

export const metadata: Metadata = {
  title: "Os botes",
  description:
    "Os quatro botes baleeiros do Clube Náutico de Santa Cruz das Ribeiras, classificados como Património Regional dos Açores, o bote São Joaquim, a lancha Açoreana e a Casa dos Botes.",
  alternates: { canonical: "/o-clube/botes" },
};

const nomes = botesConhecidos.map((e) => e.nome);
const nomesDosBotes =
  nomes.length > 1
    ? `${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)}`
    : nomes.join("");

export default function Botes() {
  return (
    <>
      <PageHeader
        sobretitulo="Os botes"
        titulo="O património que levamos ao mar"
        descricao="Os quatro botes baleeiros do clube, o São Joaquim, a lancha Açoreana e a Casa dos Botes, onde tudo se guarda."
        foto="boteDoClubeAVela"
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionTitle rotulo="Património">
            Quatro botes baleeiros
          </SectionTitle>

          <div>
            <p className="text-xl leading-relaxed text-tinta-950">
              Preservar os botes é a razão pela qual o clube existe — e a razão
              pela qual a quota anual importa.
            </p>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-tinta-700">
              <p>
                {nomesDosBotes} foram classificados como Património Regional dos
                Açores em 2012. Saíram da época em que a baleação era trabalho e
                hoje continuam a sair ao mar, à vela e a remo, nas provas do
                circuito regional. O clube guarda-os na Casa dos Botes e faz as
                obras de conservação com o apoio da Direção Regional da Cultura.
              </p>
              <p>
                Em 2026, «Bote Baleeiro Açoriano: arte de manuseamento e
                construção nas Lajes do Pico» entrou no Inventário Nacional do
                Património Cultural Imaterial, e o clube é citado na ficha. O
                clube apoia também a candidatura do bote baleeiro à UNESCO.
              </p>
            </div>
            <div className="mt-10">
              <ButtonLink href="/socios/adesao">Apoiar o clube</ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Frota />
    </>
  );
}
