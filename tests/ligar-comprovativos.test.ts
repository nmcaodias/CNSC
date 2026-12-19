import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

// O script corre no Apps Script da conta do clube; as regras testam-se aqui.
// Nomes de ficheiros e números inventados.
const L = createRequire(import.meta.url)(
  "../scripts/drive/ligar-comprovativos.gs",
);

const faturas = [
  { id: "a1", nome: "2020-03-01_FT_Fornecedor_A01-1234_material_100,00.pdf" },
  { id: "a2", nome: "2020-03-05_NC_Fornecedor_B02-555_devolucao_20,00.pdf" },
  { id: "a3", nome: "2020-03-09_RC_Fornecedor_2020.001.777_80,00.pdf" },
  { id: "a4", nome: "2020-04-02_FT_Outro_A01-12345_tinta_50,00.pdf" },
  {
    id: "a5",
    nome: "2020-04-03_FR_Seguros_F2020001-04112233_apolice_70,00.pdf",
  },
  { id: "a6", nome: "2020-04-04_FT_Loja_C9-777_x_1,00.pdf" },
  { id: "a7", nome: "2020-04-05_RC_Loja_C9-777_x_1,00.pdf" },
];
const pagamentos = [
  { id: "p1", nome: "2020-03-10_PG_Fornecedor_transferencia_80,00.pdf" },
  { id: "p2", nome: "2020-03-11_PG_A_talao_12,50.pdf" },
  { id: "p3", nome: "2020-03-11_PG_B_talao_12,50.pdf" },
];
const url = (id: string) => `https://drive.google.com/file/d/${id}/view`;

describe("ligar comprovativos", () => {
  it("lê os documentos de uma célula", () => {
    expect(L.documentosDe("FT A01/1234 + NC B02/555")).toEqual([
      { texto: "FT A01/1234", tipo: "ft", numero: "a01-1234" },
      { texto: "NC B02/555", tipo: "nc", numero: "b02-555" },
    ]);
  });

  it("liga cada documento ao seu PDF, pela ordem, e dá a linha por documentada", () => {
    const linha = {
      documento: "FT A01/1234 + NC B02/555 + RC 2020.001.777",
      pdf: "",
      estado: "Documento em falta",
      valor: "80.00",
    };
    expect(L.mudancasDaLinha(linha, faturas, pagamentos)).toEqual({
      pdf: [url("a1"), url("a2"), url("a3")].join(" "),
      estado: "Documentado",
      documentado: "80.00",
    });
  });

  it("não confunde um número com o pedaço de outro maior", () => {
    expect(
      L.ficheiroDoDocumento(L.documentosDe("FT A01/1234")[0], faturas).id,
    ).toBe("a1");
    expect(
      L.ficheiroDoDocumento(L.documentosDe("FT A01/12345")[0], faturas).id,
    ).toBe("a4");
  });

  it("com o mesmo número em dois ficheiros, escolhe pelo tipo de documento", () => {
    expect(
      L.ficheiroDoDocumento(L.documentosDe("RC C9/777")[0], faturas).id,
    ).toBe("a7");
  });

  it("aceita o número escrito com a série separada, pelo fim, se for único", () => {
    expect(
      L.ficheiroDoDocumento(L.documentosDe("FR F 2020001/04112233")[0], faturas)
        .id,
    ).toBe("a5");
  });

  it("na dúvida não liga, e nunca muda o que já está escrito", () => {
    const semFicheiro = {
      documento: "FT Z99/9999",
      pdf: "",
      estado: "Documento em falta",
    };
    expect(L.mudancasDaLinha(semFicheiro, faturas, pagamentos)).toEqual({});
    const umDeDois = { documento: "FT A01/1234 + FT Z99/9999", pdf: "" };
    expect(L.mudancasDaLinha(umDeDois, faturas, pagamentos)).toEqual({});
    const jaLigado = { documento: "FT A01/1234", pdf: url("outro") };
    expect(L.mudancasDaLinha(jaLigado, faturas, pagamentos)).toEqual({});
    expect(L.mudancasDaLinha({ documento: "OU" }, faturas, pagamentos)).toEqual(
      {},
    );
  });

  it("liga o talão pela data e pelo valor, se houver um só", () => {
    const linha = {
      talao: "Sim",
      pdf_talao: "",
      data: "10/03/2020",
      valor: "80,00",
    };
    expect(L.mudancasDaLinha(linha, faturas, pagamentos)).toEqual({
      pdf_talao: url("p1"),
    });
    const dois = {
      talao: "Sim",
      pdf_talao: "",
      data: "2020-03-11",
      valor: "12.50",
    };
    expect(L.mudancasDaLinha(dois, faturas, pagamentos)).toEqual({});
  });

  describe("a pasta pública", () => {
    const publicas = [
      { id: "pub1", nome: faturas[0].nome },
      { id: "pub3", nome: faturas[2].nome },
    ];

    it("liga primeiro à cópia pública, sem a contar como segundo candidato", () => {
      const linha = { documento: "FT A01/1234 + NC B02/555", pdf: "" };
      expect(L.mudancasDaLinha(linha, faturas, pagamentos, publicas).pdf).toBe(
        [url("pub1"), url("a2")].join(" "),
      );
    });

    it("troca uma ligação já escrita pela da cópia pública com o mesmo nome", () => {
      const linha = {
        documento: "FT A01/1234 + NC B02/555",
        pdf: [url("a1"), url("a2")].join(" "),
      };
      expect(L.mudancasDaLinha(linha, faturas, pagamentos, publicas)).toEqual({
        pdf: [url("pub1"), url("a2")].join(" "),
      });
    });

    it("não mexe em ligações que não são de Faturas e recibos, nem sem cópia", () => {
      const linha = {
        documento: "FT A01/1234",
        pdf: "https://drive.google.com/file/d/outro/view",
      };
      expect(L.mudancasDaLinha(linha, faturas, pagamentos, publicas)).toEqual(
        {},
      );
      const semCopia = { documento: "NC B02/555", pdf: url("a2") };
      expect(
        L.mudancasDaLinha(semCopia, faturas, pagamentos, publicas),
      ).toEqual({});
    });
  });
});
