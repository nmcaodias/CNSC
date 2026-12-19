/**
 * Serve as fotografias da pasta "Galeria" do Drive e as fotografias de capa
 * da pasta "Notícias".
 *
 * A galeria aponta para /api/drive/foto/<id>/<versão>, e o otimizador de
 * imagens do Next pede a fotografia aqui para a reduzir ao tamanho certo.
 * Esta rota não dá o original: dá uma cópia com no máximo 2048 px, lida do
 * Drive uma vez e guardada no disco (`src/lib/fotos-reduzidas.ts`).
 * Só serve imagens que estejam nessas pastas — não é um proxy para qualquer
 * ficheiro do Drive.
 */

import {
  driveConfigurado,
  lerConteudo,
  lerMiniatura,
  type FicheiroDrive,
} from "@/lib/drive";
import { fotoReduzida, LADO_MAXIMO, tipoDe } from "@/lib/fotos-reduzidas";
import { imagensDaGaleria } from "@/lib/galeria";
import { imagensDaPasta } from "@/lib/noticias";

async function procurar(id: string): Promise<FicheiroDrive | undefined> {
  const galeria = process.env.DRIVE_PASTA_GALERIA;
  if (driveConfigurado(galeria)) {
    const f = (await imagensDaGaleria(galeria)).find(
      ({ ficheiro }) => ficheiro.id === id,
    );
    if (f) return f.ficheiro;
  }
  const noticias = process.env.DRIVE_PASTA_NOTICIAS;
  if (driveConfigurado(noticias)) {
    return (await imagensDaPasta(noticias)).find((f) => f.id === id);
  }
}

export async function GET(
  _pedido: Request,
  { params }: { params: Promise<{ id: string; versao: string }> },
) {
  const { id } = await params;
  const ficheiro = /^[\w-]+$/.test(id) ? await procurar(id) : undefined;
  if (!ficheiro) return new Response("Não encontrada", { status: 404 });

  const versao = Date.parse(ficheiro.modifiedTime).toString(36);
  const foto = await fotoReduzida(
    `${id}-${versao}`,
    async () =>
      // A miniatura do Google já vem reduzida; o original só se ela falhar.
      (await lerMiniatura(ficheiro, LADO_MAXIMO)) ??
      Buffer.from(await (await lerConteudo(id)).arrayBuffer()),
  );

  return new Response(new Uint8Array(foto), {
    headers: {
      "Content-Type": tipoDe(foto) ?? "image/jpeg",
      // O endereço muda quando a fotografia muda: pode guardar-se para sempre.
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
