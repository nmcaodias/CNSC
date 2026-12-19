/**
 * "Atualizar agora": quem acabou de publicar no Drive carrega no ↻ do
 * rodapé (que faz um POST aqui e recarrega a página onde está) ou abre
 * /api/drive/atualizar. O site volta a ler o Drive logo no pedido seguinte,
 * sem esperar pela hora.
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
<style>body{font:17px/1.6 system-ui,sans-serif;max-width:34rem;margin:15vh auto;padding:0 1.5rem;background:#0e0e0d;color:#f7f7f5;color-scheme:dark}
h1{font-size:1.6rem;letter-spacing:-.02em;margin:0 0 .5rem}a{color:inherit}ul{padding-left:1.2rem}</style></head>
<body><h1>${titulo}</h1><p>${texto}</p>
<ul><li><a href="/noticias">Notícias</a></li><li><a href="/transparencia">Portal da transparência</a></li><li><a href="/">Página inicial</a></li></ul>
</body></html>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    },
  );

/** Falso se o site já foi atualizado há menos de 20 segundos. */
function atualizar(): boolean {
  const agora = Date.now();
  if (agora - ultima < INTERVALO) return false;
  ultima = agora;

  // Deita fora as leituras do Drive guardadas e as páginas já feitas: a
  // próxima visita a cada página volta a ler o Drive.
  revalidateTag(ETIQUETA, { expire: 0 });
  revalidatePath("/", "layout");
  return true;
}

/** O botão do rodapé: atualiza e a página recarrega-se sozinha. */
export async function POST() {
  return Response.json(
    { atualizado: atualizar() },
    { headers: { "Cache-Control": "no-store" } },
  );
}

/** Quem abre o endereço no navegador vê uma página a dizer que está feito. */
export async function GET() {
  if (!atualizar()) {
    return pagina(
      "Já está a atualizar",
      "O site foi atualizado há poucos segundos. As alterações do Drive já aparecem nas páginas.",
    );
  }
  return pagina(
    "Site atualizado",
    "As alterações feitas no Google Drive já aparecem no site. Abra a página que quer ver:",
  );
}
