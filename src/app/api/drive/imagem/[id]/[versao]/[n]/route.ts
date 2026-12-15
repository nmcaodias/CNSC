/**
 * Serve as imagens das notícias escritas no Google Docs.
 *
 * O Drive exporta as imagens embutidas no HTML do documento. Em vez de as
 * pôr inteiras na página, a notícia aponta para aqui
 * (/api/drive/imagem/<documento>/<versão>/<n.º>) e esta rota tira a imagem
 * n.º <n> do documento. Só serve documentos que estejam na pasta das
 * notícias — não é um proxy para qualquer ficheiro do Drive.
 */

import {
  driveConfigurado,
  DOCUMENTO_GOOGLE,
  exportarHtml,
  listarPasta,
} from "@/lib/drive";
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

  const naPasta = (await listarPasta(pasta)).some(
    (f) => f.id === id && f.mimeType === DOCUMENTO_GOOGLE,
  );
  if (!naPasta) return new Response("Não encontrada", { status: 404 });

  const imagem = imagensDe(lerDocumentoGoogle(await exportarHtml(id)).blocos)[
    indice
  ];
  const partes = imagem?.src.match(/^data:(image\/[\w+.-]+);base64,(.+)$/);
  if (!partes) return new Response("Não encontrada", { status: 404 });

  return new Response(Buffer.from(partes[2], "base64"), {
    headers: {
      "Content-Type": partes[1],
      // O endereço muda quando o documento muda: pode guardar-se para sempre.
      "Cache-Control": "public, max-age=31536000, immutable",
      // No Netlify, a cópia guardada é partilhada por todos os servidores
      // (durable): a fotografia só é lida do Drive uma vez, e não uma vez
      // por servidor, o que poupa execuções da função.
      "Netlify-CDN-Cache-Control":
        "public, durable, max-age=31536000, immutable",
    },
  });
}
