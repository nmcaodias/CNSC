import { NextResponse } from "next/server";
import { errosPorCampo, pagamentoQuotaSchema } from "@/lib/schemas";
import {
  gerarReferencia,
  registarPagamentoQuota,
  valorQuotas,
} from "@/lib/pedidos";
import { porteiro, recusa, verificarTempo } from "@/lib/porteiro";
import {
  avisoAnterior,
  guardarAviso,
  verificarAvisosDoEmail,
  verificarTetoDoDia,
} from "@/lib/limites";
import {
  COMPROVATIVO_MAX_BYTES,
  prepararComprovativo,
  type ComprovativoPreparado,
} from "@/lib/comprovativo";
import { clube } from "@/content/clube";
import { emailConfirmacaoQuota, enviarConfirmacao } from "@/lib/confirmacoes";

/**
 * Aviso de quota paga. O sócio paga por transferência e diz aqui o que
 * pagou, com o comprovativo se o tiver. O aviso vai para a folha dos
 * pedidos e por email para o clube; a tesouraria confere no extrato e
 * manda o recibo. O site não marca nada como pago: só o clube o faz.
 *
 * Chega como multipart/form-data, por causa do comprovativo.
 *
 * Proteções, por ordem: origem, tamanho, limite por IP, campo-armadilha,
 * tempo mínimo, validação, comprovativo verdadeiro (`src/lib/comprovativo.ts`),
 * aviso repetido, limite por email e teto diário do site.
 */

const naoFoiPossivel = `Não foi possível enviar o aviso. Tente novamente ou mande o comprovativo para ${clube.contactos.email}.`;

export async function POST(request: Request) {
  // O comprovativo e os campos, com folga.
  const parado = await porteiro(
    request,
    "quotas",
    COMPROVATIVO_MAX_BYTES + 50_000,
  );
  if (parado) return parado;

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

  const cedo = await verificarTempo(dados.get("token"), "quotas");
  if (cedo) return cedo;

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

  // O comprovativo decide-se pelo conteúdo, não pelo tipo que o navegador
  // declara nem pela extensão do nome.
  const ficheiro = dados.get("comprovativo");
  let comprovativo: ComprovativoPreparado | null = null;
  if (ficheiro instanceof File && ficheiro.size > 0) {
    comprovativo = await prepararComprovativo(
      Buffer.from(await ficheiro.arrayBuffer()),
    );
    if (!comprovativo.ok) erros.comprovativo = comprovativo.erro;
  }

  if (!resultado.success || Object.keys(erros).length > 0) {
    return NextResponse.json({ ok: false, erros }, { status: 422 });
  }
  const aviso = resultado.data;
  const totalCentimos = valorQuotas(aviso.anos);

  // O mesmo email com os mesmos anos, hoje: já chegou, não se repete.
  const anterior = await avisoAnterior(aviso.email, aviso.anos);
  if (anterior) {
    return NextResponse.json({
      ok: true,
      repetido: true,
      entregue: true,
      referencia: anterior,
      totalCentimos,
    });
  }

  const doEmail = await verificarAvisosDoEmail(aviso.email);
  if (!doEmail.ok) return recusa(doEmail.mensagem);

  const teto = await verificarTetoDoDia();
  if (!teto.ok) return recusa(teto.mensagem, 503);

  const referencia = gerarReferencia("QT");
  const entregue = await registarPagamentoQuota({
    ...aviso,
    referencia,
    comprovativo: comprovativo?.ok
      ? {
          nome: `comprovativo-${referencia}.${comprovativo.extensao}`,
          base64: comprovativo.conteudo.toString("base64"),
        }
      : undefined,
  });
  let confirmacao = false;
  if (entregue) {
    await guardarAviso(aviso.email, aviso.anos, referencia);
    confirmacao = await enviarConfirmacao(
      aviso.email,
      emailConfirmacaoQuota(
        aviso,
        referencia,
        totalCentimos,
        Boolean(comprovativo?.ok),
      ),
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
