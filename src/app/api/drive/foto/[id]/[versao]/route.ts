/**
 * Serve as fotografias da pasta "Galeria" do Drive.
 *
 * A galeria aponta para /api/drive/foto/<id>/<versão>, e o otimizador de
 * imagens do Next pede a fotografia aqui para a reduzir ao tamanho certo.
 * Só serve ficheiros que estejam na pasta da galeria — não é um proxy para
 * qualquer ficheiro do Drive.
 */

import { lerConteudo } from "@/lib/drive";
import { fotosDoDrive } from "@/lib/galeria";

export async function GET(
  _pedido: Request,
  { params }: { params: Promise<{ id: string; versao: string }> },
) {
  const { id } = await params;
  if (
    !/^[\w-]+$/.test(id) ||
    !(await fotosDoDrive()).some((f) => f.id === id)
  ) {
    return new Response("Não encontrada", { status: 404 });
  }

  const original = await lerConteudo(id);
  return new Response(original.body, {
    headers: {
      "Content-Type": original.headers.get("Content-Type") ?? "image/jpeg",
      // O endereço muda quando a fotografia muda: pode guardar-se para sempre.
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
