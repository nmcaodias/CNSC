"use client";

import { useState } from "react";
import {
  anosDisponiveis,
  categoriaPadrao,
  categorias,
  temVariasCategorias,
} from "@/content/quotas";
import { clube } from "@/content/clube";
import { formatarEuros } from "@/lib/format";
import { Button, Aviso } from "@/components/ui";
import { Campo, Fieldset, Input, ResumoErros, Select } from "@/components/form";

type Resposta =
  | { ok: true; url: string }
  | { ok: false; erros?: Record<string, string>; mensagem?: string };

export function FormularioQuotas() {
  const anos = anosDisponiveis();
  const anoCorrente = anos[0];

  const [categoria, setCategoria] = useState(categoriaPadrao.id);
  const [selecionados, setSelecionados] = useState<number[]>([anoCorrente]);
  const [donativo, setDonativo] = useState("0");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [aEnviar, setAEnviar] = useState(false);
  const [mensagem, setMensagem] = useState<string | null>(null);

  const escolhida = categorias.find((c) => c.id === categoria)!;
  const donativoCentimos = Math.round(
    Math.max(0, Number(donativo.replace(",", ".")) || 0) * 100,
  );
  const total =
    escolhida.quotaAnualCentimos * selecionados.length + donativoCentimos;

  function alternarAno(ano: number) {
    setSelecionados((atual) =>
      atual.includes(ano)
        ? atual.filter((a) => a !== ano)
        : [...atual, ano].sort((a, b) => b - a),
    );
  }

  async function submeter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAEnviar(true);
    setErros({});
    setMensagem(null);

    const dados = new FormData(e.currentTarget);
    const corpo = {
      nome: dados.get("nome"),
      email: dados.get("email"),
      numeroSocio: dados.get("numeroSocio") ?? "",
      categoria,
      anos: selecionados,
      donativo: donativoCentimos / 100,
    };

    try {
      const resposta = await fetch("/api/quotas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(corpo),
      });
      const json: Resposta = await resposta.json();

      if (json.ok) {
        window.location.href = json.url;
        return;
      }
      if (json.erros) setErros(json.erros);
      setMensagem(
        json.mensagem ??
          (json.erros ? null : "Não foi possível iniciar o pagamento."),
      );
    } catch {
      setMensagem(
        "Não conseguimos contactar o servidor. Verifique a ligação e tente novamente.",
      );
    } finally {
      setAEnviar(false);
    }
  }

  return (
    <form onSubmit={submeter} noValidate className="space-y-10">
      <ResumoErros erros={erros} />

      {mensagem && (
        <Aviso tom="atencao" titulo="Não foi possível continuar">
          {mensagem}
        </Aviso>
      )}

      <Fieldset
        legenda="Identificação"
        descricao="Usamos estes dados para associar o pagamento ao seu registo de sócio."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Campo etiqueta="Nome do sócio" obrigatorio erro={erros.nome}>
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
            etiqueta="Número de sócio"
            ajuda="Opcional. Se não souber, deixe em branco."
            erro={erros.numeroSocio}
          >
            {(p) => (
              <Input {...p} name="numeroSocio" erro={erros.numeroSocio} />
            )}
          </Campo>
        </div>
      </Fieldset>

      <Fieldset legenda="Quota">
        <div className="grid gap-5">
          {temVariasCategorias && (
            <Campo etiqueta="Categoria" obrigatorio erro={erros.categoria}>
              {(p) => (
                <Select
                  {...p}
                  name="categoria"
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  erro={erros.categoria}
                >
                  {categorias.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nome} — {formatarEuros(c.quotaAnualCentimos)}/ano
                    </option>
                  ))}
                </Select>
              )}
            </Campo>
          )}

          <fieldset>
            <legend className="text-sm font-medium text-basalto-900">
              Anos a pagar
              <span className="text-alerta-600" aria-hidden="true">
                {" "}
                *
              </span>
            </legend>
            <p className="mt-1 text-xs text-basalto-600">
              Pode regularizar até três anos de uma só vez. Para anos
              anteriores, contacte o clube.
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {anos.map((ano) => (
                <label
                  key={ano}
                  className="flex cursor-pointer items-center gap-3 rounded-lg border border-basalto-200 p-4 has-checked:border-mar-500 has-checked:bg-mar-50"
                >
                  <input
                    type="checkbox"
                    checked={selecionados.includes(ano)}
                    onChange={() => alternarAno(ano)}
                    className="h-5 w-5 shrink-0 rounded border-basalto-400 text-mar-600 focus:ring-2 focus:ring-mar-300"
                  />
                  <span>
                    <span className="block font-medium text-basalto-900">
                      {ano}
                    </span>
                    <span className="block text-sm text-basalto-600">
                      {ano === anoCorrente ? "Ano corrente" : "Em atraso"}
                    </span>
                  </span>
                </label>
              ))}
            </div>
            {erros.anos && (
              <p className="mt-2 text-sm font-medium text-alerta-700">
                {erros.anos}
              </p>
            )}
          </fieldset>

          <Campo
            etiqueta="Donativo adicional (€)"
            ajuda="Opcional. Reverte na totalidade para a manutenção da frota e para a Escola de Mar."
            erro={erros.donativo}
          >
            {(p) => (
              <Input
                {...p}
                name="donativo"
                inputMode="decimal"
                value={donativo}
                onChange={(e) => setDonativo(e.target.value)}
                erro={erros.donativo}
                className="max-w-40"
              />
            )}
          </Campo>
        </div>
      </Fieldset>

      {/* Resumo */}
      <div className="rounded-xl border border-mar-200 bg-mar-50 p-6">
        <h2 className="font-cond text-lg font-semibold text-mar-900">
          Resumo
        </h2>
        <dl className="mt-4 space-y-2 text-sm">
          {selecionados.length === 0 && (
            <p className="text-basalto-600">Nenhum ano selecionado.</p>
          )}
          {selecionados.map((ano) => (
            <div key={ano} className="flex justify-between gap-4">
              <dt className="text-basalto-700">
                Quota {ano} · {escolhida.nome}
              </dt>
              <dd className="font-medium text-basalto-900">
                {formatarEuros(escolhida.quotaAnualCentimos)}
              </dd>
            </div>
          ))}
          {donativoCentimos > 0 && (
            <div className="flex justify-between gap-4">
              <dt className="text-basalto-700">Donativo</dt>
              <dd className="font-medium text-basalto-900">
                {formatarEuros(donativoCentimos)}
              </dd>
            </div>
          )}
          <div className="flex justify-between gap-4 border-t border-mar-900/10 pt-3 text-base">
            <dt className="font-semibold text-mar-900">Total</dt>
            <dd className="font-semibold text-mar-900">
              {formatarEuros(total)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={aEnviar || selecionados.length === 0}>
          {aEnviar
            ? "A preparar pagamento…"
            : `Pagar ${formatarEuros(total)}`}
        </Button>
        <p className="text-sm text-basalto-600">
          Dúvidas? {clube.contactos.emailSocios}
        </p>
      </div>
    </form>
  );
}
