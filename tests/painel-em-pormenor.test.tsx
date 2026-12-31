import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BotesECasa } from "@/components/botes-e-casa";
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

/** As mesmas contas, com a frota, a Casa dos Botes e o calendário. */
const comBotes = () =>
  interpretarPormenor(2020, "Provisório", {
    livro: ler("livro-2020.csv"),
    compromissos: ler("por-pagar-receber-2020.csv"),
    apoios: ler("apoios-2020.csv"),
    dinheiro: ler("posicao-caixa-2020.csv"),
    obras: ler("obras-botes-2020.csv"),
    frota: ler("botes.csv"),
    casa: ler("casa-dos-botes-2021.csv"),
    agenda: ler("atividades-2021.csv"),
  })!;

/** O texto de um pedaço de página, sem etiquetas e com espaços simples. */
const textoDe = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/[\s\u00a0\u202f]+/g, " ");

/** O texto da página, sem etiquetas e com espaços simples. */
const texto = (estado: "Provisório" | "Aprovado" = "Provisório") =>
  textoDe(renderToStaticMarkup(<PainelEmPormenor anos={[contas(estado)]} />));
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

  it("abre por quanto entrou, quanto saiu, quanto há e o resultado", () => {
    const topo = [
      "Recebido em 2020 1810,50 € A maior origem:",
      "Pago em 2020 1060,00 € 5 pagamentos",
      "Caixa e depósitos, a 15 de dezembro de 2020 3760,50 € A 1 de janeiro: 3000,00 €. Do saldo, 500,00 € são subsídios já recebidos e ainda por aplicar",
      "Resultado líquido do período, provisório 1390,25 € Rendimentos de 2500,50 € e gastos de 1110,25 €, já com o que falta receber e pagar",
      "Em 2020 a conservação e a reparação dos botes baleeiros custaram 460,00 €. O clube autofinanciou 22",
    ].map((numero) => pagina.indexOf(numero));
    expect(topo.every((i) => i >= 0)).toBe(true);
    expect([...topo].sort((a, b) => a - b)).toEqual(topo);
    expect(pagina).toMatch(
      /22 ?%, com receitas próprias; o resto vem de subsídios, indemnização de seguro e donativos\./,
    );
  });

  it("faz a demonstração dos resultados em três níveis, antes da leitura em dois andares", () => {
    pelaOrdem(pagina, [
      "Demonstração dos resultados por naturezas, 2020 (provisória)",
      "Rendimentos 2500,50 €",
      "Vendas e serviços prestados 750,50 €",
      "Quotas · 1 movimento 500,00 €",
      "Quotas do ano · Sócio 500,00 €",
      "Festa · 1 movimento 250,50 €",
      "02-11-2020 · Receita da festa · Público, em numerário 250,50 €",
      "Subsídios, doações e legados à exploração 1670,00 €",
      "Apoios do Município · 1 movimento 1000,00 €",
      "Por receber: apoio de 2020, contratado 800,00 €",
      "Por receber: donativos para um bote, por receber 50,00 €",
      "Subsídio recebido em anos anteriores, reconhecido em 2020 120,00 €",
      "Subsídio recebido em 2020, diferido para gastos de anos seguintes −300,00 €",
      "Outros rendimentos 60,00 €",
      "Juros e rendimentos similares obtidos 20,00 €",
      "Gastos −1110,25 €",
      "Custo das mercadorias vendidas e das matérias consumidas −300,00 €",
      "Fornecedor de exemplo B · 1 movimento −300,00 €",
      "Fornecimentos e serviços externos: conservação e reparação dos botes −460,00 €",
      "Bote de exemplo A · 2 obras −460,00 €",
      "Reparação do casco · Fornecedor em nome individual −400,00 €",
      "Fornecimentos e serviços externos: restantes −150,25 €",
      "Por pagar: Fornecedor de exemplo D −150,25 €",
      "Outros gastos −200,00 €",
      "21-06-2020 · Licenças das tripulações · Fornecedor de exemplo C −200,00 €",
      "Resultado líquido do período, provisório 1390,25 €",
      "Resultado antes de depreciações, gastos de financiamento e impostos: 1370,25 €.",
      "Leitura do resultado: atividade corrente e conservação dos botes",
    ]);
  });

  it("as notas de trabalho das contas de dinheiro não se publicam", () => {
    expect(pagina).toContain("Caixa e depósitos bancários, conta a conta");
    for (const nota of [
      "Igual ao extrato do banco",
      "Inclui os juros do ano",
      "Por contar",
    ])
      expect(pagina).not.toContain(nota);
  });

  it("de onde veio e para onde foi o dinheiro: um círculo com a legenda toda", () => {
    expect(pagina).toMatch(/Recebimentos por origem \d[\d\s]*,\d\d € recebido/);
    expect(pagina).toMatch(/Pagamentos por finalidade \d[\d\s]*,\d\d € pago/);
    // Cada linha da legenda diz o valor e a parte do total.
    expect(pagina).toMatch(/Quotas 500,00 € \d+\s?%/);
  });

  it("a demonstração abre fechada: nada vem aberto à partida", () => {
    expect(html).toContain("<details");
    expect(html).not.toMatch(/<details[^>]*\sopen/);
  });

  it("nos recebimentos, um nome de pessoa nunca aparece: fica o total da parcela", () => {
    const base = contas("Provisório");
    const comNome = textoDe(
      renderToStaticMarkup(
        <PainelEmPormenor
          anos={[
            {
              ...base,
              movimentos: base.movimentos.map((m) =>
                m.id === "X02" ? { ...m, quem: "Pessoa de exemplo" } : m,
              ),
            },
          ]}
        />,
      ),
    );
    expect(comNome).toContain("Quotas · 1 movimento 500,00 €");
    expect(comNome).not.toContain("Pessoa de exemplo");
    expect(comNome).not.toContain("Quotas do ano");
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
    expect(semObras).not.toContain("botes baleeiros custaram");
    expect(semObras).toContain("Em 2020 não houve obras faturadas nos botes.");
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
      "Depósito a prazo: acerto ao saldo do banco −10,00 €",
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

  it("mostra só os indicadores que não dependem do inventário", () => {
    expect(pagina).toMatch(
      /Financiamento externo da conservação dos botes 78 ?% Subsídios, seguro e donativos a dividir pelo gasto com os botes/,
    );
    expect(pagina).toMatch(/Peso dos subsídios e doações 67 ?% /);
    expect(pagina).toContain("Peso da maior origem de receita");
    expect(pagina).not.toContain("Autonomia financeira");
    expect(pagina).not.toContain("Liquidez");
  });

  it("presta contas nos três mapas do modelo oficial, com as linhas do anexo 17", () => {
    pelaOrdem(pagina, [
      "Contas de 2020: os três mapas",
      "1. Pagamentos e recebimentos",
      "Recebimentos da atividade 1810,50 €",
      "Joias e quotas 500,00 €",
      "Atividades 250,50 €",
      "Subsídios 1000,00 €",
      "Recebimentos de capitais 20,00 €",
      "Total dos recebimentos 1830,50 €",
      "Total dos pagamentos 1060,00 €",
      "Saldo do ano anterior, a 1 de janeiro 3000,00 €",
      "Acerto do depósito a prazo ao saldo do banco −10,00 €",
      "Saldo a 15 de dezembro de 2020 3760,50 €",
      "2. Património fixo",
      "3. Direitos e compromissos futuros",
    ]);
  });

  it("nos direitos e compromissos separa o que já se deve do que falta aplicar", () => {
    pelaOrdem(pagina, [
      "Direitos a receber 850,00 €",
      "Compromissos: já devido 150,25 €",
      "Fornecedor de exemplo D 150,25 € Fatura de dezembro",
      "Compromissos: subsídios por aplicar 500,00 €",
    ]);
  });

  it("um bem por inventariar não aparece a valer zero, e as notas publicam-se", () => {
    const t = textoDe(
      renderToStaticMarkup(
        <PainelEmPormenor
          anos={[
            interpretarPormenor(2020, "Provisório", {
              livro: ler("livro-2020.csv"),
              compromissos: ler("por-pagar-receber-2020.csv"),
              apoios: ler("apoios-2020.csv"),
              dinheiro: ler("posicao-caixa-2020.csv"),
              obras: ler("obras-botes-2020.csv"),
              frota: ler("botes.csv"),
              patrimonio:
                "bem;entrada;valor;nota\nVelas;Anos anteriores;;\nMotor;2020;150.00;\n",
              notas: "titulo;texto\nCaixa por contar;Conta-se em janeiro.\n",
            })!,
          ]}
        />,
      ),
    );
    expect(t).toContain("Equipamento, por inventariar Velas");
    expect(t).not.toContain("Velas Anos anteriores");
    expect(t).toContain("Motor 2020 150,00 €");
    expect(t).toContain("Bote baleeiro");
    expect(t).toContain("1. Caixa por contar Conta-se em janeiro.");
  });

  it("sem nenhum valor, lista só os bens e diz que a avaliação está em estudo", () => {
    const t = textoDe(
      renderToStaticMarkup(<PainelEmPormenor anos={[comBotes()]} />),
    );
    expect(t).toContain(
      "Património histórico e cultural, por inventariar Bote baleeiro",
    );
    expect(t).toContain("a estudar a melhor forma de inventariar");
    expect(t).not.toContain("Já com valor nas contas");
  });

  it("juros de anos fechados registam-se agora, em linha própria, e a diferença desaparece", () => {
    const dinheiro = ler("posicao-caixa-2020.csv")
      .trimEnd()
      .split("\n")
      .map(
        (l, i) =>
          l + (i === 0 ? ";juros_anteriores" : i === 2 ? ";-10.00" : ";"),
      )
      .join("\n");
    const t = textoDe(
      renderToStaticMarkup(
        <PainelEmPormenor
          anos={[
            interpretarPormenor(2020, "Provisório", {
              livro: ler("livro-2020.csv"),
              compromissos: ler("por-pagar-receber-2020.csv"),
              apoios: ler("apoios-2020.csv"),
              dinheiro,
              obras: ler("obras-botes-2020.csv"),
            })!,
          ]}
        />,
      ),
    );
    expect(t).toContain(
      "Juros de anos anteriores, registados em 2020 −10,00 €",
    );
    expect(t).not.toContain("Acerto do depósito a prazo");
    expect(t).not.toContain("acerto ao saldo do banco");
  });

  it("explica por baixo do quadro porque a caixa começa em zero", () => {
    expect(pagina).toContain(
      "Caixa em numerário: os registos não indicam numerário a 1 de janeiro.",
    );
  });

  it("acaba as contas do ano com o convite à caixa de sugestões", () => {
    expect(pagina).toContain("Todos os contributos são bem-vindos.");
    expect(html).toContain('href="/contactos#sugestoes"');
  });

  it("tem os blocos pela ordem de quem lê: primeiro o dinheiro, depois os mapas e só então o resultado", () => {
    pelaOrdem(pagina, [
      "De onde veio o dinheiro e para que serviu",
      "Receitas e despesas por atividade",
      "Apoios públicos, um a um",
      "Contas de 2020: os três mapas",
      "Resultado e balanço, para leitura complementar",
      "Livro de despesas",
    ]);
  });

  it("por atividade fala de receitas e despesas, porque é regime de caixa", () => {
    expect(pagina).toContain(
      "Receitas e despesas por atividade Em regime de caixa",
    );
    expect(pagina).toMatch(/Receita [\d\s]+,\d\d € · despesa [\d\s]+,\d\d €/);
    expect(pagina).not.toContain("Recebeu ");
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
    const livro = pagina.slice(pagina.lastIndexOf("Livro de despesas Data"));
    expect(livro).toContain("Conta de 2019 paga em janeiro");
    expect(livro).not.toContain("Quotas do ano");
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

    it("diz quantos pagamentos têm PDF", () => {
      expect(pagina).toContain(
        "as faturas e os recibos sublinhados abrem o seu PDF: 4 dos 5 pagamentos têm pelo menos um.",
      );
    });

    it("só há ligações para o Drive, e só no livro", () => {
      // Fora do livro só há o convite para a caixa de sugestões, no site.
      const destinos = [...html.matchAll(/href="([^"#][^"]*)"/g)]
        .map((m) => m[1])
        .filter((d) => d !== "/contactos#sugestoes");
      // Cada ligação está duas vezes: na coluna Documento e, no telemóvel,
      // por baixo da descrição.
      expect(destinos).toHaveLength(12);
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

describe("os botes, o cafre e a Casa dos Botes", () => {
  const c = comBotes();
  const pagina = textoDe(renderToStaticMarkup(<PainelEmPormenor anos={[c]} />));
  const painel = (abrirEm: string, anoSeguinte = false) => {
    const html = renderToStaticMarkup(
      <BotesECasa contas={c} abrirEm={abrirEm} anoSeguinte={anoSeguinte} />,
    );
    return { html, texto: textoDe(html) };
  };
  const cartoes = [
    "Bote de exemplo A",
    "Bote de exemplo B",
    "Embarcação de exemplo C",
    "Casa dos Botes",
  ];

  it("sem a frota nem a Casa na pasta, o bloco não aparece", () => {
    const sem = texto();
    expect(sem).not.toContain("Os botes e a Casa");
    expect(sem).not.toContain("Investimento para 2021");
  });

  it("entra antes dos apoios, com o que se prevê para o ano seguinte", () => {
    pelaOrdem(pagina, [
      "Os botes, o cafre e a Casa dos Botes",
      "Para 2021 estão previstos 590,00 € nos botes e na construção do cafre, e a obra da Casa dos Botes, com apoios e meios próprios por estimativa. Escolha um bote, o cafre ou a Casa dos Botes e depois o ano",
      "Apoios públicos, um a um",
      "Livro de despesas Todos os pagamentos do ano",
    ]);
  });

  it("tem um cartão por bote, um para o cafre e um para a Casa, e a escolha do ano", () => {
    pelaOrdem(pagina, [
      "Bote de exemplo A XX-01-B Investimento de 2020: 460,00 €",
      "Bote de exemplo B XX-02-B Investimento de 2020: 0,00 €",
      "Embarcação de exemplo C Cafre, a construir em 2021 Projeto para 2021",
      "Casa dos Botes Onde se guardam os botes Compromisso para 2021",
      "Investimento de 2020 Investimento para 2021",
    ]);
    const { texto: seguinte } = painel("Bote de exemplo B", true);
    pelaOrdem(seguinte, [
      "Bote de exemplo A XX-01-B Previsto para 2021: 0,00 €",
      "Bote de exemplo B XX-02-B Previsto para 2021: 500,00 €",
      "Embarcação de exemplo C Cafre, a construir em 2021 Previsto para 2021: 90,00 €",
      "Casa dos Botes Onde se guardam os botes Obra de 2021. Com valor conhecido: 400,00 €",
    ]);
  });

  it("de um bote, no ano: investimento assumido, fontes e o estado de cada fatura", () => {
    pelaOrdem(pagina, [
      "Bote de exemplo A XX-01-B · bote baleeiro classificado como Património Regional",
      "Investimento assumido em 2020 460,00 €",
      "Meios próprios do clube 100,00 €",
      "Fontes de financiamento Apoio Apoio 2020: 250,00 € Indemnização de seguro: 60,00 € Donativos de sócios e simpatizantes, prometidos: 50,00 € Meios próprios do clube: 100,00 € Obras de 2020",
      "Reparação do casco 400,00 € Documento em falta · Recuperação · Fornecedor em nome individual · Apoio Apoio 2020: 250,00 €",
      "Arranjo de um sinistro 60,00 € Fatura no arquivo · Reparação · Fornecedor em nome individual · Indemnização de seguro: 60,00 €",
    ]);
  });

  it("uma fatura que ainda não passou pelo livro é a fatura de dezembro", () => {
    const html = renderToStaticMarkup(
      <BotesECasa
        contas={{
          ...c,
          obras: c.obras.map((o, i) =>
            i === 0 ? { ...o, pago: 0, porPagar: o.centimos } : o,
          ),
        }}
      />,
    );
    expect(textoDe(html)).toContain(
      "Reparação do casco 400,00 € Fatura de dezembro · Recuperação",
    );
  });

  it("de um bote, no ano seguinte: tudo o que é estimativa diz que o é", () => {
    const { texto: t } = painel("Bote de exemplo B", true);
    pelaOrdem(t, [
      "Investimento previsto para 2021 500,00 €",
      "Apoios, por estimativa 320,00 €",
      "Meios próprios, por estimativa 180,00 €",
      "Fontes de financiamento Apoio Apoio 2019, já recebido: 200,00 € Apoio Apoio 2021, por estimativa: 120,00 € Meios próprios do clube, por estimativa: 180,00 €",
      "O apoio Apoio 2021 está por decidir. A estimativa conta com",
      "do máximo legal, que neste bote é de 150,00 €",
      "Obras previstas para 2021",
      "Pintura geral 300,00 € Compromisso assumido · Conservação · A adjudicar · Apoio Apoio 2019, já recebido: 200,00 €",
      "Mastro novo 200,00 € Investimento previsto, candidatura por decidir · Recuperação · Proposta de um carpinteiro · Apoio Apoio 2021: estimativa de 120,00 €, máximo legal de 150,00 €",
      "Atividades de 2021, comuns aos botes",
      "Regresso aos treinos Abril",
      "Regata de exemplo Junho Data provisória",
    ]);
    expect(t).toMatch(/A estimativa conta com 80\s?% do máximo legal/);
  });

  it("do cafre: o que entra em espécie não leva valor", () => {
    const ano = painel("Embarcação de exemplo C").texto;
    expect(ano).toContain(
      "Sem obras faturadas em 2020. Escolha 2021 para ver a construção, o que custa e quem contribui.",
    );
    const { texto: t, html } = painel("Embarcação de exemplo C", true);
    pelaOrdem(t, [
      "Cafre Embarcação de exemplo C Embarcação de formação em vela e remo tradicional",
      "Investimento previsto para 2021 90,00 €",
      "Meios próprios, por estimativa 90,00 €",
      "Contributos em espécie 2",
      "Meios próprios do clube, por estimativa: 90,00 €",
      "As linhas em espécie são contributos cedidos ou doados, ainda sem valor atribuído",
      "O que entra na construção",
      "Kit de construção em espécie Sem valor atribuído · Cedência em espécie · Entidade de exemplo",
      "Montagem 90,00 € Investimento previsto, por estimativa · Construção · A definir",
      "Vela em espécie Sem valor atribuído · Doação em espécie · Doador de exemplo",
      "Calendário do cafre",
      "Construção do cafre Fevereiro a maio",
    ]);
    // Nenhuma linha do cafre mostra um valor de zero.
    const pormenor = t.slice(t.indexOf("O que entra na construção"));
    expect(pormenor).not.toContain("0,00 €".padStart(7));
    // O pano do cafre leva o logótipo do Município, que o site já tem.
    expect(html).toContain('href="/apoios/municipio-lajes-do-pico-claro.png"');
  });

  it("da Casa: só o que tem valor entra na conta, o resto fica por orçamentar", () => {
    const { texto: t } = painel("Casa dos Botes", true);
    pelaOrdem(t, [
      "Investimento com valor conhecido 400,00 €",
      "Apoio Contrato 2020 300,00 €",
      "Meios próprios, por estimativa 100,00 €",
      "Fontes de financiamento, nos valores conhecidos",
      "Apoio Contrato 2020, já recebido e por aplicar: 300,00 €",
      "Meios próprios do clube, por estimativa: 100,00 €",
      "Das 3 frentes da obra, 2 ainda não têm orçamento.",
      "A obra, frente a frente",
      "Pintura da fachada por orçamentar",
      "Janelas 400,00 €",
      "Telhado por orçamentar",
    ]);
    // Nem calendário, nem as notas de trabalho do ficheiro.
    expect(t).not.toContain("Calendário");
    expect(t).not.toContain("Execução da obra");
    expect(t).not.toContain("Valor de um orçamento de exemplo");
    const { texto: ano } = painel("Casa dos Botes");
    pelaOrdem(ano, [
      "Compromisso assumido em 2020",
      "Em 2020 o clube comprometeu-se a fazer a obra da Casa dos Botes em 2021, com o apoio Contrato 2020 que ainda está por aplicar. O investimento conta em 2021",
      "Apoio Contrato 2020, atribuído 1000,00 €",
      "Por aplicar na Casa dos Botes 300,00 €",
    ]);
  });

  it("da Casa, com uma estimativa global: é ela que mede a obra", () => {
    const comEstimativa = {
      ...c,
      casa: [
        ...c.casa,
        {
          trabalho: "Estimativa da obra",
          zona: "",
          centimos: 50000,
          estado: "",
          nota: "",
          apoio: "",
        },
      ],
    };
    const html = renderToStaticMarkup(
      <BotesECasa
        contas={comEstimativa}
        abrirEm="Casa dos Botes"
        anoSeguinte
      />,
    );
    const t = textoDe(html);
    pelaOrdem(t, [
      "Casa dos Botes Onde se guardam os botes Obra de 2021. Estimativa: 500,00 €",
      "Investimento estimado 500,00 €",
      "Apoio Contrato 2020 300,00 €",
      "Meios próprios, por estimativa 200,00 €",
      "Fontes de financiamento, por estimativa",
      "O valor da obra é uma estimativa e será confirmado com os orçamentos.",
      "O que a obra inclui",
      "Pintura da fachada",
      "Janelas",
      "Telhado",
    ]);
    // As frentes mostram o que a obra inclui, sem valores à parte.
    expect(t).not.toContain("Janelas 400,00 €");
    expect(t).not.toContain("por orçamentar");
    expect(t).not.toContain("Estimativa da obra");
  });

  it("nos botes, no cafre e na Casa nunca se fala de pago nem de por pagar", () => {
    for (const cartao of cartoes)
      for (const seguinte of [false, true])
        expect(painel(cartao, seguinte).texto).not.toMatch(
          /\bpag[oa]s?\b|por pagar|pagou|pagamento/i,
        );
  });

  it("desenha um modelo por cartão e o modelo grande do escolhido, com as vistas", () => {
    const { html, texto: t } = painel("Bote de exemplo A");
    for (const rotulo of [
      "Desenho do bote Bote de exemplo A, à vela",
      "Desenho do bote Bote de exemplo B, à vela",
      "Desenho do cafre Embarcação de exemplo C, à vela",
      "Desenho da Casa dos Botes",
      "Modelo esquemático do bote Bote de exemplo A. Arraste para rodar.",
    ])
      expect(html).toContain(`aria-label="${rotulo}"`);
    expect(t).toContain("De lado A três quartos De cima");
    // As obras com zona deixam ver onde ficam no modelo.
    expect(html.match(/>Ver no modelo</g)).toHaveLength(1);
    expect(painel("Casa dos Botes", true).html).toContain(
      "Modelo esquemático da Casa dos Botes",
    );
  });
});
