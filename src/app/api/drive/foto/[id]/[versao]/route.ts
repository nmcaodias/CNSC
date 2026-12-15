/**
 * Serve as fotografias da pasta "Galeria" do Drive e as fotografias de capa
 * da pasta "Notícias".
 *
 * A galeria aponta para /api/drive/foto/<id>/<versão>, e o otimizador de
 * imagens do Next pede a fotografia aqui para a reduzir ao tamanho certo.
 * Só serve imagens que estejam nessas pastas — não é um proxy para qualquer
 * ficheiro do Drive.
 */

import { driveConfigurado, lerConteudo } from "@/lib/drive";
import { fotosDoDrive } from "@/lib/galeria";
import { imagensDaPasta } from "@/lib/noticias";

async function serveEsta(id: string) {
  if ((await fotosDoDrive()).some((f) => f.id === id)) return true;
  const noticias = process.env.DRIVE_PASTA_NOTICIAS;
  return (
    driveConfigurado(noticias) &&
    (await imagensDaPasta(noticias)).some((f) => f.id === id)
  );
}

export async function GET(
  _pedido: Request,
  { params }: { params: Promise<{ id: string; versao: string }> },
) {
  const { id } = await params;
  if (!/^[\w-]+$/.test(id) || !(await serveEsta(id))) {
    return new Response("Não encontrada", { status: 404 });
  }

  const original = await lerConteudo(id);
  return new Response(original.body, {
    headers: {
      "Content-Type": original.headers.get("Content-Type") ?? "image/jpeg",
      // O endereço muda quando a fotografia muda: pode guardar-se para sempre.
      "Cache-Control": "public, max-age=31536000, immutable",
      // No Netlify, a cópia guardada é partilhada por todos os servidores
      // (durable): a fotografia só é lida do Drive uma vez, e não uma vez
      // por servidor, o que poupa execuções da função.
      "Netlify-CDN-Cache-Control":
        "public, durable, max-age=31536000, immutable",
    },
  });
}
