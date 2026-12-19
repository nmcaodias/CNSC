import "server-only";
import { createHmac, randomBytes } from "node:crypto";
import { armazem } from "@/lib/armazem";
import { clube } from "@/content/clube";

/**
 * LIMITES DOS FORMULÁRIOS
 *
 * Para ninguém encher a folha dos pedidos nem a quota de emails, por
 * engano ou de propósito. Os números estão todos em `LIMITES`.
 *
 * Os contadores guardam-se no armazém (`src/lib/armazem.ts`) com chaves
 * que começam pela data dos Açores, "2026-12-16/...", para se apagarem os
 * dias antigos de uma vez. Os IPs e os emails nunca se guardam: guarda-se
 * uma impressão digital (HMAC-SHA256 com um segredo do site), que serve
 * para contar mas não deixa voltar ao endereço.
 *
 * Se o armazém falhar (erro do Netlify Blobs), o pedido passa: é melhor
 * deixar passar um pedido a mais num dia mau do que fechar a porta a um
 * sócio a sério.
 */

export const LIMITES = {
  /** Pedidos do mesmo IP, por formulário, em 10 minutos. */
  porIpEm10Minutos: 5,
  /** Pedidos do mesmo IP, por formulário, por dia. */
  porIpPorDia: 30,
  /** Avisos de quota com o mesmo email, por dia. */
  avisosPorEmailPorDia: 3,
  /**
   * Pedidos registados por dia, em todo o site. Cada um gasta dois emails
   * (o do clube e a confirmação), e o plano gratuito do Resend dá 100 por
   * dia: 50 pedidos cabem lá. Com um plano pago, pode subir.
   */
  registosPorDia: 50,
  /** Um segundo pedido de adesão com o mesmo email devolve o primeiro. */
  diasAdesaoRepetida: 30,
} as const;

export type Formulario = "adesao" | "quotas" | "sugestoes" | "patrocinio";

export type Veredito = { ok: true } | { ok: false; mensagem: string };

const escreva = `escreva para ${clube.contactos.email}`;

/** A data dos Açores, "2026-12-16". */
export function diaNosAcores(agora = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Atlantic/Azores",
  }).format(agora);
}

// ---------------------------------------------------------------------------
// Segredo do site
// ---------------------------------------------------------------------------

let segredo: Buffer | null = null;

/**
 * O segredo das impressões digitais e dos tokens dos formulários. Vem de
 * FORMULARIOS_SEGREDO se existir; senão, o site cria um ao acaso e guarda-o
 * no armazém, para todas as cópias da função usarem o mesmo.
 */
export async function segredoDoSite(): Promise<Buffer> {
  if (segredo) return segredo;
  if (process.env.FORMULARIOS_SEGREDO) {
    segredo = Buffer.from(process.env.FORMULARIOS_SEGREDO);
    return segredo;
  }
  try {
    const a = armazem();
    const lido = await a.ler("segredo");
    if (lido && typeof lido.dados === "string") {
      segredo = Buffer.from(lido.dados, "base64");
      return segredo;
    }
    const novo = randomBytes(32).toString("base64");
    // Se outra cópia o criou ao mesmo tempo, fica o dela.
    if (!(await a.escreverSe("segredo", novo, null))) {
      const outro = await a.ler("segredo");
      segredo = Buffer.from(String(outro?.dados ?? novo), "base64");
    } else {
      segredo = Buffer.from(novo, "base64");
    }
  } catch (erro) {
    console.error("[limites] sem armazém para o segredo", erro);
    segredo = randomBytes(32);
  }
  return segredo;
}

/** Só para os testes. */
export function esquecerSegredo() {
  segredo = null;
}

/** A impressão digital de um IP ou de um email. */
async function impressao(valor: string): Promise<string> {
  return createHmac("sha256", await segredoDoSite())
    .update(valor.trim().toLowerCase())
    .digest("base64url")
    .slice(0, 22);
}

// ---------------------------------------------------------------------------
// Contadores
// ---------------------------------------------------------------------------

/**
 * Soma 1 ao contador se ainda estiver abaixo do máximo. Devolve `false`
 * se já tinha chegado ao máximo. Quando outra cópia da função escreveu ao
 * mesmo tempo, lê e tenta outra vez, com uma pequena espera ao acaso. Se
 * perder cinco vezes seguidas, há uma enxurrada de pedidos iguais: conta
 * como acima do limite.
 */
async function somar(
  chave: string,
  maximo: number,
  agora = new Date(),
): Promise<boolean> {
  const a = armazem();
  for (let tentativa = 0; tentativa < 5; tentativa++) {
    if (tentativa > 0) {
      await new Promise((r) => setTimeout(r, Math.random() * 30 * tentativa));
    }
    const lido = await a.ler(chave);
    const n = Number((lido?.dados as { n?: number } | undefined)?.n ?? 0);
    if (n >= maximo) return false;
    if (await a.escreverSe(chave, { n: n + 1 }, lido?.etag ?? null)) {
      // O primeiro pedido do dia arruma os dias anteriores. A data é a do
      // pedido, não a do relógio: nos testes, que simulam outros dias, a
      // contagem acabada de criar era apagada logo a seguir.
      if (n === 0 && chave.endsWith("/geral")) await varrer(agora);
      return true;
    }
  }
  console.warn("[limites] demasiados pedidos ao mesmo tempo em", chave);
  return false;
}

/** Corre `fn`; se o armazém falhar, regista o erro e deixa passar. */
async function semFalhar<T>(fn: () => Promise<T>, seFalhar: T): Promise<T> {
  try {
    return await fn();
  } catch (erro) {
    console.error("[limites] o armazém falhou; o pedido passa", erro);
    return seFalhar;
  }
}

