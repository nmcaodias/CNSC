import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  apurar,
  fazerCaixa,
  filtrarLivro,
  porAtividade,
  porFinalidade,
  receitaPorOrigem,
  SEM_FILTRO,
} from "@/lib/apuramento";
import {
  interpretarPormenor,
  pecaDoFicheiro,
  type TextosDoAno,
} from "@/lib/contas-em-pormenor";

// Contas inventadas (ver tests/dados/contas/LEIA-ME.md, com as somas à mão).
const ler = (nome: string) =>
  readFileSync(new URL(`./dados/contas/${nome}`, import.meta.url), "utf8");
const textos: TextosDoAno = {
  livro: ler("livro-2020.csv"),
  compromissos: ler("por-pagar-receber-2020.csv"),
  apoios: ler("apoios-2020.csv"),
  dinheiro: ler("posicao-caixa-2020.csv"),
  obras: ler("obras-botes-2020.csv"),
};
const contas = interpretarPormenor(2020, "Provisório", textos)!;

afterEach(() => vi.restoreAllMocks());

describe("pecaDoFicheiro", () => {
  it.each([
    ["livro-2026.csv", "livro", 2026],
    ["por-pagar-receber-2026.csv", "compromissos", 2026],
    ["apoios-2025.csv", "apoios", 2025],
    ["Posicao-Caixa-2026.CSV", "dinheiro", 2026],
    ["obras-botes-2026.csv", "obras", 2026],
  ])("%s → %s de %i", (nome, peca, ano) => {
    expect(pecaDoFicheiro(nome)).toEqual({ peca, ano });
  });

  it("ignora os outros ficheiros da pasta", () => {
    expect(pecaDoFicheiro("botes.csv")).toBeNull();
    expect(pecaDoFicheiro("casa-dos-botes-2027.csv")).toBeNull();
    expect(pecaDoFicheiro("livro-2026.xlsx")).toBeNull();
  });
});

describe("interpretarPormenor", () => {
  it("lê as cinco peças do ano", () => {
    expect(contas.ano).toBe(2020);
    expect(contas.estado).toBe("Provisório");
    expect(contas.movimentos).toHaveLength(9);
    expect(contas.compromissos).toHaveLength(3);
    expect(contas.apoios).toHaveLength(3);
    expect(contas.dinheiro).toHaveLength(3);
    expect(contas.obras).toHaveLength(2);
  });

  it("das obras, só conta as do ano e deixa de fora o plano dos seguintes", () => {
    expect(contas.obras.map((o) => [o.obra, o.centimos, o.apoio])).toEqual([
      ["Reparação do casco", 40000, "Apoio 2020"],
      ["Arranjo de um sinistro", 6000, "Seguro"],
    ]);
  });

  it("lê o destino de um valor a receber e a parte de cada apoio nos botes", () => {
    expect(contas.compromissos.map((c) => c.para)).toEqual([
      "",
      "",
      "donativos-botes",
    ]);
    expect(contas.apoios.map((x) => x.botesDoAno)).toEqual([0, 25000, 0]);
  });

  it("passa os valores a cêntimos e as datas a AAAA-MM-DD", () => {
    expect(contas.movimentos[6].centimos).toBe(25050);
    expect(contas.dinheiro[1]).toMatchObject({
      inicio: 200000,
      fim: 203000,
      juros: 2000,
      data: "2020-12-15",
    });
  });

  it("aceita um recebimento sem data, mas não uma data mal escrita", () => {
    expect(contas.movimentos[1]).toMatchObject({ id: "X02", data: "" });

    const aviso = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(
      interpretarPormenor(2020, "Provisório", {
        ...textos,
        livro: textos.livro.replace("X04;2020-06-20", "X04;20 de junho"),
      }),
    ).toBeNull();
    expect(aviso).toHaveBeenCalledOnce();
  });

  it("lê um campo entre aspas com ponto e vírgula lá dentro", () => {
    expect(contas.movimentos[5].descricao).toBe(
      "Reparação do casco; tábuas novas",
    );
  });

  it("um apoio ainda por receber não tem ano de recebimento", () => {
    expect(contas.apoios.map((a) => a.anoRecebido)).toEqual([2019, null, 2020]);
  });

  it("só deixa passar as colunas que o site mostra", () => {
    expect(Object.keys(contas.movimentos[0]).sort()).toEqual(
      [
        "atividade",
        "centimos",
        "data",
        "descricao",
        "documentado",
        "documento",
        "estado",
        "finalidade",
        "id",
        "quem",
        "rubrica",
        "sentido",
        "talao",
      ].sort(),
    );
  });

  describe("recusa o ano inteiro", () => {
    const recusado = (peca: keyof TextosDoAno, texto: string) => {
      const aviso = vi.spyOn(console, "warn").mockImplementation(() => {});
      const r = interpretarPormenor(2020, "Provisório", {
        ...textos,
        [peca]: texto,
      });
      // O motivo fica no registo do servidor.
      expect(aviso).toHaveBeenCalledOnce();
      aviso.mockRestore();
      return r;
    };

    it("com um valor que não se percebe", () => {
      expect(
        recusado("livro", textos.livro.replace("300.00;300.00", "300,00;300")),
      ).toBeNull();
    });

    it("com um sentido que não é receita nem despesa", () => {
      expect(
        recusado(
          "livro",
          textos.livro.replace(";Receita;Quotas", ";Outro;Quotas"),
        ),
      ).toBeNull();
    });

    it("sem uma coluna obrigatória", () => {
      expect(
        recusado("dinheiro", textos.dinheiro.replace("inicio", "abertura")),
      ).toBeNull();
    });

    it("com uma coluna de NIF, IBAN ou morada", () => {
      for (const coluna of ["NIF", "iban", "Morada"])
        expect(
          recusado("livro", textos.livro.replace("natureza", coluna)),
        ).toBeNull();
    });

    it("com um IBAN em qualquer célula", () => {
      expect(
        recusado(
          "compromissos",
          textos.compromissos.replace(
            "Fatura de dezembro",
            "Pagar para PT50 0000 0000 0000 0000 0000 0",
          ),
        ),
      ).toBeNull();
    });

    it("sem a parte de cada apoio que foi para os botes", () => {
      expect(
        recusado("apoios", textos.apoios.replace("botes_do_ano", "outra")),
      ).toBeNull();
    });

    it("com uma obra sem ano", () => {
      expect(
        recusado("obras", textos.obras.replace("B;2021;", "B;em plano;")),
      ).toBeNull();
    });

    it("com o livro vazio", () => {
      expect(recusado("livro", textos.livro.split("\n")[0])).toBeNull();
    });
  });
});

