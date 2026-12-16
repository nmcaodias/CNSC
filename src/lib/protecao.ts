import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { segredoDoSite, type Formulario } from "@/lib/limites";

/**
 * PROTEÇÕES CONTRA PROGRAMAS
 *
 * Duas verificações que uma pessoa num navegador nunca sente:
 *
 * 1. Origem: o navegador põe no cabeçalho `Origin` o site de onde vem o
 *    envio, e um site não o consegue falsificar no navegador de outra
 *    pessoa. Só se aceitam envios vindos do próprio site. Um programa pode
 *    escrever o cabeçalho que quiser, mas tem de saber que o deve fazer.
 *
 * 2. Tempo mínimo: ao abrir o formulário, a página pede ao servidor um
 *    token com a hora, assinado com o segredo do site (`/api/formulario`).
 *    O envio só é aceite se o token for válido, tiver pelo menos 3
 *    segundos e menos de 24 horas. Ninguém preenche um pedido de adesão em
 *    3 segundos; um programa que o tente tem de pedir um token e esperar,
 *    e os limites por IP contam isso.
 */

export const TEMPO_MINIMO_MS = 3_000;
export const VALIDADE_TOKEN_MS = 24 * 3_600_000;

// ---------------------------------------------------------------------------
// Origem
// ---------------------------------------------------------------------------

/** O envio veio de uma página deste site? */
export function mesmaOrigem(request: Request): boolean {
  const origem = request.headers.get("origin");
  if (!origem) return false;

  let hostDaOrigem: string;
  try {
    hostDaOrigem = new URL(origem).host;
  } catch {
    return false;
  }

  const aceites = new Set<string>();
  for (const h of [
    request.headers.get("x-forwarded-host"),
    request.headers.get("host"),
  ]) {
    if (h) aceites.add(h.split(",")[0].trim());
  }
  try {
    aceites.add(new URL(request.url).host);
  } catch {}
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    try {
      const site = new URL(process.env.NEXT_PUBLIC_SITE_URL).host;
      aceites.add(site);
      aceites.add(site.startsWith("www.") ? site.slice(4) : `www.${site}`);
    } catch {}
  }

  if (aceites.has(hostDaOrigem)) return true;
  console.warn("[protecao] envio de outra origem recusado", {
    origem: hostDaOrigem,
    aceites: [...aceites],
  });
  return false;
}

// ---------------------------------------------------------------------------
// Token com a hora
// ---------------------------------------------------------------------------

async function assinar(texto: string): Promise<string> {
  return createHmac("sha256", await segredoDoSite())
    .update(texto)
    .digest("base64url");
}

/** O token que a página guarda ao abrir o formulário. */
export async function emitirToken(
  formulario: Formulario,
  agora = Date.now(),
): Promise<string> {
  const corpo = `${formulario}.${agora}`;
  return `${corpo}.${await assinar(corpo)}`;
}

export type EstadoToken = "ok" | "cedo" | "expirado" | "invalido";

/** Verifica o token que veio com o envio. */
export async function verificarToken(
  token: unknown,
  formulario: Formulario,
  agora = Date.now(),
): Promise<EstadoToken> {
  if (typeof token !== "string") return "invalido";
  const partes = token.split(".");
  if (partes.length !== 3) return "invalido";
  const [f, hora, assinatura] = partes;
  if (f !== formulario || !/^\d{1,15}$/.test(hora)) return "invalido";

  const esperada = Buffer.from(await assinar(`${f}.${hora}`));
  const recebida = Buffer.from(assinatura);
  if (
    esperada.length !== recebida.length ||
    !timingSafeEqual(esperada, recebida)
  ) {
    return "invalido";
  }

  const idade = agora - Number(hora);
  if (idade < TEMPO_MINIMO_MS) return "cedo";
  if (idade > VALIDADE_TOKEN_MS) return "expirado";
  return "ok";
}

/**
 * O que dizer à pessoa quando o token não serve. O formulário pede logo um
 * token novo e mantém o que foi escrito: basta carregar outra vez no botão.
 */
export const mensagemDoToken: Record<Exclude<EstadoToken, "ok">, string> = {
  cedo: "Foi muito rápido! Confira os dados e carregue outra vez no botão.",
  expirado:
    "A página esteve aberta muito tempo. Carregue outra vez no botão para enviar.",
  invalido:
    "Não foi possível validar o formulário. Carregue outra vez no botão; se não resultar, recarregue a página.",
};
