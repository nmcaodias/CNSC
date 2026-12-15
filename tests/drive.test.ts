import { describe, expect, it } from "vitest";
import { tituloDoFicheiro } from "@/lib/relatorios";
import { temaDoTexto } from "@/lib/galeria";
import { criarSlug } from "@/lib/noticias";
import { lerData } from "@/lib/google-docs";
import { noticiasLocais } from "@/content/noticias";

describe("tituloDoFicheiro", () => {
  it.each([
    ["2 Contas 2025.pdf", "Contas 2025"],
    ["Estatutos.pdf", "Estatutos"],
    ["1 Relatório de atividades 2026.docx", "Relatório de atividades 2026"],
    ["Plano 2027", "Plano 2027"],
  ])("%s → %s", (nome, titulo) => {
    expect(tituloDoFicheiro(nome)).toBe(titulo);
  });
});

describe("temaDoTexto", () => {
  it.each([
    ["Companha a remar o bote", "remo"],
    ["Bote à vela na regata", "vela"],
    ["Passeio na lancha Açoreana", "lanchas"],
    ["Vista do porto e da montanha", "vila"],
  ])("%s → %s", (texto, tema) => {
    expect(temaDoTexto(texto)).toBe(tema);
  });

  it("não confunde barco com bar", () => {
    expect(temaDoTexto("barco")).not.toBe("festa");
  });
});

describe("criarSlug", () => {
  it("tira acentos, pontuação e espaços", () => {
    expect(criarSlug("Santa Cruz, Terra do Mar: três dias!")).toBe(
      "santa-cruz-terra-do-mar-tres-dias",
    );
  });

  it("nunca devolve vazio", () => {
    expect(criarSlug("???")).toBe("noticia");
  });

  it("as notícias de recurso têm slugs únicos e coerentes com o título", () => {
    const slugs = noticiasLocais.map((n) => n.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const n of noticiasLocais) expect(n.slug).toBe(criarSlug(n.titulo));
  });
});

describe("lerData", () => {
  it.each([
    ["20/09/2026", "2026-09-20"],
    ["2026-9-20", "2026-09-20"],
    ["20 de setembro de 2026", "2026-09-20"],
    ["Março", undefined],
    ["31/13/2026", undefined],
  ])("%s → %s", (texto, iso) => {
    expect(lerData(texto)).toBe(iso);
  });
});
