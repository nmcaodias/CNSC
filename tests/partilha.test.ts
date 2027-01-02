import { describe, expect, it } from "vitest";
import {
  disposicao,
  enderecosDePartilha,
  imagemDePartilha,
} from "@/lib/partilha";

const capa = (src: string) => ({
  src,
  alt: "Um bote",
  largura: 1600,
  altura: 900,
});
const noticia = { slug: "uma-regata", titulo: "Vela & remo: 1.º lugar" };

describe("partilhar uma notícia", () => {
  it("a imagem tem sempre a medida que o Facebook mostra em grande", () => {
    for (const n of [noticia, { ...noticia, capa: capa("/a.jpg") }]) {
      const i = imagemDePartilha(n);
      expect([i.width, i.height]).toEqual([1200, 630]);
      expect(i.url).toMatch(
        /^\/noticias\/uma-regata\/partilha\.jpg\?v=\w{10}$/,
      );
      expect(i.alt).not.toBe("");
    }
  });

  it("o endereço da imagem muda quando muda a capa ou o título", () => {
    const urls = [
      noticia,
      { ...noticia, titulo: "Outro" },
      { ...noticia, capa: capa("/a.jpg") },
      { ...noticia, capa: capa("/b.jpg") },
    ].map((n) => imagemDePartilha(n).url);
    expect(new Set(urls).size).toBe(4);
  });

  it("só enche a imagem com fotografias deitadas e grandes", () => {
    expect(disposicao({ largura: 1600, altura: 1067 })).toBe("cheia");
    expect(disposicao({ largura: 1080, altura: 1440 })).toBe("ao-lado");
    expect(disposicao({ largura: 560, altura: 373 })).toBe("ao-lado");
    expect(disposicao(null)).toBe("sem-foto");
  });

  it("leva o endereço público e o título, sem se partirem nos símbolos", () => {
    const e = enderecosDePartilha(noticia);
    expect(new URL(e.facebook).searchParams.get("u")).toBe(e.url);
    expect(new URL(e.whatsapp).searchParams.get("text")).toBe(
      `${noticia.titulo}\n${e.url}`,
    );
  });
});
