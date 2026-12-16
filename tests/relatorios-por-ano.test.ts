import { describe, expect, it } from "vitest";
import { tipoDoDocumento } from "@/components/relatorios-por-ano";

describe("tipoDoDocumento", () => {
  it.each([
    ["Relatório de atividades 2025", "Relatório de atividades"],
    ["Relatório de contas 2024", "Contas"],
    ["Livro de contas 2017-2018 (manuscrito)", "Livro de contas"],
    ["Parecer do Conselho Fiscal 2025", "Parecer do Conselho Fiscal"],
    ["Ata da Assembleia Geral de março", "Ata"],
    ["Plano de atividades e orçamento 2026", "Plano e orçamento"],
    [
      "Relatório de execução do contrato-programa desportivo 2026",
      "Apoios públicos",
    ],
    ["Fotografias", "Documento"],
  ])("%s → %s", (titulo, tipo) => {
    expect(tipoDoDocumento(titulo)).toBe(tipo);
  });
});
