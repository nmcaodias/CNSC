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
  })!;

/** O texto da página, sem etiquetas e com espaços simples. */
const texto = (estado: "Provisório" | "Aprovado" = "Provisório") =>
  renderToStaticMarkup(<PainelEmPormenor anos={[contas(estado)]} />)
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/[\s  ]+/g, " ");

describe("PainelEmPormenor", () => {
  const pagina = texto();

  it("mostra o resultado, o balanço e a caixa das contas feitas à mão", () => {
    for (const valor of [
      "Rendimentos de 2020 2390,50 €",
      "Gastos de 2020 1050,25 €",
      "Resultado do ano: rendimentos menos gastos 1340,25 €",
      "O que o clube tem 4560,50 €",
      "O que o clube deve 650,25 €",
      "Fundos a 1 de janeiro 2580,00 €",
      "Mais: acerto de saldos iniciais, por confirmar −10,00 €",
      "Fundos do clube, conferidos 3910,25 €",
      "Dinheiro a 1 de janeiro 3000,00 €",
      "Mais: recebimentos do ano 1750,50 €",
      "Menos: pagamentos do ano 1000,00 €",
      "Dinheiro a 15 de dezembro de 2020 3760,50 €",
    ])
      expect(pagina).toContain(valor);
  });

  it("põe no balanço cada conta, cada valor por pagar e cada apoio por gastar", () => {
    for (const linha of [
      "Depósito a prazo 2030,00 €",
      "A receber: Entidade de exemplo 800,00 €",
      "A pagar: Fornecedor de exemplo D 150,25 €",
      "Apoio recebido e por gastar: Apoio 2019 200,00 €",
      "Apoio recebido e por gastar: Contrato 2020 300,00 €",
    ])
      expect(pagina).toContain(linha);
    // O apoio ainda por receber é um crédito, não uma dívida.
    expect(pagina).not.toContain("Apoio recebido e por gastar: Apoio 2020");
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

  it("lista no livro os quatro pagamentos e nenhuma receita", () => {
    expect(pagina).toContain("4 pagamentos nesta seleção, que somam 1000,00 €");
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
