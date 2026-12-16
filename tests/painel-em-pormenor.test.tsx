import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PainelEmPormenor } from "@/components/contas-em-pormenor";
import { interpretarPormenor } from "@/lib/contas-em-pormenor";

// O painel desenhado com as contas inventadas de tests/dados/contas: os
// números que o visitante lê têm de ser os das contas feitas à mão.
const ler = (nome: string) =>
  readFileSync(new URL(`./dados/contas/${nome}`, import.meta.url), "utf8");
const contas = (estado: "Provisório" | "Aprovado") =>
  interpretarPormenor(2020, estado, {
    livro: ler("livro-2020.csv"),
    compromissos: ler("por-pagar-receber-2020.csv"),
    apoios: ler("apoios-2020.csv"),
    dinheiro: ler("posicao-caixa-2020.csv"),
    obras: ler("obras-botes-2020.csv"),
  })!;

/** O texto da página, sem etiquetas e com espaços simples. */
const texto = (estado: "Provisório" | "Aprovado" = "Provisório") =>
  renderToStaticMarkup(<PainelEmPormenor anos={[contas(estado)]} />)
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/[\s  ]+/g, " ");

/** Os textos têm de aparecer todos, e pela ordem dada. */
const pelaOrdem = (pagina: string, textos: string[]) => {
  const onde = textos.map((t) => pagina.lastIndexOf(t));
  expect(textos.filter((_, i) => onde[i] < 0)).toEqual([]);
  expect([...onde].sort((a, b) => a - b)).toEqual(onde);
};

