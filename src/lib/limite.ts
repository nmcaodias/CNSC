import "server-only";

/**
 * Limite de pedidos por visitante, para o formulário de adesão não servir
 * de porta a spam. É uma conta em memória: chega para um site deste
 * tamanho. Em alojamentos com vários servidores ao mesmo tempo cada um
 * conta por si, e o limite fica apenas mais folgado.
 */

const JANELA_MS = 10 * 60 * 1000;
const MAXIMO = 5;

const pedidos = new Map<string, number[]>();

/** O endereço de quem pede, tal como o alojamento o passa ao servidor. */
export function quemPede(request: Request): string {
  const encaminhado = request.headers.get("x-forwarded-for");
  return (
    encaminhado?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "desconhecido"
  );
}

/** Regista um pedido e diz se este visitante ainda está dentro do limite. */
export function dentroDoLimite(chave: string, agora = Date.now()): boolean {
  const recentes = (pedidos.get(chave) ?? []).filter(
    (t) => agora - t < JANELA_MS,
  );
  if (recentes.length >= MAXIMO) {
    pedidos.set(chave, recentes);
    return false;
  }
  recentes.push(agora);
  pedidos.set(chave, recentes);

  // De vez em quando, deitar fora quem já não pede há muito.
  if (pedidos.size > 5000) {
    for (const [k, tempos] of pedidos) {
      if (tempos.every((t) => agora - t >= JANELA_MS)) pedidos.delete(k);
    }
  }
  return true;
}
