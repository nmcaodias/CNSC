/**
 * Notícias do clube, escritas como Documentos Google numa pasta do Drive.
 *
 * Cada Documento Google na pasta (DRIVE_PASTA_NOTICIAS) é uma notícia:
 *
 *  - o NOME do documento é o título;
 *  - a FOTOGRAFIA DE CAPA é uma imagem (JPG ou PNG) posta na mesma pasta com
 *    o mesmo nome do documento ("Regata JBM.jpg" para o documento "Regata
 *    JBM"); a descrição dessa imagem no Drive é o texto alternativo. Sem
 *    ela, serve uma imagem no topo do documento, antes do primeiro parágrafo;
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
 * A estas juntam-se sempre os artigos do Clube guardados no site
 * (`src/content/artigos.ts`). Um documento do Drive com o mesmo título de um
 * artigo, ou que o artigo diz substituir, não aparece.
 *
 * Sem Drive configurado, em vez dos documentos mostram-se as notícias de
 * recurso de `src/content/noticias.ts`.
 */

import "server-only";
import { artigosDoClube } from "@/content/artigos";
import {
  capasTrocadas,
  noticiasLocais,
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
  /** Falso enquanto o site não está ligado ao Drive (notícias de recurso). */
  doDrive: boolean;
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

const IMAGEM = /^image\/(jpeg|png|webp)$/;

/** A imagem da pasta que é a capa de uma notícia: tem o mesmo nome. */
function capaDaPasta(f: FicheiroDrive, titulo: string): Noticia["capa"] {
  const meta = f.imageMediaMetadata ?? {};
  let largura = meta.width || 1600;
  let altura = meta.height || 1067;
  if (meta.rotation === 1 || meta.rotation === 3) {
    [largura, altura] = [altura, largura];
  }
  return {
    src: `/api/drive/foto/${f.id}/${Date.parse(f.modifiedTime).toString(36)}`,
    alt: f.description?.trim() || titulo,
    largura,
    altura,
  };
}

const semExtensao = (nome: string) => nome.replace(/\.[a-z0-9]{2,5}$/i, "");

function paraNoticia(
  f: FicheiroDrive,
  html: string,
  imagemDaPasta?: FicheiroDrive,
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

  // A imagem com o mesmo nome na pasta é a capa; sem ela, a imagem antes
  // de qualquer texto.
  let capa = imagemDaPasta && capaDaPasta(imagemDaPasta, titulo);
  const topo = corpo[0];
  if (!capa && topo && typeof topo !== "string" && topo.tipo === "imagem") {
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

/** As imagens soltas na pasta das notícias: são as capas. */
export async function imagensDaPasta(pasta: string) {
  return (await listarPasta(pasta)).filter((f) => IMAGEM.test(f.mimeType));
}

async function lerPasta(pasta: string): Promise<Noticias> {
  const ficheiros = await listarPasta(pasta);
  const documentos = ficheiros.filter(
    (f) => f.mimeType === DOCUMENTO_GOOGLE && !/^\s*\[?rascunho/i.test(f.name),
  );
  const capas = new Map(
    ficheiros
      .filter((f) => IMAGEM.test(f.mimeType))
      .map((f) => [criarSlug(semExtensao(f.name)), f]),
  );

  const lidas = await Promise.all(
    documentos.map(async (f) => {
      const noticia = paraNoticia(
        f,
        await exportarHtml(f.id),
        capas.get(criarSlug(f.name)),
      );
      return noticia && { ...noticia, criado: f.createdTime };
    }),
  );

  // Os artigos do Clube tomam o lugar dos documentos com o mesmo título e
  // dos que dizem substituir.
  const doDrive = lidas
    .filter((n) => n !== null)
    .filter((n) => !ocupados.has(criarSlug(n.titulo)));

  // Mais recente primeiro; o mesmo dia desempata pela hora de criação (os
  // artigos do site, sem hora, ficam pela ordem em que estão escritos).
  const ordenadas = [
    ...artigos.map((n, i) => ({ ...n, criado: `9999-${String(999 - i)}` })),
    ...doDrive,
  ].sort(
    (a, b) => b.data.localeCompare(a.data) || b.criado.localeCompare(a.criado),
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
    const imagem = capasTrocadas[slug] ?? n.imagem;
    return { ...n, slug, imagem };
  });

  return { noticias: comSlug.reverse(), doDrive: true };
}

/** Os artigos do Clube, sem o campo que só serve para arrumar. */
const artigos: Omit<Noticia, "slug">[] = artigosDoClube.map((a) => {
  const { substitui, ...n } = a;
  void substitui;
  return n;
});

/** Endereços que os artigos do Clube ocupam ou substituem. */
const ocupados = new Set(
  artigosDoClube.flatMap((a) => [criarSlug(a.titulo), ...(a.substitui ?? [])]),
);

const porData = (a: Noticia, b: Noticia) => b.data.localeCompare(a.data);

const artigosComEndereco = (): Noticia[] =>
  artigos.map((n) => ({ ...n, slug: criarSlug(n.titulo) })).sort(porData);

export async function obterNoticias(): Promise<Noticias> {
  const pasta = process.env.DRIVE_PASTA_NOTICIAS;
  if (!driveConfigurado(pasta)) {
    // Sem Drive: os artigos do Clube e as notícias de recurso.
    return {
      noticias: [
        ...artigosComEndereco(),
        ...noticiasLocais.filter((n) => !ocupados.has(n.slug)),
      ].sort(porData),
      doDrive: false,
    };
  }
  // Se o Drive falhar, os artigos do Clube continuam a ver-se.
  return lerDoDrive(() => lerPasta(pasta), {
    noticias: artigosComEndereco(),
    doDrive: true,
  });
}

export async function obterNoticia(slug: string) {
  const { noticias } = await obterNoticias();
  const noticia = noticias.find((n) => n.slug === slug);
  return { noticia, noticias };
}
