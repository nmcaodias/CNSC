"use client";

import Link from "@/components/ligacao";
import { useState } from "react";
import { useTokenFormulario } from "@/components/token-formulario";
import {
  categorias,
  categoriaPadrao,
  temVariasCategorias,
} from "@/content/quotas";
import { atividades } from "@/content/atividades";
import { clube } from "@/content/clube";
import { formatarEuros } from "@/lib/format";
import { Button, Aviso } from "@/components/ui";
import { useIrAoErro } from "@/components/ir-ao-erro";
import { DadosTransferencia } from "@/components/dados-transferencia";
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

export function FormularioAdesao({
  ano,
}: {
  /** O ano da quota, calculado no servidor: no navegador podia ser outro. */
  ano: number;
}) {
  const [categoria, setCategoria] = useState(categoriaPadrao.id);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [aEnviar, setAEnviar] = useState(false);
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [enviado, setEnviado] = useState<{
    referencia: string;
    totalCentimos: number;
    repetido: boolean;
    /** O email para onde foi a confirmação, ou `null` se não foi. */
    confirmadoPara: string | null;
    /** `null` se o pedido seguiu por email; senão, a ligação para o enviar. */
    porEmail: string | null;
  } | null>(null);
  const { token, renovar } = useTokenFormulario("adesao");
  const formulario = useIrAoErro(erros, mensagem);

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
      categoria,
      modalidades: dados.getAll("modalidades"),
      mensagem: dados.get("mensagem") ?? "",
      responsavel: dados.get("responsavel") ?? "",
      rgpd: dados.get("rgpd") === "on",
      estatutos: dados.get("estatutos") === "on",
      sitio: dados.get("sitio") ?? "",
      token,
    };

    try {
      const resposta = await fetch("/api/adesao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(corpo),
      });
      const json: Resposta = await resposta.json();

      if (json.ok) {
        // Se o servidor não conseguiu mandar o pedido ao clube, fica aqui
        // uma mensagem pronta para a pessoa o enviar do seu próprio email.
        const linhas = [
          `Pedido de adesão ${json.referencia}`,
          "",
          `Nome: ${corpo.nome}`,
          `Data de nascimento: ${corpo.dataNascimento}`,
          `Email: ${corpo.email}`,
          `Telefone: ${corpo.telefone}`,
          corpo.nif ? `NIF: ${corpo.nif}` : null,
          `Morada: ${corpo.morada}, ${corpo.codigoPostal} ${corpo.localidade}`,
          `Categoria: ${escolhida.nome}`,
          corpo.modalidades.length
            ? `Modalidades: ${corpo.modalidades.join(", ")}`
            : null,
          corpo.responsavel
            ? `Encarregado de educação: ${corpo.responsavel}`
            : null,
          corpo.mensagem ? `Mensagem: ${corpo.mensagem}` : null,
          "",
          "Aceito o tratamento dos meus dados pessoais e os estatutos do clube.",
        ].filter((l) => l !== null);
        setEnviado({
          repetido: Boolean(json.repetido),
          confirmadoPara: json.confirmacao ? String(corpo.email) : null,
          referencia: json.referencia,
          totalCentimos: json.totalCentimos,
          porEmail: json.entregue
            ? null
            : `mailto:${clube.contactos.email}?subject=${encodeURIComponent(`Pedido de adesão ${json.referencia}`)}&body=${encodeURIComponent(linhas.join("\n"))}`,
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

  if (enviado) {
    return (
      <div className="space-y-8">
        <div className="rounded-xl border border-mar-200 bg-mar-50 p-8">
          <h2 className="text-2xl font-medium tracking-tight text-tinta-950">
            {enviado.repetido
              ? "Já tínhamos o seu pedido"
              : enviado.porEmail
                ? "Falta só enviar o pedido"
                : "Pedido enviado"}
          </h2>
          {enviado.repetido ? (
            <p className="mt-3 leading-relaxed text-tinta-700">
              Recebemos há pouco um pedido de adesão com este email, por isso
              não o registámos outra vez. Se ainda não o fez, pague a primeira
              quota com a referência abaixo no descritivo. Para corrigir algum
              dado, escreva para {clube.contactos.email}.
            </p>
          ) : enviado.porEmail ? (
            <>
              <p className="mt-3 leading-relaxed text-tinta-700">
                O pedido está preenchido, mas ainda não chegou ao clube. Envie-o
                por email: o botão abre a mensagem já escrita, com os dados que
                indicou. Depois pague a primeira quota por transferência
                bancária, com a referência no descritivo.
              </p>
              <p className="mt-6">
                <a
                  href={enviado.porEmail}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-tinta-950 px-6 text-[0.9375rem] font-medium text-papel transition-colors hover:bg-tinta-900"
                >
                  Enviar o pedido por email
                </a>
              </p>
            </>
          ) : (
            <p className="mt-3 leading-relaxed text-tinta-700">
              Recebemos o seu pedido de adesão. Para o concluir, pague a
              primeira quota por transferência bancária, com a referência do
              pedido no descritivo. A Direção confirma a inscrição por email.
            </p>
          )}
          {enviado.confirmadoPara && (
            <p className="mt-4 text-sm leading-relaxed text-tinta-700">
              Enviámos um resumo para{" "}
              <strong className="text-tinta-950">
                {enviado.confirmadoPara}
              </strong>
              , com os próximos passos. Se não o encontrar, veja na pasta de
              spam.
            </p>
          )}
          <p className="mt-4 text-sm text-tinta-700">
            Referência do pedido:{" "}
            <strong className="font-mono text-tinta-950">
              {enviado.referencia}
            </strong>
          </p>
        </div>
        <DadosTransferencia
          titulo="Pagar a primeira quota"
          valor={formatarEuros(enviado.totalCentimos)}
          descritivo={enviado.referencia}
        />
      </div>
    );
  }

  return (
    <form
      ref={formulario}
      onSubmit={submeter}
      noValidate
      className="space-y-10"
    >
      <ResumoErros erros={erros} />

      {mensagem && (
        <Aviso tom="atencao" titulo="Não foi possível continuar">
          {mensagem}
        </Aviso>
      )}

      {/* Armadilha para spam: escondido de quem vê e de quem usa leitor de
          ecrã. Só um programa o preenche, e o servidor recusa esse pedido. */}
      <div aria-hidden="true" className="hidden">
        <label>
          Não preencha este campo
          <input type="text" name="sitio" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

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
                maxLength={20}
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

          <Campo etiqueta="Código postal" obrigatorio erro={erros.codigoPostal}>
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
                      {c.nome}: {formatarEuros(c.quotaAnualCentimos)}/ano
                    </option>
                  ))}
                </Select>
              )}
            </Campo>
          )}

          <div className="rounded-lg bg-tinta-50 p-5">
            <p className="text-sm leading-relaxed text-tinta-700">
              {escolhida.descricao}
            </p>
            {escolhida.requisitos && (
              <p className="mt-2 text-sm text-tinta-500">
                {escolhida.requisitos}
              </p>
            )}
            <dl className="mt-4 space-y-1.5 border-t border-tinta-200 pt-4 text-sm">
              {escolhida.joiaCentimos > 0 && (
                <div className="flex justify-between gap-4">
                  <dt className="text-tinta-700">Inscrição</dt>
                  <dd className="font-medium text-tinta-900">
                    {formatarEuros(escolhida.joiaCentimos)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt className="text-tinta-700">Quota de {ano}</dt>
                <dd className="font-medium text-tinta-900">
                  {formatarEuros(escolhida.quotaAnualCentimos)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-tinta-200 pt-2 text-base">
                <dt className="font-medium text-tinta-950">Total a pagar</dt>
                <dd className="font-medium text-tinta-950">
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
              <Checkbox name="modalidades" value={a.nome} etiqueta={a.nome} />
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
                Declaro que conheço e aceito os{" "}
                <Link
                  href="/transparencia#estatutos"
                  className="font-medium text-mar-700 underline underline-offset-4"
                >
                  estatutos
                </Link>{" "}
                do clube.{" "}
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
        </div>
      </Fieldset>

      <div className="flex flex-wrap items-center gap-4 border-t border-tinta-200 pt-8">
        <Button type="submit" disabled={aEnviar}>
          {aEnviar ? "A enviar…" : "Enviar pedido de adesão"}
        </Button>
        <p className="text-sm text-tinta-500">
          Dúvidas? {clube.contactos.email}
        </p>
      </div>
    </form>
  );
}
