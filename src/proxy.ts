import { NextResponse, type NextRequest } from "next/server";
import { clube } from "@/content/clube";

/**
 * SITE "EM BREVE"
 *
 * Enquanto a variável de ambiente `SITE_EM_BREVE` existir no alojamento,
 * quem visita o site vê só uma página "Site em preparação", com o emblema e
 * o email do clube, e os motores de busca não indexam nada.
 *
 * O valor da variável é uma chave para espreitar: quem abrir
 * `https://clubenauticosantacruz.pt/?espreitar=<chave>` vê o site normal
 * durante 30 dias, nesse browser. Não há palavra-passe para escrever.
 *
 * Para abrir o site ao público, apaga-se a variável no hPanel e
 * reimplementa-se. Ver docs/deploy.md.
 */

const COOKIE = "cnsc-espreitar";
const TRINTA_DIAS = 60 * 60 * 24 * 30;

export function proxy(request: NextRequest) {
  const chave = process.env.SITE_EM_BREVE?.trim();
  if (!chave) return NextResponse.next();

  // Link para espreitar: guarda a chave num cookie e tira-a do endereço.
  const pedida = request.nextUrl.searchParams.get("espreitar");
  if (pedida !== null) {
    if (pedida === chave) {
      const limpo = request.nextUrl.clone();
      limpo.searchParams.delete("espreitar");
      const resposta = NextResponse.redirect(limpo);
      resposta.cookies.set(COOKIE, chave, {
        httpOnly: true,
        secure: request.nextUrl.protocol === "https:",
        sameSite: "lax",
        maxAge: TRINTA_DIAS,
        path: "/",
      });
      resposta.headers.set("X-Robots-Tag", "noindex, nofollow");
      return resposta;
    }
  } else if (request.cookies.get(COOKIE)?.value === chave) {
    const resposta = NextResponse.next();
    resposta.headers.set("X-Robots-Tag", "noindex, nofollow");
    return resposta;
  }

  return new NextResponse(paginaEmBreve(), {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Retry-After": "86400",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

function paginaEmBreve() {
  const { nome, contactos, redes } = clube;
  return `<!doctype html>
<html lang="pt">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${nome} · Em breve</title>
<link rel="icon" href="/icon.png">
<style>
  *{box-sizing:border-box}
  html,body{height:100%;margin:0}
  body{display:flex;align-items:center;justify-content:center;padding:2rem;
    font:17px/1.6 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
    background:#fff;color:#171716;text-align:center}
  main{max-width:32rem}
  img{width:96px;height:96px}
  .rotulo{margin:2rem 0 .75rem;font:500 .75rem/1 ui-monospace,SFMono-Regular,Menlo,monospace;
    letter-spacing:.18em;text-transform:uppercase;color:#74746f}
  h1{margin:0;font-size:clamp(2rem,6vw,2.75rem);line-height:1.1;letter-spacing:-.03em;font-weight:600}
  p{margin:1.25rem 0 0;color:#3f3f3c}
  a{color:inherit;text-decoration:underline;text-decoration-color:#d2d2cf;text-underline-offset:4px}
  a:hover{text-decoration-color:currentColor}
  .redes{margin-top:2rem;font-size:.9375rem;color:#74746f}
  .redes a{margin:0 .6rem}
  @media (prefers-color-scheme:dark){
    body{background:#0b0b0a;color:#f7f7f5}
    p{color:#d2d2cf}.rotulo,.redes{color:#a1a1a0}
    a{text-decoration-color:#3f3f3c}
  }
</style>
</head>
<body>
<main>
  <img src="/logo.png" alt="" width="96" height="96">
  <p class="rotulo">Em breve</p>
  <h1>O novo site do clube está quase pronto</h1>
  <p>Estamos a preparar o site do ${nome}. Até lá, escreva-nos para
    <a href="mailto:${contactos.email}">${contactos.email}</a>.</p>
  <p class="redes">
    <a href="${redes.instagram}" rel="noopener">Instagram</a>
    <a href="${redes.facebook}" rel="noopener">Facebook</a>
  </p>
</main>
</body>
</html>`;
}

export const config = {
  matcher: [
    /*
     * Tudo menos:
     * - _next/static e _next/image (código, estilos e imagens otimizadas);
     * - api/drive (as fotografias do Drive, que o serviço de imagens vai
     *   buscar sem cookie; são públicas no Drive);
     * - ficheiros com extensão (o emblema, o ícone e as imagens de public/,
     *   que a própria página "Em breve" usa).
     */
    "/((?!_next/static|_next/image|api/drive|.*\\.[a-z0-9]+$).*)",
  ],
};
