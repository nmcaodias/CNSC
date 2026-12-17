import type {
  AdesaoInput,
  PagamentoQuotaInput,
  PedidoPatrocinioInput,
  ReservaInput,
} from "@/lib/schemas";
import { entregarAoClube } from "@/lib/entrega";
import {
  COLUNAS_ADESOES,
  COLUNAS_PAGAMENTOS,
  SEPARADOR_ADESOES,
  SEPARADOR_PAGAMENTOS,
  acrescentarLinha,
  agoraNosAcores,
} from "@/lib/folha-socios";
import { categoriaPadrao, categoriaPorId } from "@/content/quotas";
import { formatarEuros } from "@/lib/format";
import { NOMES_DOS_ARTIGOS } from "@/content/loja";

/**
 * Registo dos pedidos de adesão e dos avisos de quota paga.
 *
 * Cada um segue por dois caminhos, independentes:
 *   - uma linha na folha dos sócios (`src/lib/folha-socios.ts`);
 *   - um email para o endereço geral do clube (`src/lib/entrega.ts`).
 *
 * Devolvem `true` se pelo menos um dos dois funcionou: o pedido chegou ao
 * clube. Se nenhum estiver configurado, ou ambos falharem, devolvem
 * `false`, e o formulário oferece ao visitante o envio pelo próprio email.
 *
 * O pagamento é por transferência: a referência vai no descritivo, para o
 * tesoureiro a encontrar no extrato.
 */

/** A linha do pedido de adesão, pela ordem de `COLUNAS_ADESOES`. */
export function linhaAdesao(
  pedido: AdesaoInput & { referencia: string },
  registo = agoraNosAcores(),
): string[] {
  return [
    pedido.referencia,
    pedido.nome,
    pedido.email,
    pedido.telefone,
    pedido.nif ?? "",
    pedido.dataNascimento,
    pedido.morada,
    pedido.codigoPostal,
    pedido.localidade,
    registo,
    categoriaPorId(pedido.categoria)?.nome ?? pedido.categoria,
    pedido.modalidades.join(", "),
    pedido.responsavel ?? "",
    pedido.mensagem ?? "",
    "Por validar",
  ];
}

/** A linha do aviso de quota paga, pela ordem de `COLUNAS_PAGAMENTOS`. */
export function linhaPagamento(
  aviso: PagamentoQuotaInput & { referencia: string; comprovativo?: string },
  registo = agoraNosAcores(),
): string[] {
  return [
    aviso.referencia,
    registo,
    aviso.nome,
    aviso.email,
    aviso.telefone ?? "",
    aviso.nif ?? "",
    aviso.numeroSocio ?? "",
    aviso.anos.join(", "),
    (valorQuotas(aviso.anos) / 100).toFixed(2).replace(".", ","),
    aviso.dataPagamento,
    aviso.comprovativo ? `Sim (${aviso.comprovativo}), no email` : "Não",
    aviso.mensagem ?? "",
    "Por conferir no extrato",
  ];
}

/** Valor em cêntimos das quotas dos anos indicados. */
export const valorQuotas = (anos: readonly number[]) =>
  anos.length * categoriaPadrao.quotaAnualCentimos;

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

  const [naFolha, porEmail] = await Promise.all([
    acrescentarLinha(SEPARADOR_ADESOES, COLUNAS_ADESOES, linhaAdesao(pedido)),
    entregarAoClube({
      assunto: `Pedido de adesão ${pedido.referencia}: ${pedido.nome}`,
      texto: linhas.join("\n"),
      responderA: pedido.email,
    }),
  ]);
  return naFolha || porEmail;
}

/** Regista um aviso de quota paga. Devolve `true` se chegou ao clube. */
export async function registarPagamentoQuota(
  aviso: PagamentoQuotaInput & {
    referencia: string;
    comprovativo?: { nome: string; base64: string };
  },
): Promise<boolean> {
  console.info("[quotas] aviso de quota paga", {
    referencia: aviso.referencia,
    anos: aviso.anos,
    recebidoEm: new Date().toISOString(),
  });

  const valor = formatarEuros(valorQuotas(aviso.anos));
  const linhas = [
    `Referência: ${aviso.referencia}`,
    `Nome: ${aviso.nome}`,
    aviso.numeroSocio ? `Nº de sócio: ${aviso.numeroSocio}` : null,
    `Email: ${aviso.email}`,
    aviso.telefone ? `Telefone: ${aviso.telefone}` : null,
    aviso.nif ? `NIF: ${aviso.nif}` : null,
    `Quotas: ${aviso.anos.join(", ")} (${valor})`,
    `Data da transferência: ${aviso.dataPagamento}`,
    aviso.comprovativo
      ? `Comprovativo: em anexo (${aviso.comprovativo.nome})`
      : "Comprovativo: não enviado",
    aviso.mensagem ? `\nMensagem:\n${aviso.mensagem}` : null,
    "",
    "Confirme a transferência no extrato, marque as quotas na folha e envie o recibo.",
  ].filter((l) => l !== null);

  const [naFolha, porEmail] = await Promise.all([
    acrescentarLinha(
      SEPARADOR_PAGAMENTOS,
      COLUNAS_PAGAMENTOS,
      linhaPagamento({ ...aviso, comprovativo: aviso.comprovativo?.nome }),
    ),
    entregarAoClube({
      assunto: `Quota paga ${aviso.anos.join(", ")}: ${aviso.nome}`,
      texto: linhas.join("\n"),
      responderA: aviso.email,
      anexos: aviso.comprovativo ? [aviso.comprovativo] : undefined,
    }),
  ]);
  return naFolha || porEmail;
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

/** O email, se o contacto for um, para o clube responder com um clique. */
const emailDe = (contacto: string) =>
  contacto.includes("@") ? contacto : undefined;

/** Loja: uma reserva segue por email para o endereço geral. */
export async function registarReserva(r: ReservaInput): Promise<boolean> {
  const artigo = NOMES_DOS_ARTIGOS[r.artigo];
  return entregarAoClube({
    assunto: `Loja: reserva de ${artigo}`,
    texto: [
      `Artigo: ${artigo}`,
      r.tamanho ? `Tamanho: ${r.tamanho}` : "",
      `Quantidade: ${r.quantidade}`,
      "",
      `Nome: ${r.nome}`,
      `Contacto: ${r.contacto}`,
      "",
      "Ainda sem preço: avisar quando houver preço e data.",
    ]
      .filter((l, i, a) => l || a[i - 1])
      .join("\n"),
    responderA: emailDe(r.contacto),
  });
}

/** Patrocínio: o pedido de condições de uma empresa. */
export async function registarPedidoPatrocinio(
  p: PedidoPatrocinioInput,
): Promise<boolean> {
  return entregarAoClube({
    assunto: `Patrocínio: pedido de condições de ${p.empresa}`,
    texto: [
      `Empresa: ${p.empresa}`,
      `Pessoa de contacto: ${p.pessoa}`,
      `Contacto: ${p.contacto}`,
      "",
      p.mensagem || "Sem mensagem.",
    ].join("\n"),
    responderA: emailDe(p.contacto),
  });
}

/** Referência interna legível, para o clube cruzar com o extrato do banco. */
export function gerarReferencia(prefixo: "AD" | "QT"): string {
  const agora = new Date();
  const data = agora.toISOString().slice(2, 10).replace(/-/g, "");
  const aleatorio = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefixo}-${data}-${aleatorio}`;
}
