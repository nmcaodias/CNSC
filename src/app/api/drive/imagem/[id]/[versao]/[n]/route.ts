/**
 * Serve as imagens das notícias escritas no Google Docs.
 *
 * O Drive exporta as imagens embutidas no HTML do documento. Em vez de as
 * pôr inteiras na página, a notícia aponta para aqui
 * (/api/drive/imagem/<documento>/<versão>/<n.º>) e esta rota tira a imagem
 * n.º <n> do documento. Só serve documentos que estejam na pasta das
 * notícias — não é um proxy para qualquer ficheiro do Drive.
 *
 * Como as fotografias da galeria, a imagem fica com no máximo 2048 px e é guardada
 * no disco (`src/lib/fotos-reduzidas.ts`): o documento só é aberto e a
 * imagem só é reduzida da primeira vez.
 */

import {
  driveConfigurado,
  DOCUMENTO_GOOGLE,
  exportarHtml,
  listarPasta,
} from "@/lib/drive";
import { fotoReduzida, tipoDe } from "@/lib/fotos-reduzidas";
import { imagensDe, lerDocumentoGoogle } from "@/lib/google-docs";

export async function GET(
  _pedido: Request,
  { params }: { params: Promise<{ id: string; versao: string; n: string }> },
) {
  const { id, n } = await params;
  const pasta = process.env.DRIVE_PASTA_NOTICIAS;
  const indice = Number(n);
  if (
    !driveConfigurado(pasta) ||
    !/^[\w-]+$/.test(id) ||
    !Number.isInteger(indice)
  ) {
    return new Response("Não encontrada", { status: 404 });
  }

  const documento = (await listarPasta(pasta)).find(
    (f) => f.id === id && f.mimeType === DOCUMENTO_GOOGLE,
  );
  if (!documento) return new Response("Não encontrada", { status: 404 });

  const versao = Date.parse(documento.modifiedTime).toString(36);
  const foto = await fotoReduzida(
    `doc-${id}-${versao}-${indice}`,
    async () => {
      const imagem = imagensDe(
        lerDocumentoGoogle(await exportarHtml(id)).blocos,
      )[indice];
      const partes = imagem?.src.match(/^data:image\/[\w+.-]+;base64,(.+)$/);
      if (!partes) throw new SemImagem();
      return Buffer.from(partes[1], "base64");
    },
  ).catch((erro) => {
    if (erro instanceof SemImagem) return null;
    throw erro;
  });
  if (!foto) return new Response("Não encontrada", { status: 404 });

  return new Response(new Uint8Array(foto), {
    headers: {
      "Content-Type": tipoDe(foto) ?? "image/jpeg",
      // O endereço muda quando o documento muda: pode guardar-se para sempre.
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}

class SemImagem extends Error {}
