import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  apurar,
  detalheDosResultados,
  temNomeDePessoa,
  type ContasEmPormenor,
} from "@/lib/apuramento";
import {
  agendaDe,
  contaDaCasa,
  contasDaFrota,
  estadoDaObra,
  materialComum,
  previstoNaFrota,
} from "@/lib/botes-e-casa";
import {
  interpretarPormenor,
  pecaAMais,
  type TextosDoAno,
} from "@/lib/contas-em-pormenor";
import { desenharBote, misturar, TOM, VISTAS } from "@/lib/modelo-do-bote";

// Contas inventadas (ver tests/dados/contas/LEIA-ME.md, com as somas à mão).
const ler = (nome: string) =>
  readFileSync(new URL(`./dados/contas/${nome}`, import.meta.url), "utf8");
const cinco: TextosDoAno = {
  livro: ler("livro-2020.csv"),
  compromissos: ler("por-pagar-receber-2020.csv"),
  apoios: ler("apoios-2020.csv"),
  dinheiro: ler("posicao-caixa-2020.csv"),
  obras: ler("obras-botes-2020.csv"),
};
const textos: TextosDoAno = {
  ...cinco,
  frota: ler("botes.csv"),
  casa: ler("casa-dos-botes-2021.csv"),
  agenda: ler("atividades-2021.csv"),
};
const contas = interpretarPormenor(2020, "Provisório", textos)!;

afterEach(() => vi.restoreAllMocks());

describe("os ficheiros a mais: frota, Casa dos Botes e calendário", () => {
  it("os do ano seguinte aparecem nas contas do ano anterior", () => {
    expect(pecaAMais("casa-dos-botes-2027.csv")).toEqual({
      peca: "casa",
      ano: 2026,
    });
    expect(pecaAMais("Atividades-2027.CSV")).toEqual({
      peca: "agenda",
      ano: 2026,
    });
    expect(pecaAMais("notas-2026.csv")).toEqual({ peca: "notas", ano: 2026 });
    expect(pecaAMais("livro-2026.csv")).toBeNull();
    expect(pecaAMais("botes.csv")).toBeNull();
  });

  it("lê os botes e o cafre, com a matrícula e o emblema do pano", () => {
    expect(contas.frota).toEqual([
      {
        nome: "Bote de exemplo A",
        registo: "XX-01-B",
        classificado: true,
        vela: "cruz",
        tipo: "bote",
      },
      {
        nome: "Bote de exemplo B",
        registo: "XX-02-B",
        classificado: false,
        vela: "ancora",
        tipo: "bote",
      },
      {
        nome: "Embarcação de exemplo C",
        registo: "",
        classificado: false,
        vela: "municipio",
        tipo: "cafre",
      },
    ]);
  });

  it("separa as obras do ano do plano do ano seguinte", () => {
    expect(contas.obras.map((o) => o.obra)).toEqual([
      "Reparação do casco",
      "Arranjo de um sinistro",
    ]);
    expect(contas.plano.map((o) => [o.bote, o.obra, o.centimos])).toEqual([
      ["Bote de exemplo B", "Pintura geral", 30000],
      ["Bote de exemplo B", "Mastro novo", 20000],
      ["Embarcação de exemplo C", "Kit de construção", 0],
      ["Embarcação de exemplo C", "Montagem", 9000],
      ["Embarcação de exemplo C", "Vela", 0],
    ]);
    expect(contas.plano[1]).toMatchObject({
      apoio: "Apoio 2021",
      apoioCentimos: 15000,
      apoioEstimado: 12000,
      zona: "mastro",
    });
    expect(contas.obras[0].movimentos).toEqual(["X06"]);
  });

  it("lê a obra da Casa e o calendário", () => {
    expect(contas.casa.map((t) => [t.trabalho, t.zona, t.centimos])).toEqual([
      ["Pintura da fachada", "paredes", 0],
      ["Janelas", "janelas", 40000],
      ["Telhado", "teto", 0],
    ]);
    expect(agendaDe(contas, "botes").map((p) => p.atividade)).toEqual([
      "Regresso aos treinos",
      "Regata de exemplo",
    ]);
    expect(agendaDe(contas, "cafre")).toHaveLength(1);
    expect(agendaDe(contas, "casa")[0].quando).toBe("Janeiro a março");
  });

  it("sem eles o ano aparece na mesma, sem frota nem Casa", () => {
    const sem = interpretarPormenor(2020, "Provisório", cinco)!;
    expect(sem.frota).toEqual([]);
    expect(sem.casa).toEqual([]);
    expect(sem.agenda).toEqual([]);
    expect(contasDaFrota(sem)).toEqual([]);
    expect(contaDaCasa(sem)).toBeNull();
  });

  it("não mudam as contas do ano", () => {
    expect(apurar(contas)).toEqual(
      apurar(interpretarPormenor(2020, "Provisório", cinco)!),
    );
  });

  it("um ficheiro a mais que não se perceba recusa o ano inteiro", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const recusado = (mudanca: Partial<TextosDoAno>) =>
      interpretarPormenor(2020, "Provisório", { ...textos, ...mudanca });
    expect(
      recusado({ casa: textos.casa!.replace("400.00", "quatrocentos") }),
    ).toBeNull();
    expect(
      recusado({ frota: textos.frota!.replace("registo", "nif") }),
    ).toBeNull();
    expect(
      recusado({
        agenda: `${textos.agenda}Maio;PT50 0000 0000 0000 0000 0000 0;botes;\n`,
      }),
    ).toBeNull();
    expect(
      recusado({ obras: textos.obras.replace(";90.00;", ";-90.00;") }),
    ).toBeNull();
  });
});

