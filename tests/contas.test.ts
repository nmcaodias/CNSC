import { describe, expect, it } from "vitest";
import { interpretarContas, lerCsv, lerValor } from "@/lib/contas";

describe("lerCsv", () => {
  it("lê aspas, vírgulas dentro de aspas e aspas duplicadas", () => {
    expect(lerCsv('a,"b, c","d ""e"""\r\n1,2,3\n')).toEqual([
      ["a", "b, c", 'd "e"'],
      ["1", "2", "3"],
    ]);
  });

  it("ignora linhas vazias", () => {
    expect(lerCsv("a,b\n,\n\nc,d")).toEqual([
      ["a", "b"],
      ["c", "d"],
    ]);
  });
});

describe("lerValor", () => {
  it.each([
    ["4.060,00 €", 406000],
    ["4060,00", 406000],
    ["4,060.00", 406000],
    ["4060", 406000],
    ["15290,5", 1529050],
    ["1.500", 150000],
    ["-12,30", -1230],
  ])("%s → %i cêntimos", (texto, centimos) => {
    expect(lerValor(texto)).toBe(centimos);
  });

  it("recusa texto que não é um valor", () => {
    expect(lerValor("")).toBeNull();
    expect(lerValor("abc")).toBeNull();
  });
});

describe("interpretarContas", () => {
  const folha = [
    "Ano,Tipo,Categoria,Valor,Estado,Nota",
    '2026,Receita,Festival,"15290,00",Provisório,',
    '2026,Receita,Quotas,"75,00",Provisório,',
    '2026,Receita,Quotas,"25,00",Provisório,',
    '2026,Despesa,Obras,"11452,85",Provisório,',
    '2026,,,,Provisório,"Falta receber o apoio."',
    '2025,Despesa,Seguros,"441,38",Aprovado,',
    "2025,Outra,Coisa,10,Aprovado,",
    "abc,Receita,Quotas,10,,",
  ].join("\n");

  const anos = interpretarContas(folha);

  it("agrupa por ano, do mais recente para o mais antigo", () => {
    expect(anos.map((a) => a.ano)).toEqual([2026, 2025]);
  });

  it("soma a mesma categoria e ordena do maior para o menor", () => {
    expect(anos[0].receitas).toEqual([
      { categoria: "Festival", centimos: 1529000 },
      { categoria: "Quotas", centimos: 10000 },
    ]);
    expect(anos[0].despesas).toEqual([
      { categoria: "Obras", centimos: 1145285 },
    ]);
  });

  it("guarda as notas e o estado do ano", () => {
    expect(anos[0].notas).toEqual(["Falta receber o apoio."]);
    expect(anos[0].estado).toBe("Provisório");
    expect(anos[1].estado).toBe("Aprovado");
  });

  it("devolve nada sem as colunas obrigatórias", () => {
    expect(interpretarContas("Ano,Valor\n2026,10")).toEqual([]);
  });
});
