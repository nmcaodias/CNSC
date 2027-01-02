import { createHash } from "node:crypto";
import type { Noticia } from "@/content/noticias";
import { fotos } from "@/content/fotos";
import { SITE_URL } from "@/content/clube";

/**
 * PARTILHAR UMA NOTÍCIA
 *
 * O Facebook, o WhatsApp e as outras redes não mostram a página: leem o
 * título, o resumo e uma imagem. Cada notícia tem a sua imagem de partilha,
 * sempre de 1200×630 px (a medida que o Facebook mostra em grande), feita em
 * `src/app/noticias/[slug]/partilha.jpg/route.tsx`.
 */

export const LARGURA_PARTILHA = 1200;
export const ALTURA_PARTILHA = 630;

/** Muda quando o desenho da imagem muda, para as redes a lerem de novo. */
const DESENHO = 1;

export type FotoDeCapa = {
  src: string;
  alt: string;
  largura: number;
  altura: number;
};

/** A fotografia de capa, venha ela do site ou do Drive. */
export function fotoDeCapa(
  noticia: Pick<Noticia, "imagem" | "capa">,
): FotoDeCapa | null {
  if (noticia.imagem) {
    const { src, alt } = fotos[noticia.imagem];
    return { src: src.src, alt, largura: src.width, altura: src.height };
  }
  return noticia.capa ?? null;
}

/**
 * Como a fotografia entra na imagem. Uma fotografia deitada e com tamanho
 * que chegue enche tudo. Uma ao alto, quadrada ou pequena fica inteira ao
 * lado do título: cortada ou esticada ficava mal.
 */
export function disposicao(
  foto: Pick<FotoDeCapa, "largura" | "altura"> | null,
): "cheia" | "ao-lado" | "sem-foto" {
  if (!foto) return "sem-foto";
  const deitada = foto.largura / foto.altura >= 1.4;
  return deitada && foto.largura >= 1000 ? "cheia" : "ao-lado";
}

/**
 * Muda quando muda o que a imagem mostra. Vai no endereço porque as redes
 * guardam a imagem pelo endereço: se fosse sempre o mesmo, uma capa trocada
 * continuava a aparecer como era.
 */
export function versaoDaPartilha(
  noticia: Pick<Noticia, "titulo" | "imagem" | "capa">,
): string {
  return createHash("sha256")
    .update(
      JSON.stringify([DESENHO, noticia.titulo, fotoDeCapa(noticia)?.src ?? ""]),
    )
    .digest("hex")
    .slice(0, 10);
}

export function imagemDePartilha(
  noticia: Pick<Noticia, "slug" | "titulo" | "imagem" | "capa">,
) {
  return {
    url: `/noticias/${noticia.slug}/partilha.jpg?v=${versaoDaPartilha(noticia)}`,
    width: LARGURA_PARTILHA,
    height: ALTURA_PARTILHA,
    type: "image/jpeg",
    alt: fotoDeCapa(noticia)?.alt ?? noticia.titulo,
  };
}

/** Os endereços que abrem cada rede já com a notícia lá dentro. */
export function enderecosDePartilha(noticia: Pick<Noticia, "slug" | "titulo">) {
  const url = new URL(`/noticias/${noticia.slug}`, SITE_URL).href;
  return {
    url,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${noticia.titulo}\n${url}`)}`,
  };
}
