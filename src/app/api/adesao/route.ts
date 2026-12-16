import { NextResponse } from "next/server";
import { adesaoSchema, errosPorCampo } from "@/lib/schemas";
import { categoriaPorId } from "@/content/quotas";
import { gerarReferencia, registarPedidoAdesao } from "@/lib/pedidos";
import { porteiro, recusa, verificarTempo } from "@/lib/porteiro";
import {
  adesaoAnterior,
  guardarAdesao,
  verificarTetoDoDia,
} from "@/lib/limites";
import { clube } from "@/content/clube";
import { emailConfirmacaoAdesao, enviarConfirmacao } from "@/lib/confirmacoes";

/**
 * Pedido de adesão. Regista o pedido e devolve a referência; o pagamento é
 * por transferência bancária, com a referência no descritivo.
 *
 * Proteções, por ordem (ver `src/lib/porteiro.ts` e `src/lib/limites.ts`):
 * origem, tamanho, limite por IP, campo-armadilha, tempo mínimo, validação,
 * pedido repetido do mesmo email e teto diário do site.
 */

const naoFoiPossivel = `Não foi possível enviar o pedido. Tente novamente ou escreva para ${clube.contactos.email}.`;

export async function POST(request: Request) {
  // Um pedido de adesão a sério cabe em muito menos do que isto.
  const parado = await porteiro(request, "adesao", 20_000);
  if (parado) return parado;

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, mensagem: "Pedido inválido." },
      { status: 400 },
    );
  }
  const corpo = (typeof json === "object" && json !== null ? json : {}) as {
    sitio?: unknown;
    token?: unknown;
  };

  // Campo-armadilha: está escondido no formulário, por isso uma pessoa
  // nunca o preenche e um programa de spam preenche quase sempre. A
  // resposta é um erro com o email dos sócios, para que ninguém a sério
  // fique a pensar que o pedido seguiu.
  if (corpo.sitio) {
    return NextResponse.json(
      { ok: false, mensagem: naoFoiPossivel },
      { status: 400 },
    );
  }

  const cedo = await verificarTempo(corpo.token, "adesao");
  if (cedo) return cedo;

  const resultado = adesaoSchema.safeParse(json);
  if (!resultado.success) {
    return NextResponse.json(
      { ok: false, erros: errosPorCampo(resultado.error) },
      { status: 422 },
    );
  }

  const dados = resultado.data;
  const categoria = categoriaPorId(dados.categoria);
  if (!categoria) {
    return NextResponse.json(
      { ok: false, erros: { categoria: "Categoria desconhecida." } },
      { status: 422 },
    );
  }
  const totalCentimos = categoria.joiaCentimos + categoria.quotaAnualCentimos;

  // O mesmo email nos últimos 30 dias: devolve o pedido que já chegou, sem
  // escrever outra linha na folha nem mandar outro email.
  const anterior = await adesaoAnterior(dados.email);
  if (anterior) {
    return NextResponse.json({
      ok: true,
      repetido: true,
      entregue: true,
      referencia: anterior.referencia,
      totalCentimos,
    });
  }

  const teto = await verificarTetoDoDia();
  if (!teto.ok) return recusa(teto.mensagem, 503);

  const referencia = gerarReferencia("AD");
  // `entregue` diz ao formulário se o pedido chegou ao clube.
  const entregue = await registarPedidoAdesao({ ...dados, referencia });
  // Só se guarda e só se confirma o que chegou: se falhou, a pessoa pode
  // tentar outra vez.
  let confirmacao = false;
  if (entregue) {
    await guardarAdesao(dados.email, referencia);
    confirmacao = await enviarConfirmacao(
      dados.email,
      emailConfirmacaoAdesao(dados, referencia, totalCentimos),
    );
  }

  return NextResponse.json({
    ok: true,
    entregue,
    confirmacao,
    referencia,
    totalCentimos,
  });
}