describe("apurar", () => {
  const a = apurar(contas);

  it("faz o resultado pelo acréscimo", () => {
    expect(a).toMatchObject({
      recebido: 181050,
      aReceber: 85000,
      deAntes: 12000,
      paraDepois: 30000,
      juros: 2000,
      rendimentos: 250050,
      pagoDoAno: 96000,
      doAnoAnterior: 10000,
      aPagar: 15025,
      gastos: 111025,
      resultado: 139025,
    });
  });

  it("separa o investimento nos botes e quem o pagou", () => {
    expect(a).toMatchObject({
      investimento: 46000,
      apoioAosBotes: 25000,
      seguro: 6000,
      donativos: 5000,
      donativosPorReceber: 5000,
      meiosProprios: 10000,
    });
  });

  it("o excedente das atividades é o que fica sem os botes", () => {
    expect(a).toMatchObject({
      rendimentosDasAtividades: 214050,
      gastosDasAtividades: 65025,
      excedente: 149025,
    });
  });

  it("os dois andares dão o mesmo resultado do ano", () => {
    expect(a.excedente - a.meiosProprios).toBe(a.resultado);
  });

  it("um donativo já recebido conta como o prometido", () => {
    const recebido = apurar({
      ...contas,
      compromissos: contas.compromissos.filter((c) => c.id !== "C3"),
      movimentos: [
        ...contas.movimentos,
        {
          ...contas.movimentos[1],
          id: "X10",
          rubrica: "Donativos para os botes",
          centimos: 5000,
        },
      ],
    });
    expect(recebido).toMatchObject({
      donativos: 5000,
      donativosPorReceber: 0,
      meiosProprios: 10000,
      excedente: 149025,
      resultado: 139025,
    });
  });

  it("sem obras, o excedente é o resultado", () => {
    const semObras = apurar({ ...contas, obras: [] });
    expect(semObras.investimento).toBe(0);
    expect(semObras.excedente - semObras.meiosProprios).toBe(
      semObras.resultado,
    );
  });

  it("faz o balanço, com o apoio por gastar como dívida", () => {
    expect(a).toMatchObject({
      dinheiro: 376050,
      ativo: 461050,
      porAplicar: 50000,
      passivo: 65025,
      fundos: 396025,
      fundosNoInicio: 258000,
      acerto: -1000,
    });
  });

  it("fecha: fundos a 1 de janeiro, mais resultado, mais acerto", () => {
    expect(a.fundosNoInicio + a.resultado + a.acerto).toBe(a.fundos);
  });

  it("o acerto do balanço é o da caixa, sem os juros", () => {
    expect(a.acerto).toBe(fazerCaixa(contas).outros - a.juros);
  });

  it("um apoio por receber só conta em a receber", () => {
    const semApoioPorReceber = apurar({
      ...contas,
      apoios: contas.apoios.filter((x) => x.recebido > 0),
    });
    const { rendimentos, gastos, resultado, ativo, passivo, fundos, acerto } =
      a;
    expect(semApoioPorReceber).toMatchObject({
      rendimentos,
      gastos,
      resultado,
      ativo,
      passivo,
      fundos,
      acerto,
    });
  });
});

