/**
 * Notícias do clube, escritas como Documentos Google numa pasta do Drive.
 *
 * Cada Documento Google na pasta (DRIVE_PASTA_NOTICIAS) é uma notícia:
 *
 *  - o NOME do documento é o título;
 *  - uma IMAGEM no topo, antes do primeiro parágrafo, é a fotografia de capa;
 *  - o PRIMEIRO PARÁGRAFO é o resumo que aparece nas listas (ou o texto em
 *    estilo "Subtítulo", se o documento o tiver);
 *  - o resto é o corpo, com títulos, listas, negrito, itálico, ligações e
 *    mais imagens;
 *  - no topo, opcionalmente, linhas "Data: 20/09/2026", "Categoria: Competição"
 *    e "Autor: Direção" — não aparecem no texto. Sem data, conta a data em
 *    que o documento foi criado; sem categoria, fica "Clube".
 *
 * Um documento cujo nome começa por "Rascunho" não aparece, e as subpastas
 * também não são lidas: é lá que se pode ir escrevendo antes de publicar.
 *
 * Sem Drive configurado, mostram-se as notícias de exemplo de
 * `src/content/noticias.ts`.
 */

import "server-only";
import {
  noticiasDeExemplo,
  type Bloco,
  type Noticia,
} from "@/content/noticias";
import {
  DOCUMENTO_GOOGLE,
  driveConfigurado,
  exportarHtml,
  lerDoDrive,
  listarPasta,
  type FicheiroDrive,
} from "./drive";
import { lerData, lerDocumentoGoogle, textoDe } from "./google-docs";

export type Noticias = {
  /** Da mais recente para a mais antiga. */
  noticias: Noticia[];
  /** Verdadeiro enquanto o site mostra as notícias de exemplo. */
  demonstracao: boolean;
};

export function criarSlug(titulo: string): string {
  return (
    titulo
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80)
      .replace(/-+$/, "") || "noticia"
  );
}

/** A data em que o documento foi criado, no fuso dos Açores. */
const diaNosAcores = (iso: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Atlantic/Azores" }).format(
    new Date(iso),
  );

const capitalizar = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function paraNoticia(
  f: FicheiroDrive,
  html: string,
): Omit<Noticia, "slug"> | null {
  const titulo = f.name.trim();
  const lido = lerDocumentoGoogle(html, titulo);
  const { meta, subtitulo } = lido;

  // As imagens embutidas no HTML não vão para a página (cada uma pesaria
  // centenas de KB no HTML): passam a ser pedidas a /api/drive/imagem, que
  // as tira do documento. A versão no endereço muda quando o documento muda,
  // para nenhuma cache servir a fotografia antiga.
  const versao = Date.parse(f.modifiedTime).toString(36);
  let n = 0;
  const blocos: Bloco[] = lido.blocos.map((b) => {
    if (typeof b === "string" || b.tipo !== "imagem") return b;
    const i = n++;
    return b.imagem.src.startsWith("data:")
      ? {
          ...b,
          imagem: {
            ...b.imagem,
            src: `/api/drive/imagem/${f.id}/${versao}/${i}`,
          },
        }
      : b;
  });
  const corpo: Bloco[] = [...blocos];

  // Imagem antes de qualquer texto → capa.
  let capa: Noticia["capa"];
  const topo = corpo[0];
  if (topo && typeof topo !== "string" && topo.tipo === "imagem") {
    capa = topo.imagem;
    corpo.shift();
  }

  let resumo = subtitulo;
  if (!resumo) {
    const i = corpo.findIndex(
      (b) => typeof b !== "string" && b.tipo === "paragrafo",
    );
    const b = corpo[i];
    if (b && typeof b !== "string" && b.tipo === "paragrafo") {
      resumo = textoDe(b.trechos).replace(/\s+/g, " ").trim();
      corpo.splice(i, 1);
    }
  }
  if (!resumo && !corpo.length) return null;

  return {
    titulo,
    data: lerData(meta.data) ?? diaNosAcores(f.createdTime),
    categoria: meta.categoria ? capitalizar(meta.categoria) : "Clube",
    autor: meta.autor,
    resumo: resumo ?? "",
    corpo,
    capa,
  };
}

async function lerPasta(pasta: string): Promise<Noticias> {
  const documentos = (await listarPasta(pasta)).filter(
    (f) => f.mimeType === DOCUMENTO_GOOGLE && !/^\s*\[?rascunho/i.test(f.name),
  );

  const lidas = await Promise.all(
    documentos.map(async (f) => {
      const noticia = paraNoticia(f, await exportarHtml(f.id));
      return noticia && { ...noticia, criado: f.createdTime };
    }),
  );

  // Mais recente primeiro; o mesmo dia desempata pela hora de criação.
  const ordenadas = lidas
    .filter((n) => n !== null)
    .sort(
      (a, b) =>
        b.data.localeCompare(a.data) || b.criado.localeCompare(a.criado),
    );

  // Endereços a partir do título. Dois títulos iguais: o mais antigo fica
  // com o endereço simples, para não mudar quando sai uma notícia nova.
  const usados = new Set<string>();
  const comSlug = [...ordenadas].reverse().map((lida) => {
    const { criado, ...n } = lida;
    void criado;
    const base = criarSlug(n.titulo);
    let slug = base;
    for (let i = 2; usados.has(slug); i++) slug = `${base}-${i}`;
    usados.add(slug);
    return { ...n, slug };
  });

  return { noticias: comSlug.reverse(), demonstracao: false };
}

export async function obterNoticias(): Promise<Noticias> {
  const pasta = process.env.DRIVE_PASTA_NOTICIAS;
  if (!driveConfigurado(pasta)) {
    return {
      noticias: [...noticiasDeExemplo].sort((a, b) =>
        b.data.localeCompare(a.data),
      ),
      demonstracao: true,
    };
  }
  return lerDoDrive(() => lerPasta(pasta), {
    noticias: [],
    demonstracao: false,
  });
}

export async function obterNoticia(slug: string) {
  const { noticias, demonstracao } = await obterNoticias();
  const noticia = noticias.find((n) => n.slug === slug);
  return { noticia, noticias, demonstracao };
}
