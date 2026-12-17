"use client";

import { useState } from "react";
import { Aviso, Button } from "@/components/ui";
import { Campo, Input, Select } from "@/components/form";
import {
  ARTIGOS,
  NOMES_DOS_ARTIGOS as NOMES,
  TAMANHOS,
  type Artigo,
} from "@/content/loja";
import { BoneCompanha } from "./bone-companha";
import { Armadilha, FimDoPedido, usePedidoCurto } from "./pedido-curto";

const FICHAS: Record<Artigo, { texto: string; detalhes: [string, string][] }> =
  {
    bone: {
      texto:
        "O boné das companhas do clube. Seis gomos, perfil baixo e bordado em linha crua.",
      detalhes: [
        ["Cor", "Azul Atlântico, interior da pala azul-mar"],
        ["Tecido", "Sarja de algodão lavada"],
        ["Bordados", "CNSC à frente, 2001 atrás"],
        ["Fecho", "Fita do mesmo tecido com fivela de latão"],
      ],
    },
    tshirt: {
      texto:
        "Algodão grosso, corte direito e as letras do clube em azul. Pequena à frente, grande nas costas.",
      detalhes: [
        ["Cor", "Cru, estampado em azul Atlântico"],
        ["Tecido", "Algodão penteado, malha grossa"],
        ["Frente", "CNSC pequeno, ao peito"],
        ["Costas", "CNSC grande, Ribeiras · Pico · 2001"],
      ],
    },
  };

const AZUL = "#1f2a38";

/** A T-shirt desenhada, de frente ou de costas. */
function TShirt({ lado }: { lado: "frente" | "costas" }) {
  const corpo =
    "M128 40c18 14 42 20 72 20s54-6 72-20l78 30 42 84-58 26-16-26v268c0 8-6 12-13 12H105c-7 0-13-4-13-12V154l-16 26-58-26 42-84z";
  return (
    <svg
      viewBox="0 0 400 440"
      className="h-full w-full"
      role="img"
      aria-label={`T-shirt Companha cor crua, vista de ${lado === "frente" ? "frente, com CNSC pequeno ao peito" : "costas, com CNSC grande e Ribeiras · Pico · 2001"}`}
    >
      <defs>
        <linearGradient id="tecido" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6f3ec" />
          <stop offset="1" stopColor="#e4ded1" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="432" rx="150" ry="9" fill="#000" opacity=".12" />
      <path d={corpo} fill="url(#tecido)" stroke="#cfc8b8" strokeWidth="1.5" />
      {/* Dobras e sombra das mangas */}
      <path
        d="M92 154c10 40 8 120 4 240"
        stroke="#000"
        strokeOpacity=".06"
        strokeWidth="10"
        fill="none"
      />
      <path
        d="M308 154c-10 40-8 120-4 240"
        stroke="#000"
        strokeOpacity=".08"
        strokeWidth="12"
        fill="none"
      />
      {/* Bainhas com pesponto */}
      <path
        d="M22 160l54 24M378 160l-54 24"
        stroke="#b9b19f"
        strokeWidth="1.2"
        strokeDasharray="3 2.5"
      />
      <path
        d="M95 420h210"
        stroke="#b9b19f"
        strokeWidth="1.2"
        strokeDasharray="3 2.5"
      />
      {/* Gola */}
      {lado === "frente" ? (
        <>
          <path d="M128 40c18 26 42 40 72 40s54-14 72-40" fill="#d9d2c2" />
          <path
            d="M136 42c16 22 38 32 64 32s48-10 64-32"
            fill="none"
            stroke="#c4bca9"
            strokeWidth="7"
          />
          <path
            d="M136 50c16 20 38 30 64 30s48-10 64-30"
            fill="none"
            stroke="#b9b19f"
            strokeWidth="1"
            strokeDasharray="3 2.5"
          />
        </>
      ) : (
        <>
          <path
            d="M128 40c18 12 42 18 72 18s54-6 72-18"
            fill="none"
            stroke="#c4bca9"
            strokeWidth="7"
          />
          <text
            x="200"
            y="84"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="2"
            fill={AZUL}
            opacity=".8"
          >
            SANTA CRUZ DAS RIBEIRAS
          </text>
        </>
      )}
      {/* Estampado */}
      {lado === "frente" ? (
        <text
          x="262"
          y="132"
          textAnchor="middle"
          fontSize="19"
          fontWeight="800"
          letterSpacing="1"
          fill={AZUL}
        >
          CNSC
        </text>
      ) : (
        <>
          <text
            x="200"
            y="196"
            textAnchor="middle"
            fontSize="70"
            fontWeight="800"
            letterSpacing="2"
            fill={AZUL}
          >
            CNSC
          </text>
          <text
            x="200"
            y="224"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            letterSpacing="2.5"
            fill={AZUL}
          >
            RIBEIRAS · PICO · 2001
          </text>
        </>
      )}
    </svg>
  );
}