/** Pedidos do mesmo IP neste formulário: por 10 minutos e por dia. */
export async function verificarVisitante(
  ip: string,
  formulario: Formulario,
  agora = new Date(),
): Promise<Veredito> {
  return semFalhar(
    async () => {
      const dia = diaNosAcores(agora);
      const h = await impressao(ip);
      const bloco = Math.floor(agora.getTime() / 600_000);
      const em10 = await somar(
        `${dia}/ip-10min/${formulario}/${h}/${bloco}`,
        LIMITES.porIpEm10Minutos,
      );
      if (!em10) {
        return {
          ok: false,
          mensagem: `Recebemos vários pedidos seguidos deste endereço. Espere uns minutos e tente de novo, ou ${escreva}.`,
        };
      }
      const noDia = await somar(
        `${dia}/ip/${formulario}/${h}`,
        LIMITES.porIpPorDia,
      );
      if (!noDia) {
        return {
          ok: false,
          mensagem: `Já recebemos muitos pedidos deste endereço hoje. Tente amanhã, ou ${escreva}.`,
        };
      }
      return { ok: true } as const;
    },
    { ok: true },
  );
}

/** Avisos de quota com o mesmo email, por dia. */
export async function verificarAvisosDoEmail(
  email: string,
  agora = new Date(),
): Promise<Veredito> {
  return semFalhar(
    async () => {
      const dentro = await somar(
        `${diaNosAcores(agora)}/email-quota/${await impressao(email)}`,
        LIMITES.avisosPorEmailPorDia,
      );
      return dentro
        ? ({ ok: true } as const)
        : {
            ok: false,
            mensagem: `Já recebemos ${LIMITES.avisosPorEmailPorDia} avisos de pagamento deste email hoje. Se faltar algum, ${escreva}.`,
          };
    },
    { ok: true },
  );
}

/** O teto de pedidos registados por dia, em todo o site. */
export async function verificarTetoDoDia(
  agora = new Date(),
): Promise<Veredito> {
  return semFalhar(
    async () => {
      const dentro = await somar(
        `${diaNosAcores(agora)}/geral`,
        LIMITES.registosPorDia,
        agora,
      );
      if (!dentro) {
        console.warn("[limites] teto diário atingido");
        return {
          ok: false,
          mensagem: `O site recebeu hoje mais pedidos do que o costume e parou de os aceitar até amanhã. Por favor, ${escreva}.`,
        };
      }
      return { ok: true } as const;
    },
    { ok: true },
  );
}

// ---------------------------------------------------------------------------
// Pedidos repetidos
// ---------------------------------------------------------------------------

type Registo = { referencia: string; em: number };

/** Um pedido de adesão do mesmo email nos últimos 30 dias, se houver. */
export async function adesaoAnterior(
  email: string,
  agora = Date.now(),
): Promise<Registo | null> {
  return semFalhar(async () => {
    const lido = await armazem().ler(`adesao/${await impressao(email)}`);
    const r = lido?.dados as Registo | undefined;
    const prazo = LIMITES.diasAdesaoRepetida * 86_400_000;
    return r && agora - r.em < prazo ? r : null;
  }, null);
}

/** Guarda o pedido de adesão que chegou ao clube. */
export async function guardarAdesao(
  email: string,
  referencia: string,
  agora = Date.now(),
): Promise<void> {
  await semFalhar(async () => {
    const chave = `adesao/${await impressao(email)}`;
    const a = armazem();
    const lido = await a.ler(chave);
    await a.escreverSe(chave, { referencia, em: agora }, lido?.etag ?? null);
  }, undefined);
}

const chaveAviso = async (email: string, anos: number[], dia: string) =>
  `${dia}/aviso/${await impressao(`${email}|${anos.join(",")}`)}`;

/** Um aviso de quota com o mesmo email e os mesmos anos, hoje, se houver. */
export async function avisoAnterior(
  email: string,
  anos: number[],
  agora = new Date(),
): Promise<string | null> {
  return semFalhar(async () => {
    const lido = await armazem().ler(
      await chaveAviso(email, anos, diaNosAcores(agora)),
    );
    return (lido?.dados as Registo | undefined)?.referencia ?? null;
  }, null);
}

/** Guarda o aviso de quota que chegou ao clube. */
export async function guardarAviso(
  email: string,
  anos: number[],
  referencia: string,
  agora = new Date(),
): Promise<void> {
  await semFalhar(async () => {
    await armazem().escreverSe(
      await chaveAviso(email, anos, diaNosAcores(agora)),
      { referencia, em: agora.getTime() },
      null,
    );
  }, undefined);
}

// ---------------------------------------------------------------------------
// Limpeza
// ---------------------------------------------------------------------------

/**
 * Apaga os contadores de dias anteriores a ontem e os registos de adesão
 * com mais de 30 dias. Corre uma vez por dia, no primeiro pedido registado.
 */
export async function varrer(agora = new Date()): Promise<number> {
  return semFalhar(async () => {
    const a = armazem();
    const ontem = diaNosAcores(new Date(agora.getTime() - 86_400_000));
    let apagados = 0;
    for (const chave of await a.listar()) {
      if (apagados >= 500) break;
      const dia = /^(\d{4}-\d{2}-\d{2})\//.exec(chave)?.[1];
      let velho = dia !== undefined && dia < ontem;
      if (chave.startsWith("adesao/")) {
        const r = (await a.ler(chave))?.dados as Registo | undefined;
        velho =
          !r ||
          agora.getTime() - r.em >= LIMITES.diasAdesaoRepetida * 86_400_000;
      }
      if (velho) {
        await a.apagar(chave);
        apagados++;
      }
    }
    return apagados;
  }, 0);
}
