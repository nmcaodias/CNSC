import "server-only";
import { createSign } from "node:crypto";

/**
 * ACESSO DE ESCRITA À GOOGLE, POR UMA CONTA DE SERVIÇO
 *
 * A `GOOGLE_API_KEY` de `src/lib/drive.ts` só lê pastas públicas. Para o
 * site escrever na folha dos sócios é preciso uma conta de serviço da
 * Google Cloud, com quem a folha é partilhada como Editor. Duas variáveis:
 *
 *   GOOGLE_CONTA_SERVICO_EMAIL  o email da conta de serviço
 *                               (…@….iam.gserviceaccount.com)
 *   GOOGLE_CONTA_SERVICO_CHAVE  a "private_key" do ficheiro JSON da chave,
 *                               com as quebras de linha escritas como \n
 *
 * O token pede-se com um JWT assinado pela chave (o fluxo "JWT bearer" da
 * Google) e guarda-se em memória até quase expirar.
 */

const URL_TOKEN =
  process.env.GOOGLE_TOKEN_URL ?? "https://oauth2.googleapis.com/token";

let guardado: { token: string; ate: number; ambito: string } | null = null;

const base64url = (texto: string | Buffer) =>
  Buffer.from(texto).toString("base64url");

/** A chave vem das variáveis de ambiente com `\n` literais em vez de quebras. */
export function chavePem(bruta: string): string {
  return bruta.replace(/\\n/g, "\n").replace(/^"|"$/g, "");
}

/** O JWT que a Google troca por um token de acesso. */
export function assinarPedidoDeToken({
  email,
  chave,
  ambito,
  agora = Math.floor(Date.now() / 1000),
}: {
  email: string;
  chave: string;
  ambito: string;
  agora?: number;
}): string {
  const cabecalho = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const corpo = base64url(
    JSON.stringify({
      iss: email,
      scope: ambito,
      aud: URL_TOKEN,
      iat: agora,
      exp: agora + 3600,
    }),
  );
  const assinatura = createSign("RSA-SHA256")
    .update(`${cabecalho}.${corpo}`)
    .sign(chavePem(chave));
  return `${cabecalho}.${corpo}.${base64url(assinatura)}`;
}

/** Um token de acesso válido para o âmbito pedido, ou `null` se falhar. */
export async function tokenDeAcesso(ambito: string): Promise<string | null> {
  const email = process.env.GOOGLE_CONTA_SERVICO_EMAIL;
  const chave = process.env.GOOGLE_CONTA_SERVICO_CHAVE;
  if (!email || !chave) return null;

  if (guardado && guardado.ambito === ambito && guardado.ate > Date.now()) {
    return guardado.token;
  }

  try {
    const resposta = await fetch(URL_TOKEN, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion: assinarPedidoDeToken({ email, chave, ambito }),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!resposta.ok) {
      console.error("[google] a Google recusou o token", resposta.status);
      return null;
    }
    const json = (await resposta.json()) as {
      access_token: string;
      expires_in: number;
    };
    // Cinco minutos de margem antes de expirar.
    guardado = {
      token: json.access_token,
      ate: Date.now() + (json.expires_in - 300) * 1000,
      ambito,
    };
    return json.access_token;
  } catch (erro) {
    console.error("[google] não foi possível obter o token", erro);
    return null;
  }
}

/** Só para os testes: esquece o token guardado. */
export function esquecerToken() {
  guardado = null;
}
