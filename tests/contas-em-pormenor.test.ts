import type { ContasEmPormenor } from "@/lib/apuramento";
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  apurar,
  creditos,
  detalheDosResultados,
  dividas,
  documentacao,
  fazerCaixa,
  filtrarLivro,
  mapaDeCaixa,
  NOME_RESERVADO,
  nomesReservados,
  PARTICULAR,
  semNomesDePessoas,
  semNotasInternas,
  soDocumentosPublicos,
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
import { lerCsv } from "@/lib/contas";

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
    // Uma Folha de cálculo Google tem o nome sem ".csv".
    ["livro-2026", "livro", 2026],
    ["obras-botes-2026", "obras", 2026],
  ])("%s → %s de %i", (nome, peca, ano) => {
    expect(pecaDoFicheiro(nome)).toEqual({ peca, ano });
  });

  it("ignora os outros ficheiros da pasta", () => {
    expect(pecaDoFicheiro("botes.csv")).toBeNull();
    expect(pecaDoFicheiro("casa-dos-botes-2027.csv")).toBeNull();
    expect(pecaDoFicheiro("livro-2026.xlsx")).toBeNull();
  });
});

/**
 * Os mesmos ficheiros como uma Folha do Google os exporta quando foram
 * escritos à portuguesa: vírgulas a separar, vírgula decimal, datas com
 * barras.
 */