function Ficha({
  artigo,
  onReservar,
}: {
  artigo: Artigo;
  onReservar: () => void;
}) {
  const [lado, setLado] = useState<"frente" | "costas">("frente");
  const f = FICHAS[artigo];
  return (
    <article className="flex flex-col">
      {artigo === "bone" ? (
        <BoneCompanha descricao="Boné Companha azul, com CNSC bordado à frente, de lado liso." />
      ) : (
        <div className="relative aspect-[1/0.92] overflow-hidden rounded-2xl bg-[radial-gradient(90%_80%_at_50%_38%,#ffffff,#e9e6df)] p-8">
          <TShirt lado={lado} />
          <div
            role="group"
            aria-label="Vistas da T-shirt"
            className="absolute top-3 left-3 flex gap-1"
          >
            {(["frente", "costas"] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lado === l}
                onClick={() => setLado(l)}
                className={`min-h-9 rounded-md px-3 text-[0.8125rem] font-medium capitalize transition-colors ${lado === l ? "bg-white text-[#151514] shadow-sm" : "text-[#6f6d66] hover:text-[#151514]"}`}
              >
                {l === "frente" ? "Frente" : "Costas"}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-2xl font-medium tracking-tight text-tinta-950">
          {NOMES[artigo]}
        </h3>
        <p className="text-tinta-500">Preço a anunciar</p>
      </div>
      <p className="mt-3 leading-relaxed text-tinta-700">{f.texto}</p>
      <dl className="mt-5 divide-y divide-tinta-200 border-y border-tinta-200 text-[0.9375rem]">
        {f.detalhes.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 py-2.5">
            <dt className="text-tinta-950">{k}</dt>
            <dd className="text-tinta-500">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6">
        <Button type="button" onClick={onReservar}>
          Reservar
        </Button>
      </div>
    </article>
  );
}

/**
 * A loja do clube: o Boné Companha (sem marca de empresa) e a T-shirt
 * Companha. Ainda não há preço: quem reserva fica na lista e é avisado
 * primeiro.
 */
export function Loja() {
  const [artigo, setArtigo] = useState<Artigo>("bone");
  const { erros, setErros, aEnviar, mensagem, estado, enviar } =
    usePedidoCurto("/api/loja");

  function reservar(a: Artigo) {
    setArtigo(a);
    document
      .getElementById("reservar")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function submeter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const dados = {
      tipo: "reserva",
      artigo,
      tamanho: artigo === "tshirt" ? v("tamanho") : "",
      quantidade: Number(v("quantidade") || 1),
      nome: v("nome"),
      contacto: v("contacto"),
      sitio: v("sitio"),
    };
    const faltam: Record<string, string> = {};
    if (artigo === "tshirt" && !dados.tamanho)
      faltam.tamanho = "Escolha o tamanho.";
    if (dados.nome.length < 2) faltam.nome = "Indique o seu nome.";
    if (dados.contacto.length < 5)
      faltam.contacto = "Indique um email ou um telefone.";
    if (Object.keys(faltam).length) return setErros(faltam);
    await enviar(
      dados,
      `Loja: reserva de ${NOMES[artigo]}`,
      [
        `Artigo: ${NOMES[artigo]}`,
        dados.tamanho ? `Tamanho: ${dados.tamanho}` : "",
        `Quantidade: ${dados.quantidade}`,
        `Nome: ${dados.nome}`,
        `Contacto: ${dados.contacto}`,
      ]
        .filter(Boolean)
        .join("\n"),
    );
  }

  return (
    <>
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
        <Ficha artigo="bone" onReservar={() => reservar("bone")} />
        <Ficha artigo="tshirt" onReservar={() => reservar("tshirt")} />
      </div>

      <div
        id="reservar"
        className="mt-20 scroll-mt-24 grid gap-10 border-t border-tinta-200 pt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20"
      >
        <div>
          <h2 className="text-3xl font-medium tracking-tight text-tinta-950 sm:text-4xl">
            Reserve o seu
          </h2>
          <p className="mt-5 leading-relaxed text-tinta-700">
            A primeira série vai ser curta. Deixe o seu contacto e avisamos
            primeiro quando houver preço e data, sem compromisso.
          </p>
          <p className="mt-4 leading-relaxed text-tinta-500">
            O que a loja render vai para a conservação dos botes, para a
            formação e para as provas. As contas do clube são públicas.
          </p>
        </div>
        <div>
          {estado ? (
            <FimDoPedido estado={estado} titulo="Reserva registada">
              Fica na lista do {NOMES[artigo]}. Quando houver preço e data,
              avisamos primeiro.
            </FimDoPedido>
          ) : (
            <form onSubmit={submeter} noValidate className="space-y-5">
              {mensagem && (
                <Aviso tom="atencao" titulo="Não foi possível enviar">
                  {mensagem}
                </Aviso>
              )}
              <Armadilha />
              <div className="grid gap-5 sm:grid-cols-2">
                <Campo etiqueta="Artigo" obrigatorio>
                  {(p) => (
                    <Select
                      {...p}
                      value={artigo}
                      onChange={(e) => setArtigo(e.target.value as Artigo)}
                    >
                      {ARTIGOS.map((a) => (
                        <option key={a} value={a}>
                          {NOMES[a]}
                        </option>
                      ))}
                    </Select>
                  )}
                </Campo>
                {artigo === "tshirt" ? (
                  <Campo etiqueta="Tamanho" obrigatorio erro={erros.tamanho}>
                    {(p) => (
                      <Select
                        {...p}
                        name="tamanho"
                        defaultValue=""
                        erro={erros.tamanho}
                      >
                        <option value="" disabled>
                          Escolha
                        </option>
                        {TAMANHOS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </Select>
                    )}
                  </Campo>
                ) : (
                  <Campo etiqueta="Tamanho">
                    {(p) => <Input {...p} value="Único, ajustável" readOnly />}
                  </Campo>
                )}
              </div>
              <Campo etiqueta="Quantos" erro={erros.quantidade}>
                {(p) => (
                  <Input
                    {...p}
                    name="quantidade"
                    type="number"
                    min={1}
                    max={20}
                    defaultValue={1}
                    inputMode="numeric"
                    erro={erros.quantidade}
                  />
                )}
              </Campo>
              <Campo etiqueta="Nome" obrigatorio erro={erros.nome}>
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
              <Campo
                etiqueta="Email ou telemóvel"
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
              <Button type="submit" disabled={aEnviar}>
                {aEnviar ? "A enviar…" : "Quero ser avisado"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
