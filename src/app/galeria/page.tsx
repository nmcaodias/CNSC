import type { Metadata } from "next";
import { fotos } from "@/content/fotos";
import { PageHeader, Section } from "@/components/ui";
import { Galeria, type FotoGaleria } from "@/components/galeria";
import { fotosDoDrive, temaDoTexto } from "@/lib/galeria";
import { obterNoticias } from "@/lib/noticias";
import type { Noticia } from "@/content/noticias";

// As fotografias da pasta "Galeria" do Drive aparecem numa hora, no máximo.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Galeria",
  description:
    "Memórias e momentos do Clube Náutico de Santa Cruz das Ribeiras: os botes à vela e a remos, as companhas, o porto, as festas e a gente das Ribeiras.",
  alternates: { canonical: "/galeria" },
};

/**
 * As fotografias que vivem no site, em `src/fotos/`. Vão só com o endereço,
 * sem a versão desfocada que o Next lhes junta: eram centenas de pequenas
 * imagens metidas na página (mais de 800 KB). O fundo cinzento de cada
 * quadrado faz as vezes delas enquanto a fotografia carrega.
 */
const doSite: FotoGaleria[] = Object.entries(fotos).map(([nome, f]) => ({
  id: nome,
  src: f.src.src,
  largura: f.src.width,
  altura: f.src.height,
  alt: f.alt,
  legenda: "legenda" in f ? f.legenda : undefined,
  ano: "ano" in f ? f.ano : undefined,
  tema: f.tema,
}));

/**
 * As fotografias das notícias (a capa, as do texto e as das galerias)
 * também são memórias: entram no ano da notícia, com a legenda que lá têm.
 */
const dasNoticias = (noticias: readonly Noticia[]): FotoGaleria[] =>
  noticias.flatMap((n) => {
    const imagens = [
      ...(n.capa ? [n.capa] : []),
      ...n.corpo.flatMap((b) =>
        typeof b === "string"
          ? []
          : b.tipo === "imagem"
            ? [b.imagem]
            : b.tipo === "galeria"
              ? b.imagens
              : [],
      ),
    ];
    return imagens.map((i) => ({
      id: i.src,
      src: i.src,
      largura: i.largura,
      altura: i.altura,
      alt: i.alt,
      legenda: i.legenda,
      ano: Number(n.data.slice(0, 4)),
      tema: temaDoTexto(i.alt),
    }));
  });

export default async function GaleriaPagina() {
  // As do Drive vêm primeiro: são as mais recentes de cada ano.
  const vistas = new Set<string>();
  const [doDrive, { noticias }] = await Promise.all([
    fotosDoDrive(),
    obterNoticias(),
  ]);
  const todas = [...doDrive, ...dasNoticias(noticias), ...doSite].filter(
    (f) => {
      // A mesma imagem pode vir de uma notícia e de `fotos`: conta uma vez.
      const imagem = typeof f.src === "string" ? f.src : f.src.src;
      return !vistas.has(imagem) && vistas.add(imagem);
    },
  );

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
