/**
 * Leitura de pastas públicas do Google Drive.
 *
 * O site não guarda os relatórios nem as notícias: lê-os de pastas do Drive
 * do clube, partilhadas como "Qualquer pessoa com o link pode ver". Cada
 * página volta a ler o Drive no máximo uma vez por hora (ver
 * `REVALIDAR`), por isso o que se põe na pasta aparece no site sozinho, sem
 * publicar o site de novo.
 *
 * Variáveis de ambiente (ver `.env.example`):
 *   GOOGLE_API_KEY             chave da Google Cloud com a Drive API ativa
 *   DRIVE_PASTA_RELATORIOS     id da pasta "Relatórios e contas"
 *   DRIVE_PASTA_NOTICIAS       id da pasta "Notícias"
 *   DRIVE_FOLHA_CONTAS         id da folha de cálculo "Contas do clube"
 *   DRIVE_PASTA_GALERIA        id da pasta "Galeria"
 *   DRIVE_PASTA_CONTAS         id de outra pasta "Contas em pormenor"
 *                              (opcional: a do clube já está no código)
 *
 * Sem estas variáveis o site continua a funcionar com o conteúdo de
 * `src/content/` — é o que acontece em desenvolvimento.
 *
 * Só corre no servidor: a chave nunca chega ao navegador.
 */

import "server-only";

/**
 * Segundos entre leituras do Drive. As páginas exportam o mesmo número.
 *
 * Uma hora, e não um minuto: no Netlify cada vez que uma página é refeita
 * gasta créditos de computação. Quem publica e tem pressa abre
 * /api/drive/atualizar, e a alteração aparece logo.
 */
export const REVALIDAR = 3600;

/** Etiqueta de cache de todas as leituras do Drive. */
export const ETIQUETA = "drive";

// DRIVE_API_URL só serve para testar contra um servidor falso.
const API = process.env.DRIVE_API_URL ?? "https://www.googleapis.com/drive/v3";

export const PASTA = "application/vnd.google-apps.folder";
export const DOCUMENTO_GOOGLE = "application/vnd.google-apps.document";

export type FicheiroDrive = {
  id: string;
  name: string;
  mimeType: string;
  createdTime: string;
  modifiedTime: string;
  description?: string;
  webViewLink?: string;
  /**
   * Só nas imagens: uma miniatura que o próprio Google gera, válida por
   * algumas horas. Acaba em "=s220" (o lado maior); trocando o número tem-se
   * a fotografia já reduzida, sem descarregar o original.
   */
  thumbnailLink?: string;
  /** Só nas fotografias: tamanho em píxeis e rodagem feita no Drive. */
  imageMediaMetadata?: { width?: number; height?: number; rotation?: number };
};

/** Diz se há chave e pasta para ler. Sem isso usa-se o conteúdo local. */
export function driveConfigurado(pasta: string | undefined): pasta is string {
  return Boolean(process.env.GOOGLE_API_KEY && pasta);
}

async function pedir(url: string): Promise<Response> {
  const resposta = await fetch(url, {
    // A chave vai no cabeçalho e não no endereço, para não aparecer em
    // registos nem em chaves de cache.
    headers: { "X-Goog-Api-Key": process.env.GOOGLE_API_KEY ?? "" },
    // A etiqueta deixa /api/drive/atualizar deitar fora estas leituras.
    next: { revalidate: REVALIDAR, tags: [ETIQUETA] },
  });
  if (!resposta.ok) {
    const corpo = await resposta.text().catch(() => "");
    throw new Error(
      `Google Drive respondeu ${resposta.status} a ${url.split("?")[0]}: ${corpo.slice(0, 300)}`,
    );
  }
  return resposta;
}

/** Ficheiros e pastas diretamente dentro de uma pasta (sem descer). */
export async function listarPasta(pasta: string): Promise<FicheiroDrive[]> {
  const ficheiros: FicheiroDrive[] = [];
  let pagina: string | undefined;

  do {
    const params = new URLSearchParams({
      q: `'${pasta.replace(/'/g, "\\'")}' in parents and trashed = false`,
      fields:
        "nextPageToken,files(id,name,mimeType,createdTime,modifiedTime,description,webViewLink,thumbnailLink,imageMediaMetadata(width,height,rotation))",
      orderBy: "name",
      pageSize: "1000",
      supportsAllDrives: "true",
      includeItemsFromAllDrives: "true",
    });
    if (pagina) params.set("pageToken", pagina);

    const dados = (await (await pedir(`${API}/files?${params}`)).json()) as {
      files?: FicheiroDrive[];
      nextPageToken?: string;
    };
    ficheiros.push(...(dados.files ?? []));
    pagina = dados.nextPageToken;
  } while (pagina);

  return ficheiros;
}

