import { describe, expect, it } from "vitest";
import { adesaoSchema, errosPorCampo } from "@/lib/schemas";
import { categorias } from "@/content/quotas";
import { formatarEuros } from "@/lib/format";

const valido = {
  nome: "Maria da Silva",
  dataNascimento: "1990-05-12",
  email: "Maria@Exemplo.pt",
  telefone: "+351 912 345 678",
  nif: "",
  morada: "Rua de Baixo, 1",
  codigoPostal: "9930-309",
  localidade: "Lajes do Pico",
  categoria: categorias[0].id,
  modalidades: [],
  rgpd: true,
  estatutos: true,
};

describe("pedido de adesão", () => {
  it("aceita um pedido completo e normaliza o email", () => {
    const r = adesaoSchema.safeParse(valido);
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.email).toBe("maria@exemplo.pt");
  });

  it("valida o NIF pelo dígito de controlo", () => {
    expect(
      adesaoSchema.safeParse({ ...valido, nif: "512 060 231" }).success,
    ).toBe(true);
    const r = adesaoSchema.safeParse({ ...valido, nif: "512060232" });
    expect(r.success).toBe(false);
    if (!r.success) expect(errosPorCampo(r.error).nif).toMatch(/NIF/);
  });

  it("exige o consentimento e o código postal no formato certo", () => {
    const r = adesaoSchema.safeParse({
      ...valido,
      rgpd: false,
      codigoPostal: "9930",
    });
    expect(r.success).toBe(false);
    if (!r.success) {
      const erros = errosPorCampo(r.error);
      expect(Object.keys(erros)).toEqual(
        expect.arrayContaining(["rgpd", "codigoPostal"]),
      );
    }
  });

  it("recusa datas de nascimento no futuro", () => {
    const r = adesaoSchema.safeParse({
      ...valido,
      dataNascimento: "2999-01-01",
    });
    expect(r.success).toBe(false);
  });
});

describe("formatarEuros", () => {
  it("formata cêntimos em euros, à portuguesa", () => {
    expect(formatarEuros(2211100).replace(/\s/g, " ")).toBe("22 111,00 €");
  });
});
