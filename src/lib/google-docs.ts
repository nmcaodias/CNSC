/**
 * Converte o HTML que o Google Drive exporta de um Documento Google nos
 * blocos que a página de uma notícia sabe mostrar.
 *
 * Não tenta reproduzir o documento: guarda o que um texto de notícia usa —
 * parágrafos, títulos, listas, negrito, itálico, ligações e imagens — e
 * deita fora o resto (tipos de letra, cores, cabeçalhos e rodapés da
 * página, comentários, notas de rodapé). Assim, o aspeto é sempre o do
 * site, escreva-se o documento como se escrever.
 */

import { HTMLElement, NodeType, parse, type Node } from "node-html-parser";
import type { Bloco, ImagemRemota, Trecho } from "@/content/noticias";

export type DocumentoLido = {
  /** Linhas "Data:", "Categoria:" e "Autor:" do topo do documento. */
  meta: { data?: string; categoria?: string; autor?: string };
  /** Texto em estilo "Subtítulo" do Google Docs, se houver. */
  subtitulo?: string;
  blocos: Bloco[];
};

type Estilo = { negrito?: boolean; italico?: boolean };

/** Lê do `<style>` do documento que classes são negrito ou itálico. */
function estilosDasClasses(raiz: HTMLElement): Map<string, Estilo> {
  const css = raiz
    .querySelectorAll("style")
    .map((s) => s.text)
    .join("\n");
  const mapa = new Map<string, Estilo>();
  for (const [, classe, regras] of css.matchAll(/\.([\w-]+)\{([^}]*)\}/g)) {
    const estilo: Estilo = {};
    if (/font-weight:\s*(700|800|900|bold)/.test(regras)) estilo.negrito = true;
    if (/font-style:\s*italic/.test(regras)) estilo.italico = true;
    if (estilo.negrito || estilo.italico) mapa.set(classe, estilo);
  }
  return mapa;
}

/** As ligações do Google Docs passam por google.com/url?q=…: tira-se o desvio. */
export function limparLigacao(href: string | undefined): string | undefined {
  if (!href || href.startsWith("#")) return undefined;
  try {
    const url = new URL(href);
    if (/(^|\.)google\.com$/.test(url.hostname) && url.pathname === "/url") {
      return url.searchParams.get("q") ?? undefined;
    }
    return url.protocol === "http:" ||
      url.protocol === "https:" ||
      url.protocol === "mailto:"
      ? href
      : undefined;
  } catch {
    return undefined;
  }
}

const eElemento = (n: Node): n is HTMLElement =>
  n.nodeType === NodeType.ELEMENT_NODE;

function medida(estilo: string | undefined, nome: "width" | "height") {
  const m = estilo?.match(new RegExp(`(?:^|;)\\s*${nome}:\\s*([\\d.]+)px`));
  return m ? Math.round(Number(m[1])) : undefined;
}

function lerImagem(img: HTMLElement): ImagemRemota | undefined {
  const src = img.getAttribute("src");
  // O Drive tanto exporta as imagens como endereços do Google como
  // embutidas no próprio HTML (data:image/…;base64,…).
  if (
    !src ||
    !/^(https:\/\/|data:image\/(jpeg|png|gif|webp);base64,)/.test(src)
  )
    return undefined;
  const pai = img.parentNode as HTMLElement | null;
  const largura =
    medida(img.getAttribute("style"), "width") ??
    medida(pai?.getAttribute("style"), "width") ??
    1600;
  const altura =
    medida(img.getAttribute("style"), "height") ??
    medida(pai?.getAttribute("style"), "height") ??
    Math.round(largura * 0.5625);
  return {
    src,
    alt: (img.getAttribute("alt") || img.getAttribute("title") || "").trim(),
    largura,
    altura,
  };
}

/** O texto de um parágrafo, com negrito, itálico e ligações. */
function lerTrechos(el: HTMLElement, estilos: Map<string, Estilo>): Trecho[] {
  const trechos: Trecho[] = [];

  const andar = (n: Node, herdado: Estilo & { href?: string }) => {
    if (n.nodeType === NodeType.TEXT_NODE) {
      const texto = n.text.replace(/ /g, " ");
      if (texto) trechos.push({ texto, ...herdado });
      return;
    }
    if (!eElemento(n)) return;
    const tag = n.tagName?.toLowerCase();
    if (tag === "img" || tag === "style" || tag === "script") return;
    if (tag === "br") {
      trechos.push({ texto: "\n", ...herdado });
      return;
    }
    // Marcas de comentários e de notas de rodapé: "[a]", "[1]".
    if (tag === "sup" && n.querySelector('a[href^="#cmnt"], a[href^="#ftnt"]'))
      return;

    const atual: Estilo & { href?: string } = { ...herdado };
    for (const c of n.classList.values()) {
      const e = estilos.get(c);
      if (e?.negrito) atual.negrito = true;
      if (e?.italico) atual.italico = true;
    }
    // O Google tanto exporta com classes como com estilos no próprio
    // elemento; estes mandam, e também desligam (font-weight:400).
    const inline = n.getAttribute("style") ?? "";
    const peso = inline.match(/font-weight:\s*(\w+)/)?.[1];
    if (peso) atual.negrito = peso === "bold" || Number(peso) >= 600;
    const forma = inline.match(/font-style:\s*(\w+)/)?.[1];
    if (forma) atual.italico = forma === "italic" || forma === "oblique";
    if (tag === "b" || tag === "strong") atual.negrito = true;
    if (tag === "i" || tag === "em") atual.italico = true;
    if (tag === "a") {
      const href = limparLigacao(n.getAttribute("href"));
      if (href) atual.href = href;
    }
    for (const filho of n.childNodes) andar(filho, atual);
  };

  for (const filho of el.childNodes) andar(filho, {});

  // Junta pedaços seguidos com a mesma formatação e apara as pontas.
  const juntos: Trecho[] = [];
  for (const t of trechos) {
    const ultimo = juntos.at(-1);
    if (
      ultimo &&
      !!ultimo.negrito === !!t.negrito &&
      !!ultimo.italico === !!t.italico &&
      ultimo.href === t.href
    ) {
      ultimo.texto += t.texto;
    } else {
      juntos.push({ ...t });
    }
  }
  if (juntos.length) {
    juntos[0].texto = juntos[0].texto.replace(/^\s+/, "");
    const ultimo = juntos[juntos.length - 1];
    ultimo.texto = ultimo.texto.replace(/\s+$/, "");
  }
  return juntos
    .map((t) => ({ ...t, texto: t.texto.replace(/[ \t]{2,}/g, " ") }))
    .filter((t) => t.texto.length > 0);
}

