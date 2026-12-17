"use client";

import { useEffect, useRef, useState } from "react";
import { criarBone, type Bone, type Vista } from "./bone-companha-desenho";

const VISTAS: { v: Vista; nome: string }[] = [
  { v: "tres", nome: "Três quartos" },
  { v: "lado", nome: "Lado" },
  { v: "frente", nome: "Frente" },
  { v: "tras", nome: "Trás" },
];

/**
 * O Boné Companha desenhado, que roda ao arrastar. Com `logo` ou `nome`,
 * fica bordado no lado (o bloco dos patrocínios); sem eles, o lado fica
 * liso (a loja).
 */
export function BoneCompanha({
  logo = null,
  nome = "",
  vistaPedida,
  descricao,
}: {
  logo?: HTMLImageElement | null;
  nome?: string;
  /** Muda para esta vista quando o valor muda (ex.: ao carregar um logótipo). */
  vistaPedida?: { v: Vista; n: number };
  descricao: string;
}) {
  const tela = useRef<HTMLCanvasElement>(null);
  const bone = useRef<Bone | null>(null);
  const [vista, setVista] = useState<Vista | null>("tres");

  useEffect(() => {
    if (!tela.current) return;
    const b = criarBone(tela.current, setVista);
    bone.current = b;
    return () => {
      b.destruir();
      bone.current = null;
    };
  }, []);

  useEffect(() => {
    bone.current?.lado(logo, nome);
    // As letras dependem da fonte do site: redesenha quando chegar.
    document.fonts?.ready.then(() => bone.current?.lado(logo, nome));
  }, [logo, nome]);

  useEffect(() => {
    if (vistaPedida) bone.current?.vista(vistaPedida.v);
  }, [vistaPedida]);

  return (
    <div className="relative aspect-[1/0.92] overflow-hidden rounded-2xl bg-[radial-gradient(90%_80%_at_50%_38%,#f7f5f0,#e9e6df)]">
      <canvas
        ref={tela}
        role="img"
        aria-label={descricao}
        className="block h-full w-full cursor-grab touch-none active:cursor-grabbing"
      />
      <div
        role="group"
        aria-label="Vistas do boné"
        className="absolute top-3 left-3 flex flex-wrap gap-1"
      >
        {VISTAS.map(({ v, nome: n }) => (
          <button
            key={v}
            type="button"
            aria-pressed={vista === v}
            onClick={() => bone.current?.vista(v)}
            className={`min-h-9 rounded-md px-3 text-[0.8125rem] font-medium transition-colors ${vista === v ? "bg-white text-[#151514] shadow-sm" : "text-[#6f6d66] hover:text-[#151514]"}`}
          >
            {n}
          </button>
        ))}
      </div>
      <p className="pointer-events-none absolute bottom-3 left-4 text-[0.8125rem] text-[#6f6d66]">
        Arraste para rodar
      </p>
    </div>
  );
}
