import type { Metadata } from "next";
import { fotos, type Foto } from "@/content/fotos";
import { PageHeader, Section } from "@/components/ui";
import { Galeria } from "@/components/galeria";

export const metadata: Metadata = {
  title: "Galeria",
  description:
    "As fotografias do Clube Náutico de Santa Cruz das Ribeiras, organizadas por ano: os botes, o porto, as provas e a costa das Ribeiras.",
  alternates: { canonical: "/galeria" },
};

const todas: readonly Foto[] = Object.values(fotos);

/** Anos com fotografias, do mais recente para o mais antigo. */
const anos = [
  ...new Set(todas.map((f) => f.ano).filter((a): a is number => Boolean(a))),
].sort((a, b) => b - a);

const semData = todas.filter((f) => !f.ano);

export default function GaleriaPagina() {
  return (
    <>
      <PageHeader
        sobretitulo="Galeria"
        titulo="O arquivo do clube"
        descricao="O arquivo fotográfico do clube, reunido e organizado por ano: os botes, as companhas, o porto, as provas e a costa das Ribeiras. Clique numa fotografia para a ver em grande."
      />


      {anos.map((ano, i) => {
        const doAno = todas.filter((f) => f.ano === ano);
        return (
          <Section
            key={ano}
            className={`!py-14 ${i === 0 ? "" : "border-t border-tinta-200"}`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-4xl font-medium tracking-tight tabular-nums text-tinta-950 sm:text-5xl">
                {ano}
              </h2>
              <span className="numeral">
                {doAno.length}{" "}
                {doAno.length === 1 ? "fotografia" : "fotografias"}
              </span>
            </div>

            <div className="mt-10">
              <Galeria fotos={doAno} />
            </div>
          </Section>
        );
      })}

      {semData.length > 0 && (
        <Section className="border-t border-tinta-200 !py-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-4xl font-medium tracking-tight text-tinta-950 sm:text-5xl">
              Sem data
            </h2>
            <span className="numeral">
              {semData.length}{" "}
              {semData.length === 1 ? "fotografia" : "fotografias"}
            </span>
          </div>
          <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-tinta-500">
            Fotografias do arquivo do clube cuja data ainda não conseguimos
            fixar. Se souber de que ano é alguma delas, diga-nos.
          </p>

          <div className="mt-10">
            <Galeria fotos={semData} />
          </div>
        </Section>
      )}
    </>
  );
}
