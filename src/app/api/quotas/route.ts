import { NextResponse } from "next/server";
import {
  COMPROVATIVO_MAX_BYTES,
  erroComprovativo,
  errosPorCampo,
  pagamentoQuotaSchema,
} from "@/lib/schemas";
import {
  gerarReferencia,
  registarPagamentoQuota,
  valorQuotas,
} from "@/lib/pedidos";
import { dentroDoLimite, quemPede } from "@/lib/limite";
import { clube } from "@/content/clube";

/**
 * Aviso de quota paga. O sócio paga por transferência e diz aqui o que
 * pagou, com o comprovativo se o tiver. O aviso vai para a folha dos sócios
 * e por email para o clube; a tesouraria confere no extrato e manda o
 * recibo. O site não marca nada como pago: só o clube o faz.
 *
 * Chega como multipart/form-data, por causa do comprovativo.
 */

const naoFoiPossivel = `Não foi possível enviar o aviso. Tente novamente ou mande o comprovativo para ${clube.contactos.email}.`;

/** Nome de ficheiro seguro para o anexo do email. */
function nomeDoAnexo(original: string, referencia: string): string {
  const extensao = /\.([a-z0-9]{2,5})$/i.exec(original)?.[1]?.toLowerCase();
  return `comprovativo-${referencia}${extensao ? `.${extensao}` : ""}`;
}

export async function POST(request: Request) {
  if (!dentroDoLimite(`quotas:${quemPede(request)}`)) {
    return NextResponse.json(
      {
        ok: false,
        mensagem: `Recebemos vários avisos seguidos deste endereço. Espere uns minutos e tente de novo, ou escreva para ${clube.contactos.email}.`,
      },
      { status: 429 },
    );
  }

  // O comprovativo e os campos, com folga.
  if (
    Number(request.headers.get("content-length") ?? 0) >
    COMPROVATIVO_MAX_BYTES + 50_000
  ) {
    return NextResponse.json(
      {
        ok: false,
        erros: { comprovativo: "O comprovativo tem de ter menos de 3 MB." },
      },
      { status: 413 },
    );
  }

  let dados: FormData;
  try {
    dados = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, mensagem: "Pedido inválido." },
      { status: 400 },
    );
  }

  // Campo-armadilha, como no pedido de adesão.
  if (dados.get("sitio")) {
    return NextResponse.json(
      { ok: false, mensagem: naoFoiPossivel },
      { status: 400 },
    );
  }

  const texto = (campo: string) => {
    const v = dados.get(campo);
    return typeof v === "string" ? v : "";
  };

  const resultado = pagamentoQuotaSchema.safeParse({
    nome: texto("nome"),
    email: texto("email"),
    telefone: texto("telefone"),
    nif: texto("nif"),
    numeroSocio: texto("numeroSocio"),
    anos: dados.getAll("anos").filter((v) => typeof v === "string"),
    dataPagamento: texto("dataPagamento"),
    mensagem: texto("mensagem"),
    rgpd: texto("rgpd") === "on",
  });

  const erros = resultado.success ? {} : errosPorCampo(resultado.error);

  const ficheiro = dados.get("comprovativo");
  const temFicheiro = ficheiro instanceof File && ficheiro.size > 0;
  if (temFicheiro) {
    const erro = erroComprovativo(ficheiro);
    if (erro) erros.comprovativo = erro;
  }

  if (!resultado.success || Object.keys(erros).length > 0) {
    return NextResponse.json({ ok: false, erros }, { status: 422 });
  }

  const referencia = gerarReferencia("QT");
  const comprovativo = temFicheiro
    ? {
        nome: nomeDoAnexo(ficheiro.name, referencia),
        base64: Buffer.from(await ficheiro.arrayBuffer()).toString("base64"),
      }
    : undefined;

  const entregue = await registarPagamentoQuota({
    ...resultado.data,
    referencia,
    comprovativo,
  });

  return NextResponse.json({
    ok: true,
    entregue,
    referencia,
    totalCentimos: valorQuotas(resultado.data.anos),
  });
}
