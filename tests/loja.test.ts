import { describe, expect, it } from "vitest";
import {
  errosPorCampo,
  pedidoPatrocinioSchema,
  reservaSchema,
} from "@/lib/schemas";

const reserva = {
  tipo: "reserva",
  artigo: "bone",
  tamanho: "",
  quantidade: 2,
  nome: "Ana Exemplo",
  contacto: "ana@exemplo.pt",
};

describe("reserva na loja", () => {
  it("aceita um boné sem tamanho, com email ou telefone", () => {
    expect(reservaSchema.safeParse(reserva).success).toBe(true);
    expect(
      reservaSchema.safeParse({ ...reserva, contacto: "912 345 678" }).success,
    ).toBe(true);
  });

  it("exige o tamanho da T-shirt", () => {
    const r = reservaSchema.safeParse({ ...reserva, artigo: "tshirt" });
    expect(r.success).toBe(false);
    if (!r.success) expect(errosPorCampo(r.error).tamanho).toMatch(/tamanho/);
    expect(
      reservaSchema.safeParse({ ...reserva, artigo: "tshirt", tamanho: "M" })
        .success,
    ).toBe(true);
  });

  it("recusa contactos que não são email nem telefone", () => {
    const r = reservaSchema.safeParse({ ...reserva, contacto: "amanhã" });
    expect(r.success).toBe(false);
    if (!r.success) expect(errosPorCampo(r.error).contacto).toBeDefined();
  });

  it("limita a quantidade a 20 e recusa artigos que não existem", () => {
    expect(
      reservaSchema.safeParse({ ...reserva, quantidade: 21 }).success,
    ).toBe(false);
    expect(
      reservaSchema.safeParse({ ...reserva, artigo: "caneca" }).success,
    ).toBe(false);
  });
});

describe("pedido de condições de patrocínio", () => {
  const pedido = {
    tipo: "patrocinio",
    empresa: "Empresa Exemplo, Lda.",
    pessoa: "Rui Exemplo",
    contacto: "rui@exemplo.pt",
    mensagem: "",
  };

  it("aceita um pedido sem mensagem", () => {
    expect(pedidoPatrocinioSchema.safeParse(pedido).success).toBe(true);
  });

  it("exige a empresa e recusa ligações na mensagem", () => {
    expect(
      pedidoPatrocinioSchema.safeParse({ ...pedido, empresa: "" }).success,
    ).toBe(false);
    expect(
      pedidoPatrocinioSchema.safeParse({
        ...pedido,
        mensagem: "Veja www.exemplo.pt",
      }).success,
    ).toBe(false);
  });
});
