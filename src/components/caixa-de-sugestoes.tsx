"use client";

import { useState } from "react";
import { clube } from "@/content/clube";
import { Aviso, Button } from "@/components/ui";
import { Campo, Input, Textarea } from "@/components/form";

type Resposta =
  | { ok: true; entregue: boolean }
  | { ok: false; erros?: Record<string, string>; mensagem?: string };

/** A sugestão já escrita, pronta a seguir do email de quem a escreveu. */
function porEmail(texto: string, nome: string) {
  const corpo = nome ? `${texto}\n\n${nome}` : texto;
  return `mailto:${clube.contactos.email}?subject=${encodeURIComponent("Sugestão para o clube")}&body=${encodeURIComponent(corpo)}`;
}

/**
 * Caixa de sugestões. Só o texto é obrigatório: quem quiser resposta
 * deixa o email, quem não quiser não deixa nada.
 *
 * Se o servidor não conseguir entregar a sugestão ao clube, mostra-se um
 * botão que abre o programa de email com o texto já escrito. Nunca se
 * agradece uma sugestão que não chegou.
 */
export function CaixaDeSugestoes() {
  const [erros, setErros] = useState<Record<string, string>>({});
  const [aEnviar, setAEnviar] = useState(false);
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [estado, setEstado] = useState<
    { tipo: "entregue" } | { tipo: "porEmail"; href: string } | null
  >(null);

  async function submeter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const texto = String(dados.get("texto") ?? "").trim();
    const nome = String(dados.get("nome") ?? "").trim();
    const email = String(dados.get("email") ?? "").trim();

    setErros({});
    setMensagem(null);
    if (texto.length < 10) {
      setErros({ texto: "Escreva a sugestão com um pouco mais de detalhe." });
      return;
    }

    setAEnviar(true);
    try {
      const resposta = await fetch("/api/sugestoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          texto,
          nome,
          email,
          sitio: dados.get("sitio") ?? "",
        }),
      });
      const json: Resposta = await resposta.json();
      if (json.ok) {
        setEstado(
          json.entregue
            ? { tipo: "entregue" }
            : { tipo: "porEmail", href: porEmail(texto, nome) },
        );
        return;
      }
      if (json.erros) setErros(json.erros);
      setMensagem(
        json.mensagem ??
          (json.erros ? null : "Não foi possível enviar a sugestão."),
      );
    } catch {
      // Sem servidor à escuta, a sugestão segue pelo email da pessoa.
      setEstado({ tipo: "porEmail", href: porEmail(texto, nome) });
    } finally {
      setAEnviar(false);
    }
  }

  if (estado?.tipo === "entregue") {
    return (
      <div
        role="status"
        className="rounded-xl border border-mar-200 bg-mar-50 p-7"
      >
        <h3 className="text-xl font-medium tracking-tight text-tinta-950">
          Obrigado pela sugestão
        </h3>
        <p className="mt-2 leading-relaxed text-tinta-700">
          Chegou à Direção, que lê todas. Se deixou o email e a sugestão pedir
          resposta, o clube escreve-lhe.
        </p>
      </div>
    );
  }

  if (estado?.tipo === "porEmail") {
    return (
      <div
        role="status"
        className="rounded-xl border border-tinta-200 bg-tinta-50 p-7"
      >
        <h3 className="text-xl font-medium tracking-tight text-tinta-950">
          Falta só enviar
        </h3>
        <p className="mt-2 leading-relaxed text-tinta-700">
          A sugestão ainda não chegou ao clube. O botão abre o seu programa de
          email com o texto já escrito: é só carregar em enviar.
        </p>
        <p className="mt-6">
          <a
            href={estado.href}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-tinta-950 px-6 text-[0.9375rem] font-medium text-papel transition-colors hover:bg-tinta-900"
          >
            Enviar por email
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submeter} noValidate className="space-y-5">
      {mensagem && (
        <Aviso tom="atencao" titulo="Não foi possível enviar">
          {mensagem}
        </Aviso>
      )}

      {/* Armadilha para spam, como no pedido de adesão. */}
      <div aria-hidden="true" className="hidden">
        <label>
          Não preencha este campo
          <input type="text" name="sitio" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Campo etiqueta="A sua sugestão" obrigatorio erro={erros.texto}>
        {(p) => (
          <Textarea
            {...p}
            name="texto"
            rows={6}
            maxLength={2000}
            erro={erros.texto}
            required
          />
        )}
      </Campo>

      <div className="grid gap-5 sm:grid-cols-2">
        <Campo etiqueta="Nome" ajuda="Opcional." erro={erros.nome}>
          {(p) => (
            <Input {...p} name="nome" autoComplete="name" erro={erros.nome} />
          )}
        </Campo>
        <Campo
          etiqueta="Email"
          ajuda="Opcional. Só se quiser resposta."
          erro={erros.email}
        >
          {(p) => (
            <Input
              {...p}
              type="email"
              name="email"
              autoComplete="email"
              erro={erros.email}
            />
          )}
        </Campo>
      </div>

      <Button type="submit" disabled={aEnviar}>
        {aEnviar ? "A enviar…" : "Enviar sugestão"}
      </Button>
    </form>
  );
}
