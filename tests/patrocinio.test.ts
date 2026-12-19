import { describe, expect, it } from "vitest";
import { pedidoPatrocinioSchema } from "@/lib/schemas";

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
