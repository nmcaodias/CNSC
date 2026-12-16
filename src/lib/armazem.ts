import "server-only";
import { getStore } from "@netlify/blobs";

/**
 * ARMAZÉM DOS LIMITES
 *
 * Os contadores dos limites têm de ser os mesmos para todas as cópias da
 * função que o Netlify tenha a correr. Ficam no Netlify Blobs, que vem com
 * o Netlify e não precisa de conta nem de variáveis: o Netlify põe a
 * configuração no ambiente das funções.
 *
 * Fora do Netlify (no computador de quem desenvolve e nos testes) não há
 * Blobs, e o armazém passa a ser a memória do processo: os limites
 * funcionam na mesma, só não sobrevivem a reiniciar o servidor.
 *
 * Cada escrita é condicional ao etag lido antes: se outra cópia escreveu
 * entretanto, a escrita falha e quem chama volta a ler. Assim dois pedidos
 * ao mesmo tempo não contam como um.
 */

export type Lido = { dados: unknown; etag: string } | null;

export interface Armazem {
  ler(chave: string): Promise<Lido>;
  /**
   * Escreve só se o valor ainda for o lido (`etag`) ou, com `etag` `null`,
   * só se a chave ainda não existir. Devolve `false` se perdeu a corrida.
   */
  escreverSe(
    chave: string,
    dados: unknown,
    etag: string | null,
  ): Promise<boolean>;
  listar(prefixo?: string): Promise<string[]>;
  apagar(chave: string): Promise<void>;
}

export function armazemDeMemoria(): Armazem {
  const mapa = new Map<string, { dados: unknown; versao: number }>();
  let versao = 0;
  return {
    async ler(chave) {
      const v = mapa.get(chave);
      return v
        ? { dados: structuredClone(v.dados), etag: String(v.versao) }
        : null;
    },
    async escreverSe(chave, dados, etag) {
      const atual = mapa.get(chave);
      if (etag === null ? atual : !atual || String(atual.versao) !== etag) {
        return false;
      }
      mapa.set(chave, { dados: structuredClone(dados), versao: ++versao });
      return true;
    },
    async listar(prefixo = "") {
      return [...mapa.keys()].filter((k) => k.startsWith(prefixo));
    },
    async apagar(chave) {
      mapa.delete(chave);
    },
  };
}

function armazemDoNetlify(): Armazem {
  // Consistência forte: uma leitura vê sempre a última escrita. A
  // consistência "eventual" (por omissão) é mais rápida mas pode ler um
  // contador com segundos de atraso, e os limites deixavam passar mais.
  const loja = getStore({ name: "limites-formularios", consistency: "strong" });
  return {
    async ler(chave) {
      const r = await loja.getWithMetadata(chave, { type: "json" });
      return r ? { dados: r.data, etag: r.etag ?? "" } : null;
    },
    async escreverSe(chave, dados, etag) {
      const r = await loja.setJSON(
        chave,
        dados,
        etag === null ? { onlyIfNew: true } : { onlyIfMatch: etag },
      );
      return r.modified;
    },
    async listar(prefixo) {
      const { blobs } = await loja.list(prefixo ? { prefix: prefixo } : {});
      return blobs.map((b) => b.key);
    },
    async apagar(chave) {
      await loja.delete(chave);
    },
  };
}

let escolhido: Armazem | null = null;

/** O armazém a usar: o Netlify Blobs se houver, senão a memória. */
export function armazem(): Armazem {
  if (escolhido) return escolhido;
  try {
    escolhido = armazemDoNetlify();
  } catch {
    // Sem a configuração do Netlify no ambiente: estamos fora do Netlify.
    escolhido = armazemDeMemoria();
  }
  return escolhido;
}

/** Só para os testes: põe um armazém novo (ou volta a escolher). */
export function usarArmazem(novo: Armazem | null) {
  escolhido = novo;
}
