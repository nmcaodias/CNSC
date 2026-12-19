/**
 * Fotografias do Drive reduzidas uma vez e guardadas no disco do servidor.
 *
 * As fotografias que se põem no Drive vêm muitas vezes do telemóvel, com
 * 4000 px e vários MB. Antes, o otimizador de imagens do Next ia buscá-las
 * inteiras ao Drive para cada tamanho pedido (a miniatura e depois o visor)
 * e abria-as inteiras na memória: com a galeria aberta eram dezenas de
 * downloads de vários MB e dezenas de fotografias enormes abertas ao mesmo
 * tempo, e no servidor partilhado do Hostinger muitas ficavam em branco.
 *
 * Agora cada fotografia é lida do Drive uma vez, com no máximo
 * `LADO_MAXIMO` px, e fica guardada no disco. Se já vier desse tamanho (a
 * miniatura que o Google gera), guarda-se tal como vem, sem gastar
 * processador. Só um original grande é reduzido aqui, e no máximo
 * `EM_SIMULTANEO` de cada vez. Dois pedidos da mesma fotografia esperam
 * pela mesma leitura. O otimizador do Next parte depois desta cópia
 * pequena, o que é rápido.
 */

import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/** O lado maior da cópia guardada: chega para o visor em ecrã grande. */
export const LADO_MAXIMO = 2048;

/** Uma cópia já pequena maior do que isto ainda é reduzida. */
const PESO_MAXIMO = 1_500_000;

const EM_SIMULTANEO = 2;

// FOTOS_CACHE só serve para os testes apontarem para uma pasta temporária.
const PASTA =
  process.env.FOTOS_CACHE ??
  path.join(process.cwd(), ".next", "cache", "fotos-drive");

let ativas = 0;
const fila: (() => void)[] = [];

async function naVez<T>(fazer: () => Promise<T>): Promise<T> {
  if (ativas >= EM_SIMULTANEO) {
    await new Promise<void>((avancar) => fila.push(avancar));
  }
  ativas++;
  try {
    return await fazer();
  } finally {
    ativas--;
    fila.shift()?.();
  }
}

/** O tipo da imagem, pelos primeiros bytes. */
export function tipoDe(imagem: Buffer): string | undefined {
  if (imagem[0] === 0xff && imagem[1] === 0xd8) return "image/jpeg";
  if (imagem.subarray(0, 4).toString("latin1") === "\x89PNG") {
    return "image/png";
  }
  if (
    imagem.subarray(0, 4).toString("latin1") === "RIFF" &&
    imagem.subarray(8, 12).toString("latin1") === "WEBP"
  ) {
    return "image/webp";
  }
}

/**
 * Uma imagem com no máximo `LADO_MAXIMO` px, já direita (rodagem do EXIF).
 * Se já for pequena e leve, devolve-a tal como está.
 */
export async function reduzir(original: Buffer): Promise<Buffer> {
  const meta = await sharp(original).metadata();
  const lado = Math.max(meta.width ?? Infinity, meta.height ?? Infinity);
  const direita = !meta.orientation || meta.orientation === 1;
  if (
    tipoDe(original) &&
    lado <= LADO_MAXIMO &&
    direita &&
    original.length <= PESO_MAXIMO
  ) {
    return original;
  }

  return naVez(() =>
    sharp(original, { failOn: "none" })
      .rotate()
      .resize({
        width: LADO_MAXIMO,
        height: LADO_MAXIMO,
        fit: "inside",
        withoutEnlargement: true,
      })
      .jpeg({ quality: 85 })
      .toBuffer(),
  );
}

const emCurso = new Map<string, Promise<Buffer>>();

/**
 * A cópia reduzida guardada com esta chave; se ainda não existir, lê a
 * imagem com `obter`, reduz se for preciso e guarda. A chave tem de mudar
 * quando a fotografia muda (leva a data de modificação do Drive).
 */
export function fotoReduzida(
  chave: string,
  obter: () => Promise<Buffer>,
): Promise<Buffer> {
  if (!/^[\w-]+$/.test(chave)) throw new Error(`Chave inválida: ${chave}`);
  const ficheiro = path.join(PASTA, `${chave}.img`);

  const aCaminho = emCurso.get(chave);
  if (aCaminho) return aCaminho;

  const pedido = (async () => {
    const guardada = await readFile(ficheiro).catch(() => null);
    if (guardada) return guardada;

    const reduzida = await reduzir(await obter());

    // Gravar é uma ajuda, não uma condição: sem disco, serve-se na mesma.
    try {
      await mkdir(PASTA, { recursive: true });
      const temporario = `${ficheiro}.${process.pid}.${Date.now()}`;
      await writeFile(temporario, reduzida);
      await rename(temporario, ficheiro);
    } catch (erro) {
      console.warn("[fotos] não foi possível guardar", chave, erro);
    }
    return reduzida;
  })().finally(() => emCurso.delete(chave));

  emCurso.set(chave, pedido);
  return pedido;
}