describe("a conta de cada embarcação", () => {
  const [a, b, cafre] = contasDaFrota(contas);

  it("no ano: o investimento assumido e as fontes de financiamento", () => {
    expect(a.investimento).toBe(46000);
    expect(a.fontes).toEqual([
      { nome: "Apoio Apoio 2020", tipo: "apoio", centimos: 25000 },
      { nome: "Indemnização de seguro", tipo: "seguro", centimos: 6000 },
      {
        nome: "Donativos de sócios e simpatizantes, prometidos",
        tipo: "donativos",
        centimos: 5000,
      },
      { nome: "Meios próprios do clube", tipo: "proprios", centimos: 10000 },
    ]);
    expect(a.proprios).toBe(10000);
    // As fontes somam sempre ao investimento.
    expect(a.fontes.reduce((t, f) => t + f.centimos, 0)).toBe(a.investimento);
  });

  it("um donativo já recebido para um bote deixa de ser prometido", () => {
    const [bote] = contasDaFrota({
      ...contas,
      compromissos: contas.compromissos.filter(
        (x) => x.para !== "donativos-botes",
      ),
      movimentos: [
        ...contas.movimentos,
        {
          ...contas.movimentos[1],
          id: "X11",
          sentido: "Receita",
          rubrica: "Donativos para os botes",
          finalidade: a.embarcacao.nome,
          centimos: 5000,
        },
      ],
    });
    expect(bote.fontes).toContainEqual({
      nome: "Donativos de sócios e simpatizantes",
      tipo: "donativos",
      centimos: 5000,
    });
    expect(bote.proprios).toBe(10000);
  });

  it("cada obra do ano diz o estado da fatura, nunca o que está pago", () => {
    expect(a.obras.map((o) => [o.obra, o.estado])).toEqual([
      ["Reparação do casco", "Documento em falta"],
      ["Arranjo de um sinistro", "Fatura no arquivo"],
    ]);
    const obra = contas.obras[0];
    expect(
      estadoDaObra(
        { ...obra, pago: 0, porPagar: obra.centimos, movimentos: [] },
        contas.movimentos,
      ),
    ).toBe("Fatura de dezembro");
    expect(estadoDaObra({ ...obra, centimos: 0 }, contas.movimentos)).toBe(
      "Sem valor atribuído",
    );
  });

  it("um bote sem obras no ano fica a zeros, sem fontes", () => {
    expect(b.investimento).toBe(0);
    expect(b.fontes).toEqual([]);
    expect(b.obras).toEqual([]);
  });

  it("no ano seguinte: o apoio já recebido conta inteiro, o outro por estimativa", () => {
    expect(b.previsto).toBe(50000);
    expect(b.apoiosPrevistos).toBe(32000);
    expect(b.propriosPrevistos).toBe(18000);
    expect(b.fontesPrevistas).toEqual([
      { nome: "Apoio Apoio 2019, já recebido", tipo: "apoio", centimos: 20000 },
      {
        nome: "Apoio Apoio 2021, por estimativa",
        tipo: "estimativa",
        centimos: 12000,
      },
      {
        nome: "Meios próprios do clube, por estimativa",
        tipo: "proprios",
        centimos: 18000,
      },
    ]);
    expect(b.porDecidir).toEqual({
      nomes: ["Apoio 2021"],
      estimado: 12000,
      maximo: 15000,
    });
    expect(b.plano.map((o) => o.apoioRecebido)).toEqual([true, false]);
  });

  it("o cafre: o que entra em espécie não tem valor nem entra na soma", () => {
    expect(cafre.embarcacao.tipo).toBe("cafre");
    expect(cafre.investimento).toBe(0);
    expect(cafre.previsto).toBe(9000);
    expect(cafre.emEspecie).toBe(2);
    expect(cafre.apoiosPrevistos).toBe(0);
    expect(cafre.fontesPrevistas).toEqual([
      {
        nome: "Meios próprios do clube, por estimativa",
        tipo: "proprios",
        centimos: 9000,
      },
    ]);
  });

  it("soma o previsto na frota e o material comum, que não é de nenhum bote", () => {
    expect(previstoNaFrota(contas)).toBe(59000);
    expect(materialComum(contas)).toBe(0);
    const comMaterial: ContasEmPormenor = {
      ...contas,
      obras: [
        ...contas.obras,
        { ...contas.obras[0], bote: "Frota", obra: "Tintas", centimos: 1234 },
      ],
    };
    expect(materialComum(comMaterial)).toBe(1234);
    expect(
      contasDaFrota(comMaterial).reduce((t, f) => t + f.investimento, 0),
    ).toBe(46000);
  });
});

