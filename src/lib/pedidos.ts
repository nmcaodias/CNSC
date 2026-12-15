import type { AdesaoInput } from "@/lib/schemas";
import { entregarAoClube } from "@/lib/entrega";

/**
 * Registo dos pedidos de adesão.
 *
 * O pedido segue por email para o endereço geral do clube
 * (`src/lib/entrega.ts`). Devolve `true` se o email saiu.
 *
 * ⚠️ Sem serviço de email configurado, o pedido é apenas escrito no log
 * do servidor e a função devolve `false`.
 *
 * O pagamento é por transferência: a referência do pedido vai no
 * descritivo, para o tesoureiro a encontrar no extrato.
 */
export async function registarPedidoAdesao(
  pedido: AdesaoInput & { referencia: string },
): Promise<boolean> {
  console.info("[adesao] novo pedido de adesão", {
    referencia: pedido.referencia,
    categoria: pedido.categoria,
    recebidoEm: new Date().toISOString(),
  });

  const linhas = [
    `Referência: ${pedido.referencia}`,
    `Nome: ${pedido.nome}`,
    `Data de nascimento: ${pedido.dataNascimento}`,
    `Email: ${pedido.email}`,
    `Telefone: ${pedido.telefone}`,
    pedido.nif ? `NIF: ${pedido.nif}` : null,
    `Morada: ${pedido.morada}, ${pedido.codigoPostal} ${pedido.localidade}`,
    `Categoria: ${pedido.categoria}`,
    pedido.modalidades.length
      ? `Modalidades: ${pedido.modalidades.join(", ")}`
      : null,
    pedido.responsavel
      ? `Encarregado de educação: ${pedido.responsavel}`
      : null,
    pedido.mensagem ? `\nMensagem:\n${pedido.mensagem}` : null,
  ].filter(Boolean);

  return entregarAoClube({
    assunto: `Pedido de adesão ${pedido.referencia}: ${pedido.nome}`,
    texto: linhas.join("\n"),
    responderA: pedido.email,
  });
}

/** Regista uma sugestão. Devolve `true` se o email saiu. */
export async function registarSugestao(sugestao: {
  texto: string;
  nome?: string;
  email?: string;
}): Promise<boolean> {
  return entregarAoClube({
    assunto: "Caixa de sugestões do site",
    texto: [
      sugestao.texto,
      "",
      sugestao.nome ? `Nome: ${sugestao.nome}` : "Sem nome.",
      sugestao.email ? `Email: ${sugestao.email}` : "Sem email para resposta.",
    ].join("\n"),
    responderA: sugestao.email || undefined,
  });
}

/** Referência interna legível, para o clube cruzar com o extrato do banco. */
export function gerarReferencia(prefixo: "AD" | "MS"): string {
  const agora = new Date();
  const data = agora.toISOString().slice(2, 10).replace(/-/g, "");
  const aleatorio = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefixo}-${data}-${aleatorio}`;
}
