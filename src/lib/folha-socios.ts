import "server-only";
import { tokenDeAcesso } from "@/lib/google-conta-servico";

/**
 * FOLHA DOS PEDIDOS DO SITE
 *
 * O site acrescenta linhas à Folha Google "CNSC - Pedidos do site", em
 * 07 Sócios/Gestão de sócios. É separada do ficheiro dos sócios
 * (CNSC_Socios_Gestao.xlsx), em que o site não mexe: a Direção confere cada
 * linha e passa-a para lá.
 *
 *   "Importação Website"  um pedido de adesão por linha, com as colunas
 *                         que a folha já tinha preparadas
 *   "Pagamentos Website"  um aviso de quota paga por linha
 *
 * Variável de ambiente, além das da conta de serviço
 * (`src/lib/google-conta-servico.ts`):
 *
 *   FOLHA_SOCIOS_ID  o id da folha (a parte entre /d/ e /edit no endereço)
 *
 * A folha tem de estar partilhada com o email da conta de serviço, como
 * Editor. Se um separador não existir, o site cria-o com o cabeçalho.
 *
 * Os valores vão como texto (RAW): um "=" escrito num formulário fica
 * texto e nunca passa a fórmula, e o NIF não perde zeros à esquerda.
 */

const API =
  process.env.SHEETS_API_URL ?? "https://sheets.googleapis.com/v4/spreadsheets";
const AMBITO = "https://www.googleapis.com/auth/spreadsheets";

export const SEPARADOR_ADESOES = "Importação Website";
export const SEPARADOR_PAGAMENTOS = "Pagamentos Website";

/** As dez primeiras colunas são as que a folha "Importação Website" já tinha. */
export const COLUNAS_ADESOES = [
  "ID Website",
  "Nome Completo",
  "Email",
  "Telefone",
  "NIF",
  "Data Nascimento",
  "Morada",
  "Código Postal",
  "Localidade",
  "Data Registo",
  "Categoria",
  "Modalidades",
  "Encarregado de Educação",
  "Mensagem",
  "Estado",
] as const;

export const COLUNAS_PAGAMENTOS = [
  "Referência",
  "Data Registo",
  "Nome Completo",
  "Email",
  "Telefone",
  "NIF",
  "Nº Sócio",
  "Anos",
  "Valor (€)",
  "Data do Pagamento",
  "Comprovativo",
  "Mensagem",
  "Estado",
] as const;

/** Data e hora dos Açores, como a Direção as lê: "16/12/2026 14:05". */
export function agoraNosAcores(data = new Date()): string {
  return new Intl.DateTimeFormat("pt-PT", {
    timeZone: "Atlantic/Azores",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
    .format(data)
    .replace(",", "");
}

/** O nome do separador em notação A1, com aspas por causa dos espaços. */
const intervalo = (separador: string) =>
  `'${separador.replace(/'/g, "''")}'!A1`;

async function acrescentar(
  id: string,
  token: string,
  separador: string,
  linhas: string[][],
): Promise<Response> {
  const url =
    `${API}/${encodeURIComponent(id)}/values/` +
    `${encodeURIComponent(intervalo(separador))}:append` +
    "?valueInputOption=RAW&insertDataOption=INSERT_ROWS";
  return fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ values: linhas }),
    signal: AbortSignal.timeout(10_000),
  });
}

async function criarSeparador(
  id: string,
  token: string,
  separador: string,
): Promise<boolean> {
  const resposta = await fetch(`${API}/${encodeURIComponent(id)}:batchUpdate`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      requests: [{ addSheet: { properties: { title: separador } } }],
    }),
    signal: AbortSignal.timeout(10_000),
  });
  return resposta.ok;
}

/**
 * Acrescenta uma linha ao separador. Devolve `true` se ficou escrita.
 * Nunca lança: quem chama decide o que fazer quando falha.
 */
export async function acrescentarLinha(
  separador: string,
  cabecalho: readonly string[],
  linha: string[],
): Promise<boolean> {
  const id = process.env.FOLHA_SOCIOS_ID;
  if (!id) return false;

  try {
    const token = await tokenDeAcesso(AMBITO);
    if (!token) return false;

    let resposta = await acrescentar(id, token, separador, [linha]);

    // 400 quer dizer, quase sempre, que o separador não existe: cria-se
    // com o cabeçalho e tenta-se outra vez.
    if (resposta.status === 400) {
      if (await criarSeparador(id, token, separador)) {
        resposta = await acrescentar(id, token, separador, [
          [...cabecalho],
          linha,
        ]);
      }
    }

    if (!resposta.ok) {
      console.error(
        `[folha] não foi possível escrever em "${separador}"`,
        resposta.status,
      );
      return false;
    }
    return true;
  } catch (erro) {
    console.error(`[folha] não foi possível escrever em "${separador}"`, erro);
    return false;
  }
}