export const textoDe = (trechos: readonly Trecho[]) =>
  trechos.map((t) => t.texto).join("");

const META = /^\s*(data|categoria|autor|por)\s*:\s*(.+?)\s*$/i;

/**
 * @param titulo O nome do documento: se o texto o repetir na primeira linha,
 * essa linha sai (o título já aparece por cima da notícia).
 */
export function lerDocumentoGoogle(
  html: string,
  titulo?: string,
): DocumentoLido {
  const raiz = parse(html, { comment: false });
  const estilos = estilosDasClasses(raiz);
  const corpo = raiz.querySelector("body") ?? raiz;

  const blocos: Bloco[] = [];
  let subtitulo: string | undefined;

  const paragrafo = (el: HTMLElement) => {
    for (const img of el.querySelectorAll("img")) {
      const imagem = lerImagem(img);
      if (imagem) blocos.push({ tipo: "imagem", imagem });
    }
    const trechos = lerTrechos(el, estilos);
    if (textoDe(trechos).trim()) blocos.push({ tipo: "paragrafo", trechos });
  };

  for (const el of corpo.childNodes.filter(eElemento)) {
    const tag = el.tagName.toLowerCase();
    if (tag === "p") {
      // O título do documento já é o título da notícia.
      if (el.classList.contains("title")) continue;
      if (el.classList.contains("subtitle")) {
        subtitulo = textoDe(lerTrechos(el, estilos)).trim() || subtitulo;
        continue;
      }
      paragrafo(el);
    } else if (/^h[1-6]$/.test(tag)) {
      const texto = textoDe(lerTrechos(el, estilos)).trim();
      if (texto) blocos.push({ tipo: "titulo", texto });
    } else if (tag === "ul" || tag === "ol") {
      const itens = el
        .querySelectorAll("li")
        .map((li) => lerTrechos(li, estilos))
        .filter((t) => textoDe(t).trim());
      if (!itens.length) continue;
      // O Google parte uma lista em várias <ul> seguidas: voltam a juntar-se.
      const anterior = blocos.at(-1);
      if (
        anterior &&
        typeof anterior !== "string" &&
        anterior.tipo === "lista"
      ) {
        blocos[blocos.length - 1] = {
          ...anterior,
          itens: [...anterior.itens, ...itens],
        };
      } else {
        blocos.push({ tipo: "lista", ordenada: tag === "ol", itens });
      }
    } else if (tag === "table") {
      for (const p of el.querySelectorAll("p")) paragrafo(p);
    }
    // <div> (cabeçalhos, rodapés, comentários, notas) e <hr> ficam de fora.
  }

  const primeiro = blocos[0];
  if (
    titulo &&
    primeiro &&
    typeof primeiro !== "string" &&
    (primeiro.tipo === "titulo"
      ? primeiro.texto
      : primeiro.tipo === "paragrafo"
        ? textoDe(primeiro.trechos)
        : ""
    )
      .trim()
      .toLowerCase() === titulo.trim().toLowerCase()
  ) {
    blocos.shift();
  }

  // Linhas de informação no topo: "Data: 20/09/2026", "Categoria: …".
  const meta: DocumentoLido["meta"] = {};
  while (blocos.length) {
    const b = blocos[0];
    if (typeof b === "string" || b.tipo !== "paragrafo") break;
    const linhas = textoDe(b.trechos)
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (!linhas.length || !linhas.every((l) => META.test(l))) break;
    for (const l of linhas) {
      const [, chave, valor] = l.match(META)!;
      const k = chave.toLowerCase();
      if (k === "data") meta.data = valor;
      else if (k === "categoria") meta.categoria = valor;
      else meta.autor = valor;
    }
    blocos.shift();
  }

  return { meta, subtitulo, blocos };
}

const meses = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

/** "20/09/2026", "2026-09-20" ou "20 de setembro de 2026" → "2026-09-20". */
export function lerData(texto: string | undefined): string | undefined {
  if (!texto) return undefined;
  const t = texto.trim().toLowerCase();
  let d: number, m: number, a: number;
  let r = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (r) [a, m, d] = [+r[1], +r[2], +r[3]];
  else if ((r = t.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/)))
    [d, m, a] = [+r[1], +r[2], +r[3]];
  else if ((r = t.match(/^(\d{1,2})\s+de\s+([a-zç]+)\s+de\s+(\d{4})$/))) {
    d = +r[1];
    m = meses.indexOf(r[2]) + 1;
    a = +r[3];
  } else return undefined;
  if (m < 1 || m > 12 || d < 1 || d > 31) return undefined;
  return `${a}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

/** As imagens do documento, pela ordem em que aparecem. */
export const imagensDe = (blocos: readonly Bloco[]) =>
  blocos.flatMap((b) =>
    typeof b !== "string" && b.tipo === "imagem" ? [b.imagem] : [],
  );