/** Um Documento Google exportado como HTML. */
export async function exportarHtml(id: string): Promise<string> {
  const params = new URLSearchParams({ mimeType: "text/html" });
  return (await pedir(`${API}/files/${id}/export?${params}`)).text();
}

/** A primeira folha de uma Folha de cálculo Google, em CSV. */
export async function exportarCsv(id: string): Promise<string> {
  const params = new URLSearchParams({ mimeType: "text/csv" });
  return (await pedir(`${API}/files/${id}/export?${params}`)).text();
}

/**
 * O texto de um ficheiro pequeno (um CSV, por exemplo), tal como está no
 * Drive. Passa pela cache das leituras, como as listas das pastas.
 */
export async function lerTexto(id: string): Promise<string> {
  return (await pedir(`${API}/files/${id}?alt=media`)).text();
}

/**
 * O conteúdo de um ficheiro (uma fotografia, por exemplo), tal como está no
 * Drive. Não passa pela cache das leituras: uma foto pode ter vários MB, e
 * quem a guarda é o otimizador de imagens do Next.
 *
 * Quando uma página pede várias fotografias de uma vez, o Drive recusa
 * algumas por excesso de pedidos (403 ou 429). Espera-se um pouco e
 * tenta-se outra vez, em vez de deixar a fotografia em branco.
 */
export async function lerConteudo(id: string): Promise<Response> {
  const esperas = [400, 1200, 2500];
  for (let tentativa = 0; ; tentativa++) {
    const resposta = await fetch(`${API}/files/${id}?alt=media`, {
      headers: { "X-Goog-Api-Key": process.env.GOOGLE_API_KEY ?? "" },
      cache: "no-store",
    });
    if (resposta.ok) return resposta;

    const passageiro = [403, 429, 500, 502, 503].includes(resposta.status);
    const espera = esperas[tentativa];
    if (!passageiro || espera === undefined) {
      throw new Error(`Google Drive respondeu ${resposta.status} a ${id}`);
    }
    // Sem esperar: o Next duplica o corpo da resposta, e esperar pelo
    // cancelamento de uma das cópias pode nunca acabar.
    void resposta.body?.cancel().catch(() => {});
    await new Promise((feito) => setTimeout(feito, espera));
  }
}

/**
 * Uma fotografia do Drive já reduzida pelo Google a `lado` px no lado maior,
 * a partir da miniatura (`thumbnailLink`). Muito mais leve que o original:
 * uma foto de telemóvel de 5 MB chega com umas centenas de KB. Devolve
 * `null` se não houver miniatura ou ela já não servir (o endereço expira
 * em horas); quem chama lê então o original com `lerConteudo`.
 */
export async function lerMiniatura(
  f: FicheiroDrive,
  lado: number,
): Promise<Buffer | null> {
  const link = f.thumbnailLink;
  if (!link || !/=s\d+$/.test(link)) return null;
  try {
    const resposta = await fetch(link.replace(/=s\d+$/, `=s${lado}`), {
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    const tipo = resposta.headers.get("Content-Type") ?? "";
    if (!resposta.ok || !tipo.startsWith("image/")) {
      void resposta.body?.cancel().catch(() => {});
      return null;
    }
    return Buffer.from(await resposta.arrayBuffer());
  } catch {
    return null;
  }
}

/** Endereço para ver um ficheiro no Drive (só leitura para quem não é dono). */
export function enderecoParaVer(f: FicheiroDrive): string {
  return f.webViewLink ?? `https://drive.google.com/file/d/${f.id}/view`;
}

/**
 * Corre uma leitura do Drive. Durante o `next build` uma falha não parte a
 * construção: devolve `recurso` e avisa. Depois, com o site no ar, a falha
 * propaga-se — e o Next continua a servir a última versão boa da página em
 * vez de a trocar por uma vazia.
 */
export async function lerDoDrive<T>(
  ler: () => Promise<T>,
  recurso: T,
): Promise<T> {
  try {
    return await ler();
  } catch (erro) {
    if (process.env.NEXT_PHASE === "phase-production-build") {
      console.warn("[drive] leitura falhou durante a construção:", erro);
      return recurso;
    }
    throw erro;
  }
}