describe("PainelEmPormenor", () => {
  const html = renderToStaticMarkup(
    <PainelEmPormenor anos={[contas("Provisório")]} />,
  );
  const pagina = texto();

  it("abre pela conservação dos botes e pelo resultado corrente, antes do resultado líquido", () => {
    const topo = [
      "Conservação e reparação dos botes, 2020 460,00 € Financiamento: subsídios 250,00 €, indemnização de seguro 60,00 €, donativos 50,00 € e autofinanciamento do clube 100,00 €",
      "Resultado da atividade corrente 1490,25 € Antes da conservação dos botes: rendimentos de 2140,50 € e gastos de 650,25 €",
      "Resultado líquido do período, provisório 1390,25 € Rendimentos de 2500,50 € e gastos de 1110,25 €. Inclui 50,00 € de donativos ainda por receber",
      "Caixa e depósitos bancários, a 15 de dezembro de 2020 3760,50 € Contas no banco e numerário. Inclui 500,00 € de subsídios recebidos e ainda por reconhecer, afetos a obras por fazer",
    ].map((numero) => pagina.indexOf(numero));
    expect(topo.every((i) => i >= 0)).toBe(true);
    expect([...topo].sort((a, b) => a - b)).toEqual(topo);
    expect(pagina).toMatch(
      /o clube investiu 460,00 € na conservação e reparação dos botes baleeiros, 78 ?% com financiamento externo: subsídios, indemnização de seguro e donativos\. A atividade corrente deu um resultado de 1490,25 € e o resultado líquido do período, provisório, é de 1390,25 €\./,
    );
  });

  it("faz a demonstração dos resultados por naturezas, antes da leitura em dois andares", () => {
    pelaOrdem(pagina, [
      "Demonstração dos resultados por naturezas, 2020 (provisória)",
      "Vendas e serviços prestados 750,50 €",
      "Subsídios, doações e legados à exploração 1670,00 €",
      "Custo das mercadorias vendidas e das matérias consumidas: comida e bebida para vender −300,00 €",
      "Fornecimentos e serviços externos: conservação e reparação dos botes −460,00 €",
      "Fornecimentos e serviços externos: restantes −150,25 €",
      "Outros rendimentos: indemnizações de seguro 60,00 €",
      "Outros gastos: filiações, taxas e licenças −200,00 €",
      "Resultado antes de depreciações, gastos de financiamento e impostos 1370,25 €",
      "Juros e rendimentos similares obtidos 20,00 €",
      "Resultado líquido do período, provisório 1390,25 €",
      "incluem 50,00 € de donativos prometidos e ainda por receber; sem eles, o resultado seria de 1340,25 €.",
      "Leitura do resultado: atividade corrente e conservação dos botes",
    ]);
  });

  it("lê o mesmo resultado em dois andares: a atividade corrente e os botes", () => {
    pelaOrdem(pagina, [
      "Rendimentos da atividade corrente 2140,50 €",
      "Menos: gastos da atividade corrente 650,25 €",
      "Resultado da atividade corrente 1490,25 €",
      "Conservação e reparação dos botes, gasto do período 460,00 €",
      "Menos: subsídio Apoio 2020 250,00 €",
      "Menos: indemnização de seguro 60,00 €",
      "Menos: donativos consignados aos botes 50,00 €",
      "Autofinanciamento do clube na conservação dos botes 100,00 €",
      "Resultado líquido do período: resultado corrente menos autofinanciamento 1390,25 €",
      // A ponte da caixa para o resultado continua lá, recolhida por baixo.
      "Reconciliação entre a caixa e o resultado",
      "Recebido em 2020 1810,50 €",
      "Rendimentos de 2020 2500,50 €",
      "Gastos de 2020 1110,25 €",
      "Resultado líquido do período: rendimentos menos gastos 1390,25 €",
    ]);
  });

  it("sem obras nos botes, não fala delas no texto de abertura", () => {
    const semObras = renderToStaticMarkup(
      <PainelEmPormenor anos={[{ ...contas("Provisório"), obras: [] }]} />,
    );
    expect(semObras).not.toContain("o clube investiu");
    expect(semObras).toContain("Sem obras faturadas neste período");
    expect(semObras).not.toContain("Financiamento externo da conservação");
  });

  it("faz o balanço pelas linhas do modelo: ativo, fundos patrimoniais e passivo", () => {
    pelaOrdem(pagina, [
      "Balanço em 15 de dezembro de 2020 (provisório)",
      "Bens do património histórico e cultural e ativos fixos tangíveis por inventariar",
      "Créditos a receber: apoio de 2020, contratado 800,00 €",
      "Associados e doadores: donativos para um bote, por receber 50,00 €",
      "Caixa e depósitos bancários: conta à ordem 1700,50 €",
      "Caixa e depósitos bancários: depósito a prazo 2030,00 €",
      "Caixa e depósitos bancários: caixa em numerário 30,00 €",
      "Total do ativo 4610,50 €",
      "Fundos e resultados transitados, a 1 de janeiro 2580,00 €",
      "Ajustamento de saldos iniciais, por confirmar −10,00 €",
      "Resultado líquido do período 1390,25 €",
      "Total dos fundos patrimoniais 3960,25 €",
      // Sem rótulo próprio, a linha diz a quem se deve.
      "Fornecedores: Fornecedor de exemplo D 150,25 €",
      "Diferimentos: subsídio recebido por reconhecer, Apoio 2019 200,00 €",
      "Diferimentos: subsídio recebido por reconhecer, Contrato 2020 300,00 €",
      "Total do passivo 650,25 €",
      "Total dos fundos patrimoniais e do passivo 4610,50 €",
    ]);
    // O subsídio ainda por receber é um crédito, não um diferimento.
    expect(pagina).not.toContain("por reconhecer, Apoio 2020");
  });

  it("mostra os quatro indicadores", () => {
    expect(pagina).toMatch(
      /Financiamento externo da conservação dos botes 78 ?% Subsídios, seguro e donativos a dividir pelo gasto com os botes/,
    );
    expect(pagina).toMatch(/Autonomia financeira 86 ?% /);
    expect(pagina).toContain("Liquidez imediata 25,03 ");
    expect(pagina).toMatch(/Peso dos subsídios e doações 67 ?% /);
  });

  it("faz o mapa de recebimentos e pagamentos", () => {
    pelaOrdem(pagina, [
      "Mapa de recebimentos e pagamentos",
      "Saldo do ano anterior: caixa e depósitos a 1 de janeiro 3000,00 €",
      "Mais: recebimentos do período 1810,50 €",
      "Menos: pagamentos do período 1060,00 €",
      "Mais: juros e ajustamentos, que não passam pelo livro 10,00 €",
      "Saldo para o período seguinte: caixa e depósitos, a 15 de dezembro de 2020 3760,50 €",
    ]);
  });

  it("diz a conta do balanço de cada valor por receber e por pagar", () => {
    expect(pagina).toContain(
      "Compromisso assumido Fornecedores Fornecedor de exemplo D Fatura de dezembro 150,25 €",
    );
  });

  it("tem os sete blocos, pela ordem das contas", () => {
    pelaOrdem(pagina, [
      "Demonstrações financeiras de 2020",
      "Direitos e compromissos: créditos a receber e dívidas a pagar",
      "Recebimentos e pagamentos: o regime de caixa",
      "De onde veio o dinheiro e para que serviu",
      "Atividade a atividade",
      "Apoios públicos, um a um",
      "Livro de despesas",
    ]);
  });

  it("não usa os termos que o modelo oficial não tem", () => {
    for (const antigo of [
      "Investido nos botes",
      "Investimento na conservação",
      "Excedente das atividades",
      "Meios próprios",
      "Resultado do ano",
      "Dinheiro do clube",
      "reservado para obras",
      "Fundos do clube",
    ])
      expect(pagina).not.toContain(antigo);
  });

  it("lista no livro os cinco pagamentos e nenhuma receita", () => {
    expect(pagina).toContain("5 pagamentos nesta seleção, que somam 1060,00 €");
    expect(pagina).toContain("Reparação do casco; tábuas novas");
    expect(pagina).not.toContain("Quotas do ano");
  });

  describe("no livro, cada documento abre o seu PDF", () => {
    const ligacao = (ficheiro: string, nome: string) =>
      `<a href="https://drive.google.com/file/d/exemplo-${ficheiro}/view" target="_blank" rel="noopener noreferrer"[^>]*>${nome}<`;

    it("uma ligação por referência, pela ordem, num separador novo", () => {
      expect(html).toMatch(new RegExp(ligacao("ft-2020-1", "FT 2020/1")));
      expect(html).toMatch(new RegExp(ligacao("rc-2020-1", "RC 2020/1")));
      expect(html).toMatch(new RegExp(ligacao("ft-2020-3", "FT 2020/3")));
    });

    it("o talão de pagamento tem a sua ligação", () => {
      expect(html).toMatch(
        new RegExp(ligacao("talao-x08", "Talão de pagamento")),
      );
      // Um documento sem PDF fica em texto, com o talão ligado ao lado.
      expect(html).toMatch(
        new RegExp(
          `FT 2020/2</span><span> · ${ligacao("talao-x05", "Talão de pagamento")}`,
        ),
      );
    });

    it("diz quantos pagamentos têm PDF e que só abre a quem tem acesso", () => {
      expect(pagina).toContain(
        "cada fatura, recibo ou talão abre o seu PDF no arquivo do clube: 4 dos 5 pagamentos têm pelo menos um. As ligações só abrem a quem tem acesso ao arquivo.",
      );
    });

    it("só há ligações para o Drive, e só no livro", () => {
      const destinos = [...html.matchAll(/href="([^"#][^"]*)"/g)].map(
        (m) => m[1],
      );
      expect(destinos).toHaveLength(6);
      for (const d of destinos)
        expect(d.startsWith("https://drive.google.com/")).toBe(true);
    });

    it("se as ligações não batem com as referências, nenhuma referência abre um PDF", () => {
      const base = contas("Provisório");
      const desencontrado = renderToStaticMarkup(
        <PainelEmPormenor
          anos={[
            {
              ...base,
              movimentos: base.movimentos.map((m) =>
                m.id === "X04" ? { ...m, pdfs: m.pdfs.slice(1) } : m,
              ),
            },
          ]}
        />,
      );
      expect(desencontrado).not.toMatch(/<a [^>]*>FT 2020\/1</);
      expect(desencontrado).not.toMatch(/<a [^>]*>RC 2020\/1</);
      expect(desencontrado).toContain("FT 2020/1");
      expect(desencontrado).toMatch(new RegExp(ligacao("rc-2020-1", "PDF")));
    });

    it("sem PDF nenhum, não fala deles", () => {
      const base = contas("Provisório");
      const semPdf = renderToStaticMarkup(
        <PainelEmPormenor
          anos={[
            {
              ...base,
              movimentos: base.movimentos.map((m) => ({
                ...m,
                pdfs: [],
                pdfsDoTalao: [],
              })),
            },
          ]}
        />,
      );
      expect(semPdf).not.toContain("abre o seu PDF");
      expect(semPdf).not.toContain("drive.google.com");
    });
  });

  it("diz que as contas são provisórias até serem aprovadas", () => {
    expect(pagina).toContain("2020 · Provisório");
    expect(pagina).toContain("Balanço em 15 de dezembro de 2020 (provisório)");

    const aprovadas = texto("Aprovado");
    expect(aprovadas).toContain("2020 · Aprovado");
    expect(aprovadas).toContain("Resultado líquido do período 1390,25 €");
    expect(aprovadas).not.toMatch(/provisóri[oa]\b(?! até)/i);
  });
});
