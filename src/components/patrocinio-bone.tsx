"use client";

import { useState } from "react";
import { Aviso, Button } from "@/components/ui";
import { Campo, Input, Textarea } from "@/components/form";
import { BoneCompanha } from "./bone-companha";
import type { Vista } from "./bone-companha-desenho";
import { Armadilha, FimDoPedido, usePedidoCurto } from "./pedido-curto";

const recebe = [
  "O logótipo bordado num lado do boné das companhas, durante a época.",
  "O nome na página Apoiar do site, com ligação ao site da empresa.",
  "Fotografias do boné em uso, para as redes da empresa.",
  "No fim da época, um resumo: onde o boné esteve e o que o apoio pagou.",
];

/**
 * Patrocinar o Boné Companha: a empresa experimenta o nome ou o logótipo
 * no lado do boné e pede as condições. As condições não estão publicadas:
 * acertam-se caso a caso com a Direção.
 */
export function PatrocinioBone() {
  const [nome, setNome] = useState("A sua empresa");
  const [logo, setLogo] = useState<HTMLImageElement | null>(null);
  const [vistaPedida, setVistaPedida] = useState<{ v: Vista; n: number }>();
  const { erros, setErros, aEnviar, mensagem, estado, enviar } =
    usePedidoCurto("/api/patrocinio");

  function carregar(ficheiro: File | undefined) {
    if (!ficheiro || !ficheiro.type.startsWith("image/")) return;
    const leitor = new FileReader();
    leitor.onload = () => {
      const im = new Image();
      im.onload = () => {
        setLogo(im);
        setVistaPedida((p) => ({ v: "lado", n: (p?.n ?? 0) + 1 }));
      };
      im.src = String(leitor.result);
    };
    leitor.readAsDataURL(ficheiro);
  }

  async function submeter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const dados = {
      tipo: "patrocinio",
      empresa: v("empresa"),
      pessoa: v("pessoa"),
      contacto: v("contacto"),
      mensagem: v("mensagem"),
      sitio: v("sitio"),
    };
    const faltam: Record<string, string> = {};
    if (dados.empresa.length < 2) faltam.empresa = "Indique o nome da empresa.";
    if (dados.pessoa.length < 2)
      faltam.pessoa = "Indique a pessoa de contacto.";
    if (dados.contacto.length < 5)
      faltam.contacto = "Indique um email ou um telefone.";
    if (Object.keys(faltam).length) return setErros(faltam);
    await enviar(
      dados,
      `Patrocínio do Boné Companha: ${dados.empresa}`,
      [
        `Empresa: ${dados.empresa}`,
        `Pessoa de contacto: ${dados.pessoa}`,
        `Contacto: ${dados.contacto}`,
        "",
        dados.mensagem,
      ].join("\n"),
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
      <div>
        <BoneCompanha
          logo={logo}
          nome={nome.trim()}
          vistaPedida={vistaPedida}
          descricao={`Boné Companha azul, com CNSC bordado à frente e ${logo ? "o logótipo da empresa" : nome.trim() || "o nome da empresa"} bordado num lado.`}
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
          <Campo etiqueta="Experimente com a sua empresa">
            {(p) => (
              <Input
                {...p}
                value={nome}
                maxLength={26}
                autoComplete="organization"
                onChange={(e) => {
                  setNome(e.target.value);
                  setLogo(null);
                }}
              />
            )}
          </Campo>
          <label className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-tinta-300 px-5 text-[0.9375rem] font-medium text-tinta-950 transition-colors focus-within:outline-2 focus-within:outline-offset-2 hover:border-tinta-950">
            Carregar logótipo
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => carregar(e.target.files?.[0])}
            />
          </label>
        </div>
        <p className="mt-2 text-sm text-tinta-500">
          O logótipo aparece bordado a uma só cor, no lado do boné. A imagem não
          sai do seu computador.
        </p>
      </div>

      <div>
        <h3 className="text-2xl font-medium tracking-tight text-tinta-950">
          A sua empresa no boné das companhas
        </h3>
        <p className="mt-4 leading-relaxed text-tinta-700">
          Um lado do boné está reservado a uma empresa. Vai às regatas, às
          fotografias, à festa Terra do Mar e às redes do clube. As condições
          acertam-se com cada empresa: peça-as aqui.
        </p>
        <ul className="mt-6 space-y-2.5 text-tinta-700">
          {recebe.map((r) => (
            <li key={r} className="flex gap-3 leading-relaxed">
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-mar-500"
              />
              {r}
            </li>
          ))}
        </ul>

        <div className="mt-8">
          {estado ? (
            <FimDoPedido estado={estado} titulo="Pedido recebido">
              A Direção vai entrar em contacto consigo com as condições.
            </FimDoPedido>
          ) : (
            <form onSubmit={submeter} noValidate className="space-y-5">
              {mensagem && (
                <Aviso tom="atencao" titulo="Não foi possível enviar">
                  {mensagem}
                </Aviso>
              )}
              <Armadilha />
              <Campo etiqueta="Empresa" obrigatorio erro={erros.empresa}>
                {(p) => (
                  <Input
                    {...p}
                    name="empresa"
                    autoComplete="organization"
                    erro={erros.empresa}
                    required
                  />
                )}
              </Campo>
              <Campo
                etiqueta="Pessoa de contacto"
                obrigatorio
                erro={erros.pessoa}
              >
                {(p) => (
                  <Input
                    {...p}
                    name="pessoa"
                    autoComplete="name"
                    erro={erros.pessoa}
                    required
                  />
                )}
              </Campo>
              <Campo
                etiqueta="Email ou telefone"
                obrigatorio
                erro={erros.contacto}
              >
                {(p) => (
                  <Input
                    {...p}
                    name="contacto"
                    autoComplete="email"
                    erro={erros.contacto}
                    required
                  />
                )}
              </Campo>
              <Campo etiqueta="Mensagem" erro={erros.mensagem}>
                {(p) => (
                  <Textarea
                    {...p}
                    name="mensagem"
                    rows={3}
                    maxLength={1500}
                    erro={erros.mensagem}
                  />
                )}
              </Campo>
              <Button type="submit" disabled={aEnviar}>
                {aEnviar ? "A enviar…" : "Pedir as condições"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