describe("a conta da Casa dos Botes", () => {
  it("o apoio cobre o que tem por aplicar; o resto é do clube", () => {
    const casa = contaDaCasa(contas)!;
    expect(casa.conhecido).toBe(40000);
    expect(casa.estimado).toBe(false);
    expect(casa.semValor).toBe(2);
    expect(casa.apoio?.apoio).toBe("Contrato 2020");
    expect(casa.doApoio).toBe(30000);
    expect(casa.doClube).toBe(10000);
  });

  it("sem apoio que fale da Casa, fica tudo por conta do clube", () => {
    const casa = contaDaCasa({
      ...contas,
      apoios: contas.apoios.map((x) => ({ ...x, nota: "Falta uma obra" })),
    })!;
    expect(casa.apoio).toBeNull();
    expect(casa.doApoio).toBe(0);
    expect(casa.doClube).toBe(40000);
  });

  it("uma linha de estimativa mede a obra e não é uma frente", () => {
    const casa = contaDaCasa({
      ...contas,
      casa: [
        ...contas.casa,
        {
          trabalho: "Estimativa da obra",
          zona: "",
          centimos: 50000,
          estado: "",
          nota: "",
          apoio: "",
        },
      ],
    })!;
    expect(casa.estimado).toBe(true);
    expect(casa.conhecido).toBe(50000);
    expect(casa.trabalhos).toHaveLength(3);
    expect(casa.doApoio).toBe(30000);
    expect(casa.doClube).toBe(20000);
  });

  it("se o ficheiro nomear o apoio, vale esse", () => {
    const casa = contaDaCasa({
      ...contas,
      casa: contas.casa.map((t) => ({ ...t, apoio: "Apoio 2019" })),
    })!;
    expect(casa.apoio?.apoio).toBe("Apoio 2019");
    expect(casa.doApoio).toBe(20000);
  });
});

