import "server-only";
import sharp from "sharp";

/**
 * VERIFICAÇÃO DO COMPROVATIVO
 *
 * O tipo de ficheiro que o navegador declara (e a extensão do nome) é
 * escolhido por quem envia: um executável chamado "comprovativo.pdf" chega
 * como "application/pdf". Por isso o tipo decide-se aqui pelos primeiros
 * bytes do próprio ficheiro, a "assinatura" de cada formato:
 *
 *   PDF   "%PDF-" no primeiro KB (a norma tolera lixo antes do cabeçalho)
 *   JPG   FF D8 FF
 *   PNG   89 50 4E 47 0D 0A 1A 0A
 *   WEBP  "RIFF" nos bytes 0-3 e "WEBP" nos bytes 8-11
 *   HEIC  "ftyp" nos bytes 4-7 e uma marca HEIF nos bytes 8-11 (as fotografias
 *         do iPhone)
 *
 * Depois, consoante o tipo:
 *
 *   - JPG, PNG e WEBP são abertos e desenhados de novo como JPG. Se a imagem
 *     não abrir, é recusada: só os bytes iniciais certos não chegam. A cópia
 *     nova não leva nada além dos píxeis: perde os metadados (incluindo a
 *     localização GPS das fotografias do telemóvel) e qualquer coisa
 *     escondida depois da imagem. Fica com 3000 px no lado maior, no máximo.
 *   - PDF: recusa-se o que tem conteúdo ativo (programas JavaScript, ações
 *     que abrem outros programas, ficheiros embutidos). Um comprovativo de
 *     banco nunca tem nada disto. É uma pesquisa de texto: apanha os casos
 *     simples e os nomes escritos com códigos (#4A#53 = JS), mas não o que
 *     estiver dentro de partes comprimidas do PDF. Não substitui o cuidado de
 *     quem o abre: o leitor de PDF da tesouraria deve estar atualizado.
 *   - HEIC passa como veio: a biblioteca de imagem do site não lê HEIC (o
 *     formato usa um codec com patentes), por isso só se verifica a
 *     assinatura.
 *
 * O nome do anexo usa a extensão do tipo verdadeiro, nunca a do nome
 * original.
 */

export type TipoComprovativo = "pdf" | "jpg" | "png" | "webp" | "heic";

/** Tamanho máximo aceite, antes de qualquer conversão. */
export const COMPROVATIVO_MAX_BYTES = 3 * 1024 * 1024;

/** Lado maior das imagens depois de redesenhadas. */
const LADO_MAXIMO = 3000;

/** Uma imagem com mais píxeis do que isto é recusada antes de ser aberta. */
const PIXEIS_MAXIMOS = 50_000_000;

/** Marcas HEIF/HEIC que os telemóveis escrevem nos bytes 8-11. */
const MARCAS_HEIF = new Set([
  "heic",
  "heix",
  "heim",
  "heis",
  "hevc",
  "hevx",
  "mif1",
  "msf1",
]);

const ascii = (b: Uint8Array, inicio: number, fim: number) =>
  String.fromCharCode(...b.subarray(inicio, fim));

const comeca = (b: Uint8Array, assinatura: number[]) =>
  b.length >= assinatura.length && assinatura.every((v, i) => b[i] === v);

/** O tipo do ficheiro pelos primeiros bytes, ou `null` se não for aceite. */
export function tipoPeloConteudo(b: Uint8Array): TipoComprovativo | null {
  if (comeca(b, [0xff, 0xd8, 0xff])) return "jpg";
  if (comeca(b, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) {
    return "png";
  }
  if (
    b.length >= 12 &&
    ascii(b, 0, 4) === "RIFF" &&
    ascii(b, 8, 12) === "WEBP"
  ) {
    return "webp";
  }
  if (
    b.length >= 12 &&
    ascii(b, 4, 8) === "ftyp" &&
    MARCAS_HEIF.has(ascii(b, 8, 12))
  ) {
    return "heic";
  }
  if (Buffer.from(b.subarray(0, 1024)).includes("%PDF-", 0, "latin1")) {
    return "pdf";
  }
  return null;
}

/**
 * Nomes de PDF que indicam conteúdo ativo. `\b` no fim para "/JS" não
 * apanhar "/JSON".
 */
const PDF_ATIVO = /\/(JavaScript|JS|Launch|EmbeddedFiles?|RichMedia)\b/;

/** Diz que conteúdo ativo o PDF tem, ou `null` se não encontrar nenhum. */
export function conteudoAtivoNoPdf(b: Uint8Array): string | null {
  // Os nomes do PDF podem ter caracteres escritos como #xx (/J#61vaScript):
  // desfazem-se antes de procurar.
  const texto = Buffer.from(b)
    .toString("latin1")
    .replace(/#([0-9A-Fa-f]{2})/g, (_, h: string) =>
      String.fromCharCode(parseInt(h, 16)),
    );
  return PDF_ATIVO.exec(texto)?.[1] ?? null;
}

export type ComprovativoPreparado =
  | { ok: true; tipo: TipoComprovativo; conteudo: Buffer; extensao: string }
  | { ok: false; erro: string };

const RECUSADO_TIPO =
  "O comprovativo tem de ser um PDF ou uma fotografia (JPG, PNG, WEBP ou HEIC).";

/** Verifica o comprovativo e devolve-o pronto a anexar ao email. */
export async function prepararComprovativo(
  bytes: Buffer,
): Promise<ComprovativoPreparado> {
  if (bytes.length === 0) {
    return { ok: false, erro: "O comprovativo está vazio." };
  }
  if (bytes.length > COMPROVATIVO_MAX_BYTES) {
    return { ok: false, erro: "O comprovativo tem de ter menos de 3 MB." };
  }

  const tipo = tipoPeloConteudo(bytes);
  if (!tipo) return { ok: false, erro: RECUSADO_TIPO };

  if (tipo === "pdf") {
    const ativo = conteudoAtivoNoPdf(bytes);
    if (ativo) {
      console.warn("[comprovativo] PDF recusado por conteúdo ativo:", ativo);
      return {
        ok: false,
        erro: "Este PDF tem conteúdo ativo (programas ou ficheiros embutidos) e não o podemos aceitar. Envie o PDF tal como o banco o deu, ou uma fotografia do comprovativo.",
      };
    }
    return { ok: true, tipo, conteudo: bytes, extensao: "pdf" };
  }

  if (tipo === "heic") {
    return { ok: true, tipo, conteudo: bytes, extensao: "heic" };
  }

  try {
    const conteudo = await sharp(bytes, {
      limitInputPixels: PIXEIS_MAXIMOS,
      failOn: "error",
    })
      .rotate() // aplica a rotação do telemóvel antes de perder os metadados
      .resize({
        width: LADO_MAXIMO,
        height: LADO_MAXIMO,
        fit: "inside",
        withoutEnlargement: true,
      })
      .jpeg({ quality: 85 })
      .toBuffer();
    return { ok: true, tipo, conteudo, extensao: "jpg" };
  } catch (erro) {
    console.warn("[comprovativo] imagem que não abre:", tipo, String(erro));
    return {
      ok: false,
      erro: "Não conseguimos abrir esta imagem. Tire outra fotografia ou envie o PDF do banco.",
    };
  }
}
