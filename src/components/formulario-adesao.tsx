"use client";

import Link from "next/link";
import { useState } from "react";
import { categorias, categoriaPadrao, temVariasCategorias } from "@/content/quotas";
import { atividades } from "@/content/atividades";
import { clube } from "@/content/clube";
import { formatarEuros } from "@/lib/format";
import { Button, Aviso } from "@/components/ui";
import {
  Campo,
  Checkbox,
  Fieldset,
  Input,
  ResumoErros,
  Select,
  Textarea,
} from "@/components/form";

type Resposta =
  | { ok: true; url: string }
  | { ok: true; semPagamento: true; referencia: string }
  | { ok: false; erros?: Record<string, string>; mensagem?: string };

export function FormularioAdesao() {
  const [categoria, setCategoria] = useState(categoriaPadrao.id);
  const [pagarAgora, setPagarAgora] = useState(true);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [aEnviar, setAEnviar] = useState(false);
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [referencia, setReferencia] = useState<string | null>(null);

  const escolhida = categorias.find((c) => c.id === categoria)!;
  const total = escolhida.joiaCentimos + escolhida.quotaAnualCentimos;

  async function submeter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAEnviar(true);
    setErros({});
    setMensagem(null);

    const dados = new FormData(e.currentTarget);
    const corpo = {
      nome: dados.get("nome"),
      dataNascimento: dados.get("dataNascimento"),
      email: dados.get("email"),
      telefone: dados.get("telefone"),
      nif: dados.get("nif") ?? "",
      morada: dados.get("morada"),
      codigoPostal: dados.get("codigoPostal"),
      localidade: dados.get("localidade"),
      categoria: dados.get("categoria"),
      modalidades: dados.getAll("modalidades"),
      mensagem: dados.get("mensagem") ?? "",
      responsavel: dados.get("responsavel") ?? "",
      rgpd: dados.get("rgpd") === "on",
      estatutos: dados.get("estatutos") === "on",
      pagarAgora,
    };

    try {
      const resposta = await fetch("/api/adesao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(corpo),
      });
      const json: Resposta = await resposta.json();

      if (json.ok) {
        if ("url" in json) {
          window.location.href = json.url;
        } else {
          setReferencia(json.referencia);
        }
        return;
      }

      if (json.erros) {
        setErros(json.erros);
        document
          .querySelector<HTMLElement>('[role="alert"]')
          ?.scrollIntoView({ block: "center" });
      }
      if (json.mensagem) setMensagem(json.mensagem);
      if (!json.erros && !json.mensagem) {
        setMensagem("Não foi possível enviar o pedido. Tente novamente.");
      }
    } catch {
      setMensagem(
        "Não conseguimos contactar o servidor. Verifique a ligação e tente novamente.",
      );
    } finally {
      setAEnviar(false);
    }
  }

  if (referencia) {
    return (
      <div className="rounded-xl border border-mar-200 bg-mar-50 p-8">
        <h2 className="font-cond text-2xl font-semibold text-mar-900">
          Pedido enviado
        </h2>
        <p className="mt-3 leading-relaxed text-basalto-800">
          Recebemos o seu pedido de adesão. A direção entra em contacto por
          email para confirmar a inscrição e enviar os dados de pagamento.
        </p>
        <p className="mt-4 text-sm text-basalto-700">
          Guarde a referência do pedido:{" "}
          <strong className="font-mono text-mar-900">{referencia}</strong>
        </p>
        <p className="mt-6 text-sm text-basalto-700">
          Para qualquer questão, escreva para{" "}
          <a
            href={`mailto:${clube.contactos.emailSocios}`}
            className="font-semibold text-ouro-700 underline underline-offset-4"
          >
            {clube.contactos.emailSocios}
          </a>
          .
        </p>
      </div>
    );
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
        legenda="Dados pessoais"
        descricao="Os campos marcados com * são obrigatórios."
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

          <Campo
            etiqueta="Data de nascimento"
            obrigatorio
            erro={erros.dataNascimento}
          >
            {(p) => (
              <Input
                {...p}
                type="date"
                name="dataNascimento"
                autoComplete="bday"
                erro={erros.dataNascimento}
                required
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
                maxLength={9}
                erro={erros.nif}
              />
            )}
          </Campo>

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

          <Campo etiqueta="Telefone" obrigatorio erro={erros.telefone}>
            {(p) => (
              <Input
                {...p}
                type="tel"
                name="telefone"
                autoComplete="tel"
                placeholder="+351 912 345 678"
                erro={erros.telefone}
                required
              />
            )}
          </Campo>
        </div>
      </Fieldset>

      <Fieldset legenda="Morada">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Campo etiqueta="Morada" obrigatorio erro={erros.morada}>
              {(p) => (
                <Input
                  {...p}
                  name="morada"
                  autoComplete="street-address"
                  erro={erros.morada}
                  required
                />
              )}
            </Campo>
          </div>

          <Campo
            etiqueta="Código postal"
            obrigatorio
            erro={erros.codigoPostal}
          >
            {(p) => (
              <Input
                {...p}
                name="codigoPostal"
                autoComplete="postal-code"
                placeholder="9930-000"
                erro={erros.codigoPostal}
                required
              />
            )}
          </Campo>

          <Campo etiqueta="Localidade" obrigatorio erro={erros.localidade}>
            {(p) => (
              <Input
                {...p}
                name="localidade"
                autoComplete="address-level2"
                erro={erros.localidade}
                required
              />
            )}
          </Campo>
        </div>
      </Fieldset>

      <Fieldset
        legenda="Quota"
        descricao={
          temVariasCategorias
            ? "Escolha a categoria que corresponde à sua situação."
            : "A quota é anual e igual para todos os sócios."
        }
      >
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

          <div className="rounded-lg bg-areia-50 p-5">
            <p className="text-sm leading-relaxed text-basalto-700">
              {escolhida.descricao}
            </p>
            {escolhida.requisitos && (
              <p className="mt-2 text-sm text-basalto-600">
                {escolhida.requisitos}
              </p>
            )}
            <dl className="mt-4 space-y-1.5 border-t border-mar-900/10 pt-4 text-sm">
              {escolhida.joiaCentimos > 0 && (
                <div className="flex justify-between gap-4">
                  <dt className="text-basalto-700">Joia de inscrição</dt>
                  <dd className="font-medium text-basalto-900">
                    {formatarEuros(escolhida.joiaCentimos)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt className="text-basalto-700">
                  Quota de {new Date().getFullYear()}
                </dt>
                <dd className="font-medium text-basalto-900">
                  {formatarEuros(escolhida.quotaAnualCentimos)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-mar-900/10 pt-2 text-base">
                <dt className="font-semibold text-mar-900">Total a pagar</dt>
                <dd className="font-semibold text-mar-900">
                  {formatarEuros(total)}
                </dd>
              </div>
            </dl>
          </div>

          <Campo
            etiqueta="Encarregado de educação"
            ajuda="A preencher apenas se o sócio for menor de 18 anos."
            erro={erros.responsavel}
          >
            {(p) => (
              <Input {...p} name="responsavel" erro={erros.responsavel} />
            )}
          </Campo>
        </div>
      </Fieldset>

      <Fieldset
        legenda="Atividades do seu interesse"
        descricao="Opcional. Ajuda-nos a organizar os grupos de treino."
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          {atividades.map((a) => (
            <li key={a.slug}>
              <Checkbox
                name="modalidades"
                value={a.nome}
                etiqueta={a.nome}
              />
            </li>
          ))}
        </ul>
      </Fieldset>

      <Fieldset legenda="Mensagem">
        <Campo
          etiqueta="Alguma coisa que devamos saber?"
          ajuda="Experiência anterior, condições de saúde relevantes, disponibilidade."
          erro={erros.mensagem}
        >
          {(p) => <Textarea {...p} name="mensagem" erro={erros.mensagem} />}
        </Campo>
      </Fieldset>

      <Fieldset legenda="Declarações">
        <div className="space-y-4">
          <Checkbox
            name="estatutos"
            erro={erros.estatutos}
            etiqueta={
              <>
                Declaro que conheço e aceito os estatutos e o regulamento
                interno do clube.{" "}
                <span className="text-alerta-600" aria-hidden="true">
                  *
                </span>
              </>
            }
          />
          <Checkbox
            name="rgpd"
            erro={erros.rgpd}
            etiqueta={
              <>
                Autorizo o tratamento dos meus dados pessoais para efeitos de
                gestão de sócios, nos termos da{" "}
                <Link
                  href="/privacidade"
                  className="font-medium text-ouro-700 underline underline-offset-4"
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
        </div>
      </Fieldset>

      <Fieldset
        legenda="Pagamento"
        descricao="Pode pagar já por MB WAY, Multibanco ou cartão, ou tratar disso depois na sede."
      >
        <div className="space-y-3">
          <label className="flex cursor-pointer gap-3 rounded-lg border border-basalto-200 p-4 has-checked:border-mar-500 has-checked:bg-mar-50">
            <input
              type="radio"
              name="quandoPagar"
              checked={pagarAgora}
              onChange={() => setPagarAgora(true)}
              className="mt-0.5 h-5 w-5 shrink-0 text-mar-600 focus:ring-2 focus:ring-mar-300"
            />
            <span>
              <span className="block font-medium text-basalto-900">
                Pagar agora {formatarEuros(total)}
              </span>
              <span className="mt-0.5 block text-sm text-basalto-600">
                Segue para pagamento seguro. A inscrição fica concluída assim
                que o pagamento for confirmado.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer gap-3 rounded-lg border border-basalto-200 p-4 has-checked:border-mar-500 has-checked:bg-mar-50">
            <input
              type="radio"
              name="quandoPagar"
              checked={!pagarAgora}
              onChange={() => setPagarAgora(false)}
              className="mt-0.5 h-5 w-5 shrink-0 text-mar-600 focus:ring-2 focus:ring-mar-300"
            />
            <span>
              <span className="block font-medium text-basalto-900">
                Enviar o pedido e pagar depois
              </span>
              <span className="mt-0.5 block text-sm text-basalto-600">
                A direção entra em contacto por email com os dados para
                transferência bancária.
              </span>
            </span>
          </label>
        </div>
      </Fieldset>

      <div className="flex flex-wrap items-center gap-4 border-t border-mar-900/10 pt-8">
        <Button type="submit" disabled={aEnviar}>
          {aEnviar
            ? "A enviar…"
            : pagarAgora
              ? `Continuar para pagamento · ${formatarEuros(total)}`
              : "Enviar pedido de adesão"}
        </Button>
        <p className="text-sm text-basalto-600">
          Dúvidas? {clube.contactos.emailSocios}
        </p>
      </div>
    </form>
  );
}
