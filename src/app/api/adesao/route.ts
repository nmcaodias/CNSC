import { NextResponse } from "next/server";
import { adesaoSchema, errosPorCampo } from "@/lib/schemas";
import { categoriaPorId } from "@/content/quotas";
import { gerarReferencia, registarPedidoAdesao } from "@/lib/pedidos";
import { dentroDoLimite, quemPede } from "@/lib/limite";
import { clube } from "@/content/clube";

/**
 * Pedido de adesão. Regista o pedido e devolve a referência; o pagamento é
 * por transferência bancária, com a referência no descritivo.
 */

const naoFoiPossivel = `Não foi possível enviar o pedido. Tente novamente ou escreva para ${clube.contactos.email}.`;

export async function POST(request: Request) {
  if (!dentroDoLimite(quemPede(request))) {
    return NextResponse.json(
      {
        ok: false,
        mensagem: `Recebemos vários pedidos seguidos deste endereço. Espere uns minutos e tente de novo, ou escreva para ${clube.contactos.email}.`,
      },
      { status: 429 },
    );
  }

  // Um pedido de adesão a sério cabe em muito menos do que isto.
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) {
    return NextResponse.json(
      { ok: false, mensagem: naoFoiPossivel },
      { status: 413 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, mensagem: "Pedido inválido." },
      { status: 400 },
    );
  }

  // Campo-armadilha: está escondido no formulário, por isso uma pessoa
  // nunca o preenche e um programa de spam preenche quase sempre. A
  // resposta é um erro com o email dos sócios, para que ninguém a sério
  // fique a pensar que o pedido seguiu.
  if (
    typeof json === "object" &&
    json !== null &&
    "sitio" in json &&
    json.sitio
  ) {
    return NextResponse.json(
      { ok: false, mensagem: naoFoiPossivel },
      { status: 400 },
    );
  }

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

  const referencia = gerarReferencia("AD");
  // `entregue` diz ao formulário se o pedido seguiu por email para o clube.
  const entregue = await registarPedidoAdesao({ ...dados, referencia });

  return NextResponse.json({
    ok: true,
    entregue,
    referencia,
    totalCentimos: categoria.joiaCentimos + categoria.quotaAnualCentimos,
  });
}
