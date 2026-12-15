import { NextResponse, type NextRequest } from "next/server";

/**
 * SITE PRIVADO
 *
 * Enquanto a variável de ambiente `SENHA_DO_SITE` estiver definida no
 * alojamento, o site pede utilizador e palavra-passe antes de mostrar
 * qualquer página, e diz aos motores de busca para não o indexar.
 *
 *   utilizador: clube
 *   palavra-passe: o valor de SENHA_DO_SITE
 *
 * Para abrir o site ao público, apaga-se a variável no Netlify e publica-se
 * de novo (Deploys → Trigger deploy). Ver docs/deploy.md.
 */

const UTILIZADOR = "clube";

export function proxy(request: NextRequest) {
  const senha = process.env.SENHA_DO_SITE;
  if (!senha) return NextResponse.next();

  const [tipo, credenciais] = (
    request.headers.get("authorization") ?? ""
  ).split(" ");
  if (tipo === "Basic" && credenciais) {
    try {
      const texto = atob(credenciais);
      const i = texto.indexOf(":");
      if (texto.slice(0, i) === UTILIZADOR && texto.slice(i + 1) === senha) {
        const resposta = NextResponse.next();
        resposta.headers.set("X-Robots-Tag", "noindex, nofollow");
        return resposta;
      }
    } catch {
      // Credenciais mal formadas: pede outra vez.
    }
  }

  return new NextResponse("Site em preparação.", {
    status: 401,
    headers: {
      "WWW-Authenticate":
        'Basic realm="Clube Nautico de Santa Cruz", charset="UTF-8"',
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export const config = {
  matcher: [
    /*
     * Tudo menos:
     * - _next/static e _next/image (código, estilos e imagens otimizadas);
     * - api/drive (as fotografias do Drive, que o serviço de imagens do
     *   alojamento vai buscar sem palavra-passe; são públicas no Drive);
     * - .netlify (serviços internos do Netlify);
     * - ficheiros com extensão (imagens, ícones e o logótipo em public/).
     */
    "/((?!_next/static|_next/image|api/drive|\\.netlify|.*\\.[a-z0-9]+$).*)",
  ],
};
