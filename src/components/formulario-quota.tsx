"use client";

import Link from "@/components/ligacao";
import { useState } from "react";
import { useTokenFormulario } from "@/components/token-formulario";
import { categoriaPadrao } from "@/content/quotas";
import { clube } from "@/content/clube";
import { formatarEuros } from "@/lib/format";
import { Aviso, Button } from "@/components/ui";
import { useIrAoErro } from "@/components/ir-ao-erro";
import {
  Campo,
  Checkbox,
  Fieldset,
  Input,
  ResumoErros,
  Textarea,
} from "@/components/form";

type Resposta =
  | {
      ok: true;
      entregue: boolean;
      /** O mesmo pedido já tinha chegado: esta é a referência dele. */
      repetido?: boolean;
      /** Saiu o email de confirmação para quem preencheu. */
      confirmacao?: boolean;
      referencia: string;
      totalCentimos: number;
    }
  | {
      ok: false;
      erros?: Record<string, string>;
      mensagem?: string;
      /** O token com a hora não serviu: pede-se outro. */
      novoToken?: boolean;
    };

/**
 * "Já paguei": o sócio diz que quotas pagou por transferência. O aviso vai
 * para a folha dos sócios e por email para a tesouraria (`/api/quotas`).
 */
export function FormularioQuota({
  anos,
  anoCorrente,
}: {
  /** Os anos a mostrar, calculados no servidor (ver `anosDeQuota`). */
  anos: number[];
  anoCorrente: number;
}) {
  const [escolhidos, setEscolhidos] = useState<number[]>([anoCorrente]);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [aEnviar, setAEnviar] = useState(false);
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [enviado, setEnviado] = useState<{
    referencia: string;
    totalCentimos: number;
    repetido: boolean;
    /** O email para onde foi a confirmação, ou `null` se não foi. */
    confirmadoPara: string | null;
    /** `null` se o aviso chegou ao clube; senão, a ligação para o enviar. */
    porEmail: string | null;
  } | null>(null);
  const { token, renovar } = useTokenFormulario("quotas");
  const formulario = useIrAoErro(erros, mensagem);

  const total = escolhidos.length * categoriaPadrao.quotaAnualCentimos;

  function alternar(ano: number) {
    setEscolhidos((atual) =>
      atual.includes(ano)
        ? atual.filter((a) => a !== ano)
        : [...atual, ano].sort(),
    );
  }

  async function submeter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAEnviar(true);
    setErros({});
    setMensagem(null);

    const dados = new FormData(e.currentTarget);

    try {
      const resposta = await fetch("/api/quotas", {
        method: "POST",
        body: dados,
      });
      const json: Resposta = await resposta.json();

      if (json.ok) {
        const linhas = [
          `Quota paga: ${escolhidos.join(", ")} (${formatarEuros(json.totalCentimos)})`,
          `Referência: ${json.referencia}`,
          "",
          `Nome: ${dados.get("nome")}`,
          dados.get("numeroSocio")
            ? `Nº de sócio: ${dados.get("numeroSocio")}`
            : null,
          `Email: ${dados.get("email")}`,
          dados.get("telefone") ? `Telefone: ${dados.get("telefone")}` : null,
          dados.get("nif") ? `NIF: ${dados.get("nif")}` : null,
          `Data da transferência: ${dados.get("dataPagamento")}`,
          dados.get("mensagem") ? `Mensagem: ${dados.get("mensagem")}` : null,
          "",
          "(Junte o comprovativo a este email.)",
        ].filter((l) => l !== null);
        setEnviado({
          repetido: Boolean(json.repetido),
          confirmadoPara: json.confirmacao ? String(dados.get("email")) : null,
          referencia: json.referencia,
          totalCentimos: json.totalCentimos,
          porEmail: json.entregue
            ? null
            : `mailto:${clube.contactos.email}?subject=${encodeURIComponent(`Quota paga ${escolhidos.join(", ")}`)}&body=${encodeURIComponent(linhas.join("\n"))}`,
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (json.novoToken) void renovar();
      if (json.erros) {
        setErros(json.erros);
      }
      if (json.mensagem) setMensagem(json.mensagem);
      if (!json.erros && !json.mensagem) {
        setMensagem("Não foi possível enviar o aviso. Tente novamente.");
      }
    } catch {
      setMensagem(
        "Não conseguimos contactar o servidor. Verifique a ligação e tente novamente.",
      );
    } finally {
      setAEnviar(false);
    }
  }

  if (enviado) {
    return (
      <div className="rounded-xl border border-mar-200 bg-mar-50 p-8">
        <h2 className="text-2xl font-medium tracking-tight text-tinta-950">
          {enviado.repetido
            ? "Já tínhamos este aviso"
            : enviado.porEmail
              ? "Falta só enviar o aviso"
              : "Obrigado!"}
        </h2>
        {enviado.repetido ? (
          <p className="mt-3 leading-relaxed text-tinta-700">
            Hoje já recebemos um aviso deste email para os mesmos anos, por isso
            não o registámos outra vez. A tesouraria vai conferir e mandar-lhe o
            recibo. Se faltar alguma coisa, escreva para {clube.contactos.email}
            .
          </p>
        ) : enviado.porEmail ? (
          <>
            <p className="mt-3 leading-relaxed text-tinta-700">
              O aviso está preenchido, mas ainda não chegou ao clube. Envie-o
              por email: o botão abre a mensagem já escrita. Junte-lhe o
              comprovativo da transferência.
            </p>
            <p className="mt-6">
              <a
                href={enviado.porEmail}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-tinta-950 px-6 text-[0.9375rem] font-medium text-papel transition-colors hover:bg-tinta-900"
              >
                Enviar o aviso por email
              </a>
            </p>
          </>
        ) : (
          <p className="mt-3 leading-relaxed text-tinta-700">
            Recebemos o aviso de pagamento de{" "}
            {formatarEuros(enviado.totalCentimos)}. A tesouraria confere a
            transferência no extrato e envia-lhe o recibo por email.
          </p>
        )}
        {enviado.confirmadoPara && (
          <p className="mt-4 text-sm leading-relaxed text-tinta-700">
            Enviámos um resumo para{" "}
            <strong className="text-tinta-950">{enviado.confirmadoPara}</strong>
            , com os próximos passos. Se não o encontrar, veja na pasta de spam.
          </p>
        )}
        <p className="mt-4 text-sm text-tinta-700">
          Referência do aviso:{" "}
          <strong className="font-mono text-tinta-950">
            {enviado.referencia}
          </strong>
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formulario}
      onSubmit={submeter}
      noValidate
      encType="multipart/form-data"
      className="space-y-10"
    >
      <ResumoErros erros={erros} />

      {mensagem && (
        <Aviso tom="atencao" titulo="Não foi possível continuar">
          {mensagem}
        </Aviso>
      )}

      <input type="hidden" name="token" value={token} />

      {/* Armadilha para spam, como no pedido de adesão. */}
      <div aria-hidden="true" className="hidden">
        <label>
          Não preencha este campo
          <input type="text" name="sitio" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Fieldset
        legenda="O sócio"
        descricao="Os campos marcados com * são obrigatórios. Se pagou por outra pessoa, ponha os dados dela."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Campo etiqueta="Nome completo" obrigatorio erro={erros.nome}>
              {(p) => (
                <Input
                  {...p}
                  name="nome"
                  autoComplete="name"
                  erro={erros.nome}
                  required
                />
              )}
            </Campo>
          </div>

          <Campo etiqueta="Email" obrigatorio erro={erros.email}>
            {(p) => (
              <Input
                {...p}
                type="email"
                name="email"
                autoComplete="email"
                erro={erros.email}
                required
              />
            )}
          </Campo>

          <Campo
            etiqueta="Telemóvel"
            ajuda="Opcional, mas ajuda-nos a completar a sua ficha de sócio."
            erro={erros.telefone}
          >
            {(p) => (
              <Input
                {...p}
                type="tel"
                name="telefone"
                autoComplete="tel"
                placeholder="+351 912 345 678"
                erro={erros.telefone}
              />
            )}
          </Campo>

          <Campo
            etiqueta="Número de sócio"
            ajuda="Opcional. Se não souber, deixe em branco."
            erro={erros.numeroSocio}
          >
            {(p) => (
              <Input
                {...p}
                name="numeroSocio"
                inputMode="numeric"
                erro={erros.numeroSocio}
              />
            )}
          </Campo>

          <Campo
            etiqueta="NIF"
            ajuda="Opcional. Necessário se quiser recibo com número de contribuinte."
            erro={erros.nif}
          >
            {(p) => (
              <Input
                {...p}
                name="nif"
                inputMode="numeric"
                maxLength={11}
                erro={erros.nif}
              />
            )}
          </Campo>
        </div>
      </Fieldset>

      <Fieldset
        legenda="O pagamento"
        descricao={`${formatarEuros(categoriaPadrao.quotaAnualCentimos)} por cada ano de quota.`}
      >
        <div className="grid gap-6">
          <div>
            <p className="text-[0.9375rem] font-medium text-tinta-900">
              Anos pagos
              <span className="text-alerta-600" aria-hidden="true">
                {" "}
                *
              </span>
            </p>
            <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
              {anos.map((ano) => (
                <li key={ano}>
                  <Checkbox
                    name="anos"
                    value={ano}
                    checked={escolhidos.includes(ano)}
                    onChange={() => alternar(ano)}
                    etiqueta={String(ano)}
                  />
                </li>
              ))}
            </ul>
            {erros.anos && (
              <p className="mt-1.5 text-sm font-medium text-alerta-700">
                {erros.anos}
              </p>
            )}
            <p className="mt-4 flex justify-between gap-4 rounded-lg bg-tinta-50 px-5 py-3 text-base">
              <span className="font-medium text-tinta-950">Total</span>
              <span className="font-medium text-tinta-950 tabular-nums">
                {formatarEuros(total)}
              </span>
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Campo
              etiqueta="Data da transferência"
              obrigatorio
              erro={erros.dataPagamento}
            >
              {(p) => (
                <Input
                  {...p}
                  type="date"
                  name="dataPagamento"
                  erro={erros.dataPagamento}
                  required
                />
              )}
            </Campo>

            <Campo
              etiqueta="Comprovativo"
              ajuda="Opcional. PDF ou imagem, até 3 MB."
              erro={erros.comprovativo}
            >
              {(p) => (
                <Input
                  {...p}
                  type="file"
                  name="comprovativo"
                  accept="application/pdf,image/jpeg,image/png,image/webp,image/heic,image/heif"
                  erro={erros.comprovativo}
                  className="py-2.5 text-sm file:mr-3 file:rounded-full file:border-0 file:bg-tinta-100 file:px-3 file:py-1 file:text-sm file:text-tinta-900"
                />
              )}
            </Campo>
          </div>

          <Campo etiqueta="Mensagem" ajuda="Opcional." erro={erros.mensagem}>
            {(p) => <Textarea {...p} name="mensagem" erro={erros.mensagem} />}
          </Campo>
        </div>
      </Fieldset>

      <Fieldset legenda="Declaração">
        <Checkbox
          name="rgpd"
          erro={erros.rgpd}
          etiqueta={
            <>
              Autorizo o tratamento destes dados para a gestão de sócios e de
              quotas, nos termos da{" "}
              <Link
                href="/privacidade"
                className="font-medium text-mar-700 underline underline-offset-4"
              >
                política de privacidade
              </Link>
              .{" "}
              <span className="text-alerta-600" aria-hidden="true">
                *
              </span>
            </>
          }
        />
      </Fieldset>

      <div className="flex flex-wrap items-center gap-4 border-t border-tinta-200 pt-8">
        <Button type="submit" disabled={aEnviar}>
          {aEnviar ? "A enviar…" : "Avisar que paguei"}
        </Button>
        <p className="text-sm text-tinta-500">
          Dúvidas? {clube.contactos.email}
        </p>
      </div>
    </form>
  );
}