function comoFolha(texto: string): string {
  const linhas = lerCsv(texto.replace(/^\ufeff/, ""), ";");
  const campo = (c: string) => {
    const v = /^-?\d+\.\d+$/.test(c)
      ? c.replace(".", ",")
      : c.replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$3/$2/$1");
    return /[",\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v;
  };
  return linhas.map((l) => l.map(campo).join(",")).join("\r\n");
}

describe("uma Folha de cálculo Google em vez do CSV", () => {
  it("dá exatamente as mesmas contas", () => {
    const folhas = Object.fromEntries(
      Object.entries(textos).map(([peca, texto]) => [peca, comoFolha(texto)]),
    ) as TextosDoAno;
    expect(folhas.livro).not.toBe(textos.livro);
    expect(folhas.livro).toMatch(/\d,\d{2}/);
    expect(interpretarPormenor(2020, "Provisório", folhas)).toEqual(contas);
  });

  it("aceita valores com espaço nos milhares e o símbolo do euro", () => {
    const livro = textos.livro.replace(/;(\d+)\.(\d{2});/, (_, e, c) => {
      const inteiro = Number(e).toLocaleString("pt-PT").replace(/\s/g, " ");
      return `;${inteiro},${c} €;`;
    });
    expect(livro).not.toBe(textos.livro);
    expect(
      interpretarPormenor(2020, "Provisório", { ...textos, livro }),
    ).toEqual(contas);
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
        "natureza",
        "pdfs",
        "pdfsDoTalao",
        "quem",
        "rubrica",
        "sentido",
        "talao",
      ].sort(),
    );
  });

  it("lê a linha do balanço e a da demonstração de cada valor por liquidar", () => {
    expect(
      contas.compromissos.map((c) => [c.id, c.conta, c.rotulo, c.dr]),
    ).toEqual([
      ["C1", "Créditos a receber", "apoio de 2020, contratado", "subsidios"],
      ["C2", "Fornecedores", "", "fse"],
      [
        "C3",
        "Associados e doadores",
        "donativos para um bote, por receber",
        "subsidios",
      ],
    ]);
  });

  it("lê as ligações aos comprovativos, pela ordem dos documentos", () => {
    const [, , , x04, x05, x06] = contas.movimentos;
    expect(x04.pdfs).toEqual([
      "https://drive.google.com/file/d/exemplo-ft-2020-1/view",
      "https://drive.google.com/file/d/exemplo-rc-2020-1/view",
    ]);
    expect(x04.pdfsDoTalao).toEqual([]);
    expect(x05.pdfs).toEqual([]);
    expect(x05.pdfsDoTalao).toEqual([
      "https://drive.google.com/file/d/exemplo-talao-x05/view",
    ]);
    expect([x06.pdfs, x06.pdfsDoTalao]).toEqual([[], []]);
  });

  it("um livro sem as colunas das ligações lê-se na mesma, sem ligações", () => {
    const semLigacoes = interpretarPormenor(2020, "Provisório", {
      ...textos,
      livro: textos.livro
        .split("\n")
        .map((l) => l.split(";").slice(0, -2).join(";"))
        .join("\n"),
    })!;
    expect(semLigacoes.movimentos).toHaveLength(9);
    expect(semLigacoes.movimentos.every((m) => m.pdfs.length === 0)).toBe(true);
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
        recusado(
          "livro",
          textos.livro.replace("300.00;300.00", "trezentos;300"),
        ),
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

    it("com uma ligação que não é ao Drive do clube", () => {
      const doDrive = "https://drive.google.com/file/d/exemplo-ft-2019-9/view";
      for (const outra of [
        "javascript:alert(1)",
        "https://exemplo.pt/fatura.pdf",
        "http://drive.google.com/file/d/exemplo/view",
        "https://drive.google.com.exemplo.pt/file/d/exemplo/view",
      ])
        expect(
          recusado("livro", textos.livro.replace(doDrive, outra)),
        ).toBeNull();
    });

    it("com um valor por liquidar sem linha do balanço", () => {
      expect(
        recusado(
          "compromissos",
          textos.compromissos.replace(";Fornecedores;;fse", ";;;fse"),
        ),
      ).toBeNull();
      expect(
        recusado(
          "compromissos",
          textos.compromissos.replace(";conta;rotulo;", ";outra;rotulo;"),
        ),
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

  it("um donativo particular que paga uma fatura não vai para os botes", () => {
    const [despesa, receita] = [
      contas.movimentos.find((x) => x.sentido === "Despesa")!,
      contas.movimentos.find((x) => x.sentido === "Receita")!,
    ];
    const com = apurar({
      ...contas,
      movimentos: [
        ...contas.movimentos,
        { ...despesa, id: "X10", rubrica: "Outras despesas", centimos: 2000 },
        {
          ...receita,
          id: "X11",
          rubrica: "Donativo particular",
          centimos: 2000,
        },
      ],
    });
    expect(com.resultado).toBe(a.resultado);
    expect(com.donativos).toBe(a.donativos);
    expect(com.meiosProprios).toBe(a.meiosProprios);
    expect(com.naturezas.vendas).toBe(a.naturezas.vendas);
    expect(com.naturezas.subsidios).toBe(a.naturezas.subsidios + 2000);
  });

  it("colunas a mais, obras em espécie e outros destinos não mudam as contas", () => {
    // O que a contabilidade acrescenta para os painéis dos botes: uma
    // coluna de apoio estimado, obras de valor zero (contributos em
    // espécie) e compromissos marcados como sendo das obras dos botes.
    const [cabecalho, ...obras] = textos.obras.trimEnd().split("\n");
    const emEspecie = obras[0].split(";");
    emEspecie[2] = "Vela doada";
    emEspecie[5] = "0.00";
    const outras = interpretarPormenor(2020, "Provisório", {
      ...textos,
      obras: [
        `${cabecalho};apoio_estimado`,
        ...obras.map((l) => `${l};10.00`),
        `${emEspecie.join(";")};`,
      ].join("\n"),
      compromissos: textos.compromissos.replace(
        "Fatura recebida;;;Fornecedores",
        "Fatura recebida;obras-botes;;Fornecedores",
      ),
    })!;
    expect(outras.compromissos[1].para).toBe("obras-botes");
    expect(outras.obras).toHaveLength(contas.obras.length + 1);
    expect(apurar(outras)).toEqual(a);
  });

  it("põe cada rendimento e cada gasto na sua linha do modelo", () => {
    expect(a.naturezas).toEqual({
      vendas: 75050,
      subsidios: 167000,
      mercadorias: 30000,
      fseDosBotes: 46000,
      fseRestantes: 15025,
      outrosRendimentos: 6000,
      outrosGastos: 20000,
      depreciacoes: 0,
      antesDeJuros: 137025,
    });
  });

  it("as linhas por naturezas somam o resultado líquido", () => {
    const n = a.naturezas;
    const antes =
      n.vendas +
      n.subsidios +
      n.outrosRendimentos -
      n.mercadorias -
      n.fseDosBotes -
      n.fseRestantes -
      n.outrosGastos;
    expect(antes).toBe(n.antesDeJuros);
    expect(antes + a.juros).toBe(a.resultado);
  });

  it("uma dívida de mercadorias ou de taxas vai para a sua linha", () => {
    const outra = (dr: string) =>
      apurar({
        ...contas,
        compromissos: contas.compromissos.map((c) =>
          c.id === "C2" ? { ...c, dr } : c,
        ),
      }).naturezas;
    expect(outra("cmvmc")).toMatchObject({
      mercadorias: 45025,
      fseRestantes: 0,
    });
    expect(outra("outros-gastos")).toMatchObject({
      outrosGastos: 35025,
      fseRestantes: 0,
    });
  });

  it("diz o resultado sem os donativos ainda por receber", () => {
    expect(a.semDonativosPorReceber).toBe(134025);
  });

  it("calcula os quatro indicadores", () => {
    const i = a.indicadores;
    expect(i.financiamentoExterno).toBeCloseTo(360 / 460, 10);
    expect(i.autonomia).toBeCloseTo(3960.25 / 4610.5, 10);
    expect(i.liquidez).toBeCloseTo(3760.5 / 150.25, 10);
    expect(i.pesoDosSubsidios).toBeCloseTo(1670 / 2500.5, 10);
  });

  it("sem divisor, o indicador fica por calcular", () => {
    const vazio = apurar({
      ...contas,
      compromissos: [],
      obras: [],
    }).indicadores;
    expect(vazio.financiamentoExterno).toBeNull();
    expect(vazio.liquidez).toBeNull();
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

describe("linhas do balanço", () => {
  const linha = (
    id: string,
    sentido: "A receber" | "A pagar",
    conta: string,
  ) => ({ ...contas.compromissos[0], id, sentido, conta });

  it("os créditos vêm pela ordem do modelo", () => {
    expect(
      creditos([
        linha("a", "A receber", "Associados e doadores"),
        linha("b", "A pagar", "Fornecedores"),
        linha("c", "A receber", "Outra conta"),
        linha("d", "A receber", "Créditos a receber"),
        linha("e", "A receber", "Associados e doadores"),
      ]).map((c) => c.id),
    ).toEqual(["d", "a", "e", "c"]);
  });

  it("as dívidas separam-se pelos diferimentos, sem perder nenhuma", () => {
    const { antes, depois } = dividas([
      linha("a", "A pagar", "Outros passivos correntes"),
      linha("b", "A pagar", "Estado e outros entes públicos"),
      linha("c", "A receber", "Créditos a receber"),
      linha("d", "A pagar", "Fornecedores"),
      linha("e", "A pagar", "Conta nova"),
    ]);
    expect(antes.map((c) => c.id)).toEqual(["d", "b"]);
    expect(depois.map((c) => c.id)).toEqual(["a", "e"]);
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
      // Quatro abrem um PDF: três o documento e um só o talão.
      comPdf: 4,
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
      [
        "Comida e bebida da festa, com almoço oferecido às tripulações",
        30000,
        30000,
      ],
      ["Filiações, inscrições e licenças desportivas", 20000, 15000],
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
      { nome: "Indemnização de seguro", centimos: 6000 },
    ]);
  });
});

describe("filtrarLivro", () => {
  const ids = (f: Partial<typeof SEM_FILTRO>) =>
    filtrarLivro(contas.movimentos, { ...SEM_FILTRO, ...f }).map((m) => m.id);

  it("sem filtros, mostra todos os pagamentos por ordem de data, e nenhuma receita", () => {
    expect(ids({})).toEqual(["X01", "X04", "X05", "X08", "X06"]);
  });

  it("filtra por finalidade, atividade e estado", () => {
    expect(
      ids({ finalidade: "Filiações, inscrições e licenças desportivas" }),
    ).toEqual(["X05"]);
    expect(ids({ atividade: "Regata de exemplo" })).toEqual(["X04", "X05"]);
    expect(ids({ atividade: "Por classificar" })).toEqual(["X08", "X06"]);
    expect(ids({ estado: "Documento em falta" })).toEqual(["X06"]);
  });

  it("procura sem olhar a acentos nem a maiúsculas", () => {
    expect(ids({ busca: "REPARACAO" })).toEqual(["X06"]);
    expect(ids({ busca: "ft 2020" })).toEqual(["X04", "X05", "X08"]);
  });
});

describe("contas em conferência", () => {
  it("conta as despesas em cada estado do documento", () => {
    const d = documentacao(contas);
    expect(d).toMatchObject({
      total: 5,
      documentado: 3,
      emParte: 1,
      emFalta: 1,
    });
    // Em valor: o que tem documento nunca passa do que foi pago.
    expect(d.valorDocumentado).toBeGreaterThan(0);
    expect(d.valorDocumentado).toBeLessThan(d.valor);
  });

  it("num ano provisório não põe o nome de uma pessoa singular em título", () => {
    expect([...nomesReservados(contas)]).toEqual(["Carpinteiro de exemplo"]);
    const textos = JSON.stringify(detalheDosResultados(contas));
    expect(textos).not.toContain("Carpinteiro de exemplo");
    expect(textos).toContain(NOME_RESERVADO);
    // Empresas e rótulos como "Sócio" ficam como estão.
    expect(textos).toContain("Fornecedor de exemplo");
  });

  it("num ano aprovado mostra os nomes", () => {
    const aprovado = { ...contas, estado: "Aprovado" as const };
    expect(nomesReservados(aprovado).size).toBe(0);
    expect(JSON.stringify(detalheDosResultados(aprovado))).toContain(
      "Carpinteiro de exemplo",
    );
  });

  it("tira os nomes de pessoas singulares de todos os campos, em qualquer ano", () => {
    const comNome = {
      ...contas,
      estado: "Aprovado" as const,
      compromissos: [
        ...contas.compromissos,
        {
          ...contas.compromissos[0],
          id: "Z1",
          quem: "Carpinteiro de exemplo",
          rotulo: "Carpinteiro de exemplo, fatura FT/9",
          descricao: "Proposta de Carpinteiro de exemplo, de 01-10-2020",
        },
      ],
      movimentos: [
        ...contas.movimentos,
        {
          ...contas.movimentos[0],
          id: "Z2",
          sentido: "Receita" as const,
          quem: "Doadora de exemplo",
          natureza: "Pessoa singular",
        },
      ],
    };
    const [limpo] = semNomesDePessoas([comNome]);
    const tudo = JSON.stringify(limpo);
    expect(tudo).not.toContain("Carpinteiro de exemplo");
    expect(tudo).not.toContain("Doadora de exemplo");
    expect(tudo).toContain(`Proposta de ${NOME_RESERVADO}, de 01-10-2020`);
    expect(limpo.movimentos.find((m) => m.id === "Z2")?.quem).toBe(PARTICULAR);
    expect(limpo.obras.every((o) => o.quem !== "Carpinteiro de exemplo")).toBe(
      true,
    );
    // Empresas e rótulos como "Sócio" ficam como estão.
    expect(tudo).toContain("Fornecedor de exemplo");
    // Os totais não mudam.
    expect(limpo.movimentos.map((m) => m.centimos)).toEqual(
      comNome.movimentos.map((m) => m.centimos),
    );
  });

  it("só deixa as ligações a documentos da pasta pública, nunca talões, e de particulares só cópias tapadas", () => {
    const url = (id: string) => `https://drive.google.com/file/d/${id}/view`;
    const base = contas.movimentos[0];
    const comLigacoes = {
      ...contas,
      movimentos: [
        {
          ...base,
          id: "L1",
          natureza: "Pessoa coletiva",
          pdfs: [url("publico"), url("privado")],
          pdfsDoTalao: [url("talao")],
        },
        {
          ...base,
          id: "L2",
          natureza: "Pessoa singular",
          pdfs: [url("publico"), url("tapado")],
          pdfsDoTalao: [],
        },
      ],
    };
    const [limpo] = soDocumentosPublicos(
      [comLigacoes],
      new Map([
        ["publico", "fatura.pdf"],
        ["tapado", "fatura_dados-tapados.pdf"],
      ]),
    );
    expect(limpo.movimentos.map((m) => [m.pdfs, m.pdfsDoTalao])).toEqual([
      [[url("publico"), ""], []],
      [["", url("tapado")], []],
    ]);
  });
});

describe("obras no ativo", () => {
  /** As mesmas contas, com a primeira obra do ano no ativo por 10 anos. */
  const comAtivo = (vida: string, desde: string) => {
    const [, primeira, ...resto] = textos.obras.trim().split(/\r?\n/);
    return interpretarPormenor(2020, "Provisório", {
      ...textos,
      obras: [
        `${textos.obras.split(/\r?\n/)[0]};vida_util;uso_desde;donativo`,
        `${primeira};${vida};${desde};0.00`,
        ...resto.map((l) => `${l};;;`),
      ].join("\n"),
    });
  };

  it("sem vida útil, nada muda", () => {
    expect(apurar(contas).ativoFixo.custo).toBe(0);
    expect(apurar(contas).ativoFixo.noResultado).toBe(0);
  });

  it("tira a obra dos gastos, deprecia por meses e o balanço continua a fechar", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const novas = comAtivo("10", "2020-10")!;
    const antes = apurar(contas);
    const depois = apurar(novas);
    const obra = novas.obras[0];
    expect(depois.ativoFixo.custo).toBe(obra.centimos);
    // Outubro a dezembro: 3 meses em 120.
    expect(depois.ativoFixo.depreciacao).toBe(
      Math.round((obra.centimos * 3) / 120),
    );
    expect(depois.resultado - antes.resultado).toBe(
      depois.ativoFixo.noResultado,
    );
    expect(depois.excedente).toBe(antes.excedente);
    expect(depois.acerto).toBe(antes.acerto);
    expect(depois.ativo - depois.passivo).toBe(depois.fundos);
    expect(depois.fundos - antes.fundos).toBe(depois.ativoFixo.liquido);

    const d = detalheDosResultados(novas);
    for (const lado of [d.rendimentos, d.gastos])
      expect(lado.linhas.reduce((t, l) => t + l.centimos, 0)).toBe(
        lado.centimos,
      );
    expect(JSON.stringify(d)).not.toContain("por diferença");

    // O mapa de caixa muda de linha, não de total.
    expect(mapaDeCaixa(novas).pago).toBe(mapaDeCaixa(contas).pago);
  });

  it("recusa uma vida útil sem o mês em que a obra ficou pronta", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(comAtivo("10", "")).toBeNull();
    expect(comAtivo("dez", "2020-10")).toBeNull();
  });
});

describe("semNotasInternas", () => {
  it("tira as notas de trabalho, a referência das propostas e quem doa", () => {
    const obra = {
      bote: "Bote de exemplo",
      obra: "Pintura",
      tipo: "Conservação",
      quem: "Proposta de Fulano de Exemplo, de 26-10-2020",
      centimos: 100,
      pago: 0,
      porPagar: 0,
      apoio: "",
      apoioCentimos: 0,
      apoioEstimado: 0,
      movimentos: [],
      zona: "",
      nota: "NOTA INTERNA",
    };
    const [limpo] = semNotasInternas([
      {
        obras: [obra],
        plano: [{ ...obra, tipo: "Doação em espécie", quem: "Beltrana" }],
        casa: [
          {
            trabalho: "Janelas",
            zona: "",
            centimos: 1,
            estado: "NOTA INTERNA",
            nota: "NOTA INTERNA",
            apoio: "",
          },
        ],
        dinheiro: [{ id: "P1", onde: "Caixa", nota: "NOTA INTERNA" }],
        agenda: [
          { quando: "Abril", atividade: "Treinos", onde: "botes", estado: "" },
          { quando: "Maio", atividade: "Obra", onde: "casa", estado: "" },
        ],
      } as unknown as ContasEmPormenor,
    ]);
    expect(limpo.obras[0].quem).toBe("Fulano de Exemplo");
    expect(limpo.plano[0].quem).toBe("Particular");
    // A obra da Casa ainda não tem datas certas.
    expect(limpo.agenda.map((p) => p.onde)).toEqual(["botes"]);
    // Não basta não mostrar: o que chega à página lê-se no código-fonte.
    expect(JSON.stringify(limpo)).not.toMatch(/NOTA INTERNA|Beltrana|26-10/);
  });
});