describe("fazerCaixa", () => {
  const c = fazerCaixa(contas);

  it("vai do dinheiro de 1 de janeiro ao do fim", () => {
    expect(c).toMatchObject({
      inicio: 300000,
      recebido: 181050,
      pago: 106000,
      outros: 1000,
      fim: 376050,
    });
    expect(c.inicio + c.recebido - c.pago + c.outros).toBe(c.fim);
  });

  it("conta os pagamentos e a despesa documentada", () => {
    expect(c).toMatchObject({
      pagamentos: 5,
      documentado: 61000,
      emFalta: 2,
    });
  });

  it("a data das contas é a do saldo mais recente", () => {
    expect(c.data).toBe("2020-12-15");
  });
});

describe("agrupamentos", () => {
  it("a despesa por finalidade soma o que se pagou", () => {
    const grupos = porFinalidade(contas.movimentos);
    expect(grupos.map((g) => [g.nome, g.despesa, g.documentado])).toEqual([
      ["Botes: mão-de-obra", 46000, 6000],
      ["Refeições", 30000, 30000],
      ["Troféus", 20000, 15000],
      ["Sede e funcionamento", 10000, 10000],
    ]);
    expect(grupos.reduce((t, g) => t + g.despesa, 0)).toBe(106000);
  });

  it("cada atividade com o que recebeu e pagou", () => {
    const regata = porAtividade(contas.movimentos)[0];
    expect(regata).toEqual({
      nome: "Regata de exemplo",
      receita: 100000,
      despesa: 50000,
      resultado: 50000,
      pagamentos: 2,
    });
  });

  it("um movimento sem atividade fica por classificar", () => {
    expect(
      porAtividade(contas.movimentos).find((x) => x.nome === "Por classificar"),
    ).toMatchObject({ receita: 6000, despesa: 46000, pagamentos: 2 });
  });

  it("a receita por origem, da maior para a menor", () => {
    expect(receitaPorOrigem(contas.movimentos)).toEqual([
      { nome: "Apoios do Município", centimos: 100000 },
      { nome: "Quotas", centimos: 50000 },
      { nome: "Festa", centimos: 25050 },
      { nome: "Seguros", centimos: 6000 },
    ]);
  });
});

describe("filtrarLivro", () => {
  const ids = (f: Partial<typeof SEM_FILTRO>) =>
    filtrarLivro(contas.movimentos, { ...SEM_FILTRO, ...f }).map((m) => m.id);

  it("sem filtros, mostra todos os pagamentos e nenhuma receita", () => {
    expect(ids({})).toEqual(["X01", "X04", "X05", "X06", "X08"]);
  });

  it("filtra por finalidade, atividade e estado", () => {
    expect(ids({ finalidade: "Troféus" })).toEqual(["X05"]);
    expect(ids({ atividade: "Regata de exemplo" })).toEqual(["X04", "X05"]);
    expect(ids({ atividade: "Por classificar" })).toEqual(["X06", "X08"]);
    expect(ids({ estado: "Documento em falta" })).toEqual(["X06"]);
  });

  it("procura sem olhar a acentos nem a maiúsculas", () => {
    expect(ids({ busca: "REPARACAO" })).toEqual(["X06"]);
    expect(ids({ busca: "ft 2020" })).toEqual(["X04", "X05", "X08"]);
  });
});
