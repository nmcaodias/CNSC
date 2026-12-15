import type { Metadata } from "next";
import { fotos } from "@/content/fotos";
import { PageHeader, Section } from "@/components/ui";
import { Galeria, type FotoGaleria } from "@/components/galeria";
import { fotosDoDrive } from "@/lib/galeria";

// As fotografias da pasta "Galeria" do Drive aparecem em menos de um minuto.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Galeria",
  description:
    "Memórias e momentos do Clube Náutico de Santa Cruz das Ribeiras: os botes à vela e a remos, as companhas, o porto, as festas e a gente das Ribeiras.",
  alternates: { canonical: "/galeria" },
};

/** As fotografias que vivem no site, em `src/fotos/`. */
const doSite: FotoGaleria[] = Object.entries(fotos).map(([nome, f]) => ({
  id: nome,
  src: f.src,
  largura: f.src.width,
  altura: f.src.height,
  alt: f.alt,
  legenda: "legenda" in f ? f.legenda : undefined,
  ano: "ano" in f ? f.ano : undefined,
  tema: f.tema,
}));

export default async function GaleriaPagina() {
  // As do Drive vêm primeiro: são as mais recentes de cada ano.
  const todas = [...(await fotosDoDrive()), ...doSite];

  return (
    <>
      <PageHeader
        sobretitulo="Galeria"
        titulo="Memórias e momentos do nosso clube"
        descricao="Dias de regata, de festa e de trabalho no cais: os botes, as companhas e a gente das Ribeiras, ano após ano. Toque numa fotografia para a ver em grande."
      />

      <Section className="!pt-10">
        <Galeria fotos={todas} />
      </Section>
    </>
  );
}