describe("detalheDosResultados", () => {
  const d = detalheDosResultados(contas);
  const a = apurar(contas);
  const linhas = [...d.rendimentos.linhas, ...d.gastos.linhas];
  const linha = (chave: string) => linhas.find((l) => l.chave === chave)!;

  it("os dois lados somam ao resultado", () => {
    expect(d.rendimentos.centimos).toBe(a.rendimentos);
    expect(d.gastos.centimos).toBe(-a.gastos);
    expect(d.rendimentos.centimos + d.gastos.centimos).toBe(a.resultado);
  });

  it("as linhas de cada lado somam ao lado, com os gastos negativos", () => {
    const soma = (ls: typeof linhas) => ls.reduce((t, l) => t + l.centimos, 0);
    expect(soma(d.rendimentos.linhas)).toBe(d.rendimentos.centimos);
    expect(soma(d.gastos.linhas)).toBe(d.gastos.centimos);
    expect(linhas.map((l) => [l.chave, l.centimos])).toEqual([
      ["vendas", 75050],
      ["subsidios", 167000],
      ["outros-rendimentos", 6000],
      ["juros", 2000],
      ["mercadorias", -30000],
      ["fse-botes", -46000],
      ["fse-restantes", -15025],
      ["outros-gastos", -20000],
    ]);
  });

  it("as parcelas de cada linha somam à linha, sem parcela de diferença", () => {
    for (const l of linhas) {
      expect(l.parcelas.reduce((t, p) => t + p.centimos, 0)).toBe(l.centimos);
      expect(l.parcelas.map((p) => p.nome)).not.toContain(
        "Outros, por diferença",
      );
    }
  });

  it("os movimentos de cada parcela somam à parcela", () => {
    for (const p of linhas.flatMap((l) => l.parcelas))
      if (p.pormenor.length > 0)
        expect(p.pormenor.reduce((t, x) => t + x.centimos, 0)).toBe(p.centimos);
  });

  it("abre os subsídios em recebidos, por receber e de outros períodos", () => {
    expect(
      linha("subsidios").parcelas.map((p) => [p.nome, p.centimos]),
    ).toEqual([
      ["Apoios do Município", 100000],
      ["Por receber: apoio de 2020, contratado", 80000],
      ["Por receber: donativos para um bote, por receber", 5000],
      ["Subsídio recebido em anos anteriores, reconhecido em 2020", 12000],
      [
        "Subsídio recebido em 2020, diferido para gastos de anos seguintes",
        -30000,
      ],
    ]);
  });

  it("a conservação dos botes vai por bote, obra a obra", () => {
    expect(linha("fse-botes").parcelas).toEqual([
      {
        nome: "Bote de exemplo A",
        centimos: -46000,
        unidade: "obra",
        contagem: 2,
        reservada: false,
        pormenor: [
          {
            data: "",
            descricao: "Reparação do casco",
            quem: "Fornecedor em nome individual",
            centimos: -40000,
          },
          {
            data: "",
            descricao: "Arranjo de um sinistro",
            quem: "Fornecedor em nome individual",
            centimos: -6000,
          },
        ],
      },
    ]);
  });

  it("os pagamentos das obras não se repetem nos restantes fornecimentos", () => {
    expect(linha("fse-restantes").parcelas.map((p) => p.nome)).toEqual([
      "Por pagar: Fornecedor de exemplo D",
    ]);
  });

  it("se as parcelas não chegarem à linha, a diferença aparece", () => {
    // Uma obra que o ficheiro das obras não traz, mas o livro pagou.
    const semObra = detalheDosResultados({
      ...contas,
      obras: contas.obras.slice(0, 1),
    });
    const restantes = semObra.gastos.linhas.find(
      (l) => l.chave === "fse-restantes",
    )!;
    expect(restantes.parcelas.at(-1)).toMatchObject({
      nome: "Outros, por diferença",
      centimos: -6000,
    });
    expect(restantes.parcelas.reduce((t, p) => t + p.centimos, 0)).toBe(
      restantes.centimos,
    );
  });

  it("um recebimento com nome de pessoa só mostra o total da parcela", () => {
    expect(contas.movimentos.filter(temNomeDePessoa)).toEqual([]);
    const comNome = detalheDosResultados({
      ...contas,
      movimentos: contas.movimentos.map((m) =>
        m.id === "X02" ? { ...m, quem: "Pessoa de exemplo" } : m,
      ),
    });
    const quotas = comNome.rendimentos.linhas[0].parcelas.find(
      (p) => p.nome === "Quotas",
    )!;
    expect(quotas).toMatchObject({
      centimos: 50000,
      contagem: 1,
      reservada: true,
      pormenor: [],
    });
    // Com o rótulo do livro público, mostra-se o movimento.
    expect(
      linha("vendas").parcelas.find((p) => p.nome === "Quotas")!.pormenor,
    ).toEqual([
      { data: "", descricao: "Quotas do ano", quem: "Sócio", centimos: 50000 },
    ]);
  });
});

