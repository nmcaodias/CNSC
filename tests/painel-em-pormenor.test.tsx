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

describe("PainelEmPormenor", () => {
  const pagina = texto();

  it("abre pelo investimento nos botes e pelo excedente, antes do resultado", () => {
    const topo = [
      "Investido nos botes em 2020 460,00 € Apoios públicos 250,00 €, seguro 60,00 €, donativos 50,00 € e meios próprios do clube 100,00 €",
      "Excedente das atividades 1490,25 € Tudo menos as obras dos botes: rendimentos de 2140,50 € e gastos de 650,25 €",
      "Resultado do ano 1390,25 € Depois de o clube pôr meios próprios nos botes. No total: rendimentos de 2500,50 € e gastos de 1110,25 €",
      "Dinheiro do clube, a 15 de dezembro de 2020 3760,50 € Contas no banco e caixa em numerário. Inclui 500,00 € de apoios já recebidos, reservados para obras de 2021",
    ].map((numero) => pagina.indexOf(numero));
    expect(topo.every((i) => i >= 0)).toBe(true);
    expect([...topo].sort((a, b) => a - b)).toEqual(topo);
    expect(pagina).toMatch(
      /o clube investiu 460,00 € na conservação e reparação dos botes baleeiros, 78 ?% com apoios públicos, seguro e donativos\. As atividades deram um excedente de 1490,25 € e o ano fecha com um resultado de 1390,25 €\./,
    );
  });

  it("faz o resultado em dois andares: as atividades e os botes", () => {
    const andares = [
      "Rendimentos das atividades e do funcionamento 2140,50 €",
      "Menos: gastos das atividades e do funcionamento 650,25 €",
      "Excedente das atividades 1490,25 €",
      "Investimento na conservação e reparação dos botes 460,00 €",
      "Menos: pago pelo apoio Apoio 2020 250,00 €",
      "Menos: pago pelo seguro 60,00 €",
      "Menos: donativos de sócios e simpatizantes para os botes 50,00 €",
      "Meios próprios que o clube pôs nos botes 100,00 €",
      "Resultado do ano: excedente menos os meios próprios postos nos botes 1390,25 €",
      "Dos donativos, 50,00 € estão prometidos e ainda por receber.",
      // O pormenor antigo continua lá, recolhido por baixo.
      "Rendimentos e gastos do ano, linha a linha",
      "Recebido em 2020 1810,50 €",
    ].map((linha) => pagina.lastIndexOf(linha));
    expect(andares.every((i) => i >= 0)).toBe(true);
    expect([...andares].sort((a, b) => a - b)).toEqual(andares);
  });

  it("sem obras nos botes, não fala de investimento no texto de abertura", () => {
    const semObras = renderToStaticMarkup(
      <PainelEmPormenor anos={[{ ...contas("Provisório"), obras: [] }]} />,
    );
    expect(semObras).not.toContain("o clube investiu");
    expect(semObras).toContain("Sem obras faturadas neste ano");
  });

  it("mostra o resultado, o balanço e a caixa das contas feitas à mão", () => {
    for (const valor of [
      "Rendimentos de 2020 2500,50 €",
      "Gastos de 2020 1110,25 €",
      "Resultado do ano: rendimentos menos gastos 1390,25 €",
      "O que o clube tem 4610,50 €",
      "O que o clube deve ou tem reservado 650,25 €",
      "Fundos a 1 de janeiro 2580,00 €",
      "Mais: acerto de saldos iniciais, por confirmar −10,00 €",
      "Fundos do clube, conferidos 3960,25 €",
      "Dinheiro a 1 de janeiro 3000,00 €",
      "Mais: recebimentos do ano 1810,50 €",
      "Menos: pagamentos do ano 1060,00 €",
      "Dinheiro a 15 de dezembro de 2020 3760,50 €",
    ])
      expect(pagina).toContain(valor);
  });

  it("põe no balanço cada conta, cada valor por pagar e cada apoio por gastar", () => {
    for (const linha of [
      "Depósito a prazo 2030,00 €",
      "A receber: Entidade de exemplo 800,00 €",
      "A receber: Sócios de exemplo 50,00 €",
      "Botes, velas e equipamento ainda sem valor no balanço",
      "A pagar: Fornecedor de exemplo D 150,25 €",
      "Apoio já recebido, reservado para obras de 2021: Apoio 2019 200,00 €",
      "Apoio já recebido, reservado para obras de 2021: Contrato 2020 300,00 €",
    ])
      expect(pagina).toContain(linha);
    // O apoio ainda por receber é um crédito, não uma dívida.
    expect(pagina).not.toContain("reservado para obras de 2021: Apoio 2020");
  });

  it("tem os sete blocos, pela ordem das contas", () => {
    const blocos = [
      "As contas do ano",
      "O que falta receber e pagar",
      "A caixa: o dinheiro que entrou e saiu",
      "De onde veio o dinheiro e para que serviu",
      "Atividade a atividade",
      "Apoios públicos, um a um",
      "Livro de despesas",
    ].map((titulo) => pagina.lastIndexOf(titulo));
    expect(blocos.every((i) => i >= 0)).toBe(true);
    expect([...blocos].sort((a, b) => a - b)).toEqual(blocos);
  });

  it("lista no livro os cinco pagamentos e nenhuma receita", () => {
    expect(pagina).toContain("5 pagamentos nesta seleção, que somam 1060,00 €");
    expect(pagina).toContain("Reparação do casco; tábuas novas");
    expect(pagina).not.toContain("Quotas do ano");
  });

  it("diz que as contas são provisórias até serem aprovadas", () => {
    expect(pagina).toContain("2020 · Provisório");
    expect(pagina).toContain("Resultado de 2020, provisório");
    expect(pagina).toContain("Balanço de 2020, provisório");

    const aprovadas = texto("Aprovado");
    expect(aprovadas).toContain("2020 · Aprovado");
    expect(aprovadas).not.toContain("Resultado de 2020, provisório");
  });
});
