"use client";

import { useState } from "react";
import { clube } from "@/content/clube";
import { Aviso, Button } from "@/components/ui";
import { Campo, Input, ResumoErros, Select, Textarea } from "@/components/form";

type Resposta =
  | { ok: true; referencia: string }
  | { ok: false; erros?: Record<string, string>; mensagem?: string };

export function FormularioContacto() {
  const [erros, setErros] = useState<Record<string, string>>({});
  const [aEnviar, setAEnviar] = useState(false);
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [enviada, setEnviada] = useState(false);

  async function submeter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAEnviar(true);
    setErros({});
    setMensagem(null);

    const dados = new FormData(e.currentTarget);
    try {
      const resposta = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: dados.get("nome"),
          email: dados.get("email"),
          assunto: dados.get("assunto") ?? "",
          mensagem: dados.get("mensagem"),
          website: dados.get("website") ?? "",
        }),
      });
      const json: Resposta = await resposta.json();

      if (json.ok) {
        setEnviada(true);
        return;
      }
      if (json.erros) setErros(json.erros);
      if (json.mensagem) setMensagem(json.mensagem);
    } catch {
      setMensagem(
        `Não conseguimos enviar a mensagem. Tente de novo ou escreva diretamente para ${clube.contactos.email}.`,
      );
    } finally {
      setAEnviar(false);
    }
  }

  if (enviada) {
    return (
      <div className="border border-white/20 bg-white/5 p-8">
        <h3 className="text-2xl font-medium text-white">Mensagem enviada</h3>
        <p className="mt-3 leading-relaxed text-mar-100">
          Obrigado pelo contacto. A secretaria responde assim que possível,
          para o email que indicou.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submeter} noValidate className="space-y-6">
      <h3 className="text-2xl font-medium text-white">Envie-nos uma mensagem</h3>

      <ResumoErros erros={erros} />

      {mensagem && (
        <Aviso tom="atencao" titulo="Não foi possível enviar">
          {mensagem}
        </Aviso>
      )}

      <div className="[&_label]:text-mar-100">
        <Campo etiqueta="Nome" obrigatorio erro={erros.nome}>
          {(p) => (
            <Input {...p} name="nome" autoComplete="name" erro={erros.nome} required />
          )}
        </Campo>
      </div>

      <div className="[&_label]:text-mar-100">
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
      </div>

      <div className="[&_label]:text-mar-100 [&_p]:text-mar-200">
        <Campo
          etiqueta="Assunto"
          ajuda="Opcional. Ajuda-nos a encaminhar a mensagem."
          erro={erros.assunto}
        >
          {(p) => (
            <Select {...p} name="assunto" erro={erros.assunto} defaultValue="">
              <option value="">Assunto geral</option>
              <option value="Sócios">Sócios e quotas</option>
              {clube.departamentos.map((d) => (
                <option key={d.nome} value={d.nome}>
                  {d.nome}
                </option>
              ))}
            </Select>
          )}
        </Campo>
      </div>

      <div className="[&_label]:text-mar-100">
        <Campo etiqueta="Mensagem" obrigatorio erro={erros.mensagem}>
          {(p) => (
            <Textarea {...p} name="mensagem" rows={6} erro={erros.mensagem} required />
          )}
        </Campo>
      </div>

      {/* Armadilha para robôs: escondida de quem vê e de leitores de ecrã. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="website">Não preencher</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" variante="contorno" disabled={aEnviar}>
        {aEnviar ? "A enviar…" : "Enviar mensagem"}
      </Button>
    </form>
  );
}
