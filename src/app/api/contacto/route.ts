import { NextResponse } from "next/server";
import { contactoSchema, errosPorCampo } from "@/lib/schemas";
import { gerarReferencia } from "@/lib/pedidos";

/**
 * Mensagens do formulário de contacto.
 *
 * ⚠️ POR LIGAR: por agora a mensagem é apenas escrita no log do servidor,
 * para o site funcionar sem infraestrutura adicional. Ligue aqui o envio de
 * email para o endereço geral do clube (Resend, Postmark, SMTP) ou o registo
 * numa caixa de entrada partilhada.
 */
export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, mensagem: "Pedido inválido." },
      { status: 400 },
    );
  }

  const resultado = contactoSchema.safeParse(json);
  if (!resultado.success) {
    return NextResponse.json(
      { ok: false, erros: errosPorCampo(resultado.error) },
      { status: 422 },
    );
  }

  const { website, ...dados } = resultado.data;
  if (website) {
    // Armadilha preenchida: respondemos ok para não dar pistas ao robô.
    return NextResponse.json({ ok: true, referencia: "—" });
  }

  const referencia = gerarReferencia("MS");
  console.info("[contacto] nova mensagem", {
    referencia,
    nome: dados.nome,
    email: dados.email,
    assunto: dados.assunto || "(sem assunto)",
    caracteres: dados.mensagem.length,
    recebidaEm: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true, referencia });
}
