/**
 * "Atualizar agora": quem acabou de publicar no Drive abre
 * /api/drive/atualizar e o site volta a ler o Drive logo no pedido
 * seguinte, sem esperar pelos 10 minutos.
 *
 * Não precisa de senha: o pior que alguém pode fazer é obrigar o site a
 * reler o Drive — e mesmo isso no máximo uma vez a cada 20 segundos.
 */

import { revalidatePath, revalidateTag } from "next/cache";
import { ETIQUETA } from "@/lib/drive";

let ultima = 0;
const INTERVALO = 20_000;

const pagina = (titulo: string, texto: string) =>
  new Response(
    `<!doctype html><html lang="pt"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${titulo}</title>
<style>body{font:17px/1.6 system-ui,sans-serif;max-width:34rem;margin:15vh auto;padding:0 1.5rem;color:#171716}
h1{font-size:1.6rem;letter-spacing:-.02em;margin:0 0 .5rem}a{color:inherit}ul{padding-left:1.2rem}
@media (prefers-color-scheme:dark){body{background:#0e0e0d;color:#f7f7f5}}</style></head>
<body><h1>${titulo}</h1><p>${texto}</p>
<ul><li><a href="/noticias">Notícias</a></li><li><a href="/relatorios-e-contas">Relatórios e contas</a></li><li><a href="/">Página inicial</a></li></ul>
</body></html>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    },
  );

export async function GET() {
  const agora = Date.now();
  if (agora - ultima < INTERVALO) {
    return pagina(
      "Já está a atualizar",
      "O site foi atualizado há poucos segundos. As alterações do Drive já aparecem nas páginas.",
    );
  }
  ultima = agora;

  // Deita fora as leituras do Drive guardadas e as páginas já feitas: a
  // próxima visita a cada página volta a ler o Drive.
  revalidateTag(ETIQUETA, { expire: 0 });
  revalidatePath("/", "layout");

  return pagina(
    "Site atualizado",
    "As alterações feitas no Google Drive já aparecem no site. Abra a página que quer ver:",
  );
}