describe("o modelo desenhado", () => {
  const bote = {
    nome: "São Exemplo",
    registo: "XX-01-B",
    tipo: "bote" as const,
  };
  const cafre = { nome: "Exemplo", registo: "", tipo: "cafre" as const };
  const deLado = VISTAS[0][1];
  const deCima = VISTAS[2][1];

  it("mistura duas cores em partes", () => {
    expect(misturar("#000000", 0.5, "#ffffff")).toBe("#808080");
    expect(misturar("#ff0000", 1, "#0000ff")).toBe("#ff0000");
  });

  it("o casco tem as faces dos dois bordos, os bancos e as tilhas", () => {
    expect(desenharBote(bote, -0.2, deLado).faces).toHaveLength(567);
    expect(desenharBote(cafre, -0.2, deLado).faces).toHaveLength(566);
  });

  it("o cafre pinta-se com as cores dos botes: as mesmas faixas", () => {
    const cores = (e: typeof bote | typeof cafre) =>
      new Set(desenharBote(e, 0, deCima).faces.map((f) => f.tinta)).size;
    expect(desenharBote(cafre, -0.2, deLado).cafre).toBe(true);
    expect(cores(cafre)).toBeGreaterThan(4);
    expect(cores(bote)).toBeGreaterThan(4);
  });

  it("escreve a matrícula e o nome no casco, e só de lado", () => {
    const d = desenharBote(bote, -0.2, deLado);
    expect(d.deLado).toBe(true);
    expect(d.letras.map((l) => l.letra).join("")).toBe("S.EXEMPLOXX01B");
    expect(desenharBote(bote, -0.2, deCima).deLado).toBe(false);
    // Sem matrícula, só o nome.
    expect(
      desenharBote(cafre, -0.2, deLado)
        .letras.map((l) => l.letra)
        .join(""),
    ).toBe("EXEMPLO");
  });

  it("realça a zona da obra, e só essa", () => {
    const realcadas = (zona: string) => {
      const semZona = desenharBote(bote, -0.2, deLado).faces;
      return desenharBote(bote, -0.2, deLado, zona).faces.filter(
        (f, i) => f.tinta !== semZona[i].tinta,
      ).length;
    };
    expect(realcadas("")).toBe(0);
    expect(realcadas("quilha")).toBeGreaterThan(0);
    expect(realcadas("quilha")).toBeLessThan(realcadas("casco"));
    expect(realcadas("popa")).toBeLessThan(realcadas("casco"));

    const mastro = desenharBote(bote, -0.2, deLado, "mastro");
    expect(mastro.mastroRealcado).toBe(true);
    expect(mastro.plano.opacidade).toBe(0.22);
    const vela = desenharBote(cafre, -0.2, deLado, "vela");
    expect(vela.velaRealcada).toBe(true);
    expect(vela.plano.opacidade).toBe(1);
  });

  it("o realce usa a cor de realce, misturada com a sombra", () => {
    const tintas = desenharBote(bote, -0.2, deLado, "casco").faces.map(
      (f) => f.tinta,
    );
    const possiveis = new Set(
      Array.from({ length: 101 }, (_, i) =>
        misturar(TOM.realce, i / 100, TOM.sombra),
      ),
    );
    expect(tintas.some((t) => possiveis.has(t))).toBe(true);
  });

  it("o modelo grande do cafre aproxima-se, por ser mais curto", () => {
    const largura = (grande: boolean) =>
      Number(desenharBote(cafre, 0, deLado, "", grande).viewBox.split(" ")[2]);
    expect(largura(true)).toBeLessThan(largura(false));
    expect(largura(false)).toBe(2.5);
  });
});
