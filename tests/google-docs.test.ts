import { describe, expect, it } from "vitest";
import {
  imagensDe,
  lerDocumentoGoogle,
  trocarImagens,
} from "@/lib/google-docs";

/** Um documento como o Drive o exporta, com o corpo dado. */
const documento = (corpo: string) =>
  `<html><head><style>.c1{font-weight:700}.c2{font-style:italic}</style></head><body class="doc-content">${corpo}</body></html>`;

const p = (texto: string) =>
  `<p class="c3"><span class="c0">${texto}</span></p>`;
const celula = (conteudo: string, colspan = 1) =>
  `<td class="c4" colspan="${colspan}" rowspan="1">${conteudo}</td>`;
const linha = (...celulas: string[]) =>
  `<tr class="c5">${celulas.join("")}</tr>`;
const tabela = (...linhas: string[]) =>
  `<table class="c6"><tbody>${linhas.join("")}</tbody></table>`;
const imagem = (src: string, alt = "") =>
  `<p class="c3"><span style="overflow: hidden; display: inline-block; width: 602.00px; height: 401.33px;"><img alt="${alt}" src="${src}" style="width: 602.00px; height: 401.33px;" title=""></span></p>`;

describe("lerDocumentoGoogle", () => {
  it("lê as linhas de informação do topo, a legenda da capa incluída", () => {
    const { meta, blocos } = lerDocumentoGoogle(
      documento(
        `<p class="c3"><span>Data: 16/08/2026</span></p><p class="c3"><span>Categoria: Eventos</span></p><p class="c3"><span>Legenda: A baía de Santa Cruz.</span></p>${p("O resumo.")}`,
      ),
    );
    expect(meta).toEqual({
      data: "16/08/2026",
      categoria: "Eventos",
      legenda: "A baía de Santa Cruz.",
    });
    expect(blocos).toEqual([
      { tipo: "paragrafo", trechos: [{ texto: "O resumo." }] },
    ]);
  });

  it("um parágrafo entre aspas é uma citação, e o travessão diz de quem é", () => {
    const { blocos } = lerDocumentoGoogle(
      documento(
        p("«Somos um povo de botes e de mar.»") +
          p("— Voto de congratulação") +
          p("“Outra citação.”") +
          p("Texto normal, com «aspas» no meio."),
      ),
    );
    expect(blocos).toEqual([
      {
        tipo: "citacao",
        texto: "Somos um povo de botes e de mar.",
        origem: "Voto de congratulação",
      },
      { tipo: "citacao", texto: "Outra citação." },
      {
        tipo: "paragrafo",
        trechos: [{ texto: "Texto normal, com «aspas» no meio." }],
      },
    ]);
  });

  it("a origem também pode vir entre parênteses, a seguir às aspas", () => {
    const { blocos } = lerDocumentoGoogle(
      documento(p("<i>«Uma data que evoca.»</i> (Voto de congratulação)")),
    );
    expect(blocos).toEqual([
      {
        tipo: "citacao",
        texto: "Uma data que evoca.",
        origem: "Voto de congratulação",
      },
    ]);
  });

  it("lê a descrição da capa", () => {
    const { meta } = lerDocumentoGoogle(
      documento(p("Descrição: Botes na baía.") + p("O resumo.")),
    );
    expect(meta).toEqual({ descricao: "Botes na baía." });
  });

  it("um travessão sem citação antes fica como parágrafo", () => {
    const { blocos } = lerDocumentoGoogle(documento(p("— Só isto")));
    expect(blocos).toEqual([
      { tipo: "paragrafo", trechos: [{ texto: "— Só isto" }] },
    ]);
  });

  it("uma tabela tem cabeçalho, título (linha junta) e nota", () => {
    const { blocos } = lerDocumentoGoogle(
      documento(
        tabela(
          linha(celula(p("Sábado, 15"), 2)),
          linha(celula(p("Hora")), celula(p("O quê"))),
          linha(celula(p("10h00")), celula(p("Regata <b>JBM</b>"))),
          linha(celula(p("")), celula(p(""))),
        ) +
          p("Nota: horas aproximadas.") +
          p("Nota: esta já é um parágrafo."),
      ),
    );
    expect(blocos).toEqual([
      {
        tipo: "tabela",
        legenda: "Sábado, 15",
        cabecalho: ["Hora", "O quê"],
        linhas: [["10h00", "Regata JBM"]],
        nota: "horas aproximadas.",
      },
      {
        tipo: "paragrafo",
        trechos: [{ texto: "Nota: esta já é um parágrafo." }],
      },
    ]);
  });

  it("uma tabela de uma coluna é só texto", () => {
    const { blocos } = lerDocumentoGoogle(
      documento(tabela(linha(celula(p("Dentro de uma caixa."))))),
    );
    expect(blocos).toEqual([
      { tipo: "paragrafo", trechos: [{ texto: "Dentro de uma caixa." }] },
    ]);
  });

  it("uma tabela com fotografias é uma galeria, com a legenda de cada célula", () => {
    const { blocos } = lerDocumentoGoogle(
      documento(
        tabela(
          linha(
            celula(
              imagem("https://lh7-rt.googleusercontent.com/a") +
                p("Os currais."),
            ),
            celula(
              imagem("https://lh7-rt.googleusercontent.com/b", "Botes") +
                p("A procissão."),
            ),
          ),
          linha(celula(p("[Fotografia: trilho.jpg]")), celula(p(""))),
        ),
      ),
    );
    expect(blocos).toEqual([
      {
        tipo: "galeria",
        imagens: [
          {
            src: "https://lh7-rt.googleusercontent.com/a",
            alt: "Os currais.",
            legenda: "Os currais.",
            largura: 602,
            altura: 401,
          },
          {
            src: "https://lh7-rt.googleusercontent.com/b",
            alt: "Botes",
            legenda: "A procissão.",
            largura: 602,
            altura: 401,
          },
        ],
      },
    ]);
  });

  it("uma tabela com uma só fotografia é uma imagem com legenda; sem nenhuma, não aparece", () => {
    const { blocos } = lerDocumentoGoogle(
      documento(
        tabela(
          linha(
            celula(
              imagem("https://lh7-rt.googleusercontent.com/a") +
                p("[Fotografia: bote.jpg]") +
                p("O bote Maria da Boa Viagem."),
            ),
          ),
        ) +
          tabela(
            linha(celula(p("[Fotografia: falta.jpg]")), celula(p("Legenda."))),
          ),
      ),
    );
    expect(blocos).toEqual([
      {
        tipo: "imagem",
        imagem: {
          src: "https://lh7-rt.googleusercontent.com/a",
          alt: "O bote Maria da Boa Viagem.",
          legenda: "O bote Maria da Boa Viagem.",
          largura: 602,
          altura: 401,
        },
      },
    ]);
  });

  it("os parágrafos entre parênteses retos não aparecem", () => {
    const { blocos } = lerDocumentoGoogle(
      documento(p("[Fotografia: festa.jpg]") + p("Texto [com nota] no meio.")),
    );
    expect(blocos).toEqual([
      { tipo: "paragrafo", trechos: [{ texto: "Texto [com nota] no meio." }] },
    ]);
  });
});

describe("imagensDe e trocarImagens", () => {
  it("contam as imagens soltas e as das galerias pela mesma ordem", () => {
    const { blocos } = lerDocumentoGoogle(
      documento(
        imagem("data:image/png;base64,AAAA") +
          p("Texto.") +
          tabela(
            linha(
              celula(imagem("data:image/png;base64,BBBB") + p("Um.")),
              celula(imagem("data:image/png;base64,CCCC") + p("Dois.")),
            ),
          ),
      ),
    );
    expect(imagensDe(blocos).map((i) => i.src)).toEqual([
      "data:image/png;base64,AAAA",
      "data:image/png;base64,BBBB",
      "data:image/png;base64,CCCC",
    ]);
    const trocados = trocarImagens(blocos, (i, n) => ({ ...i, src: `/${n}` }));
    expect(imagensDe(trocados).map((i) => i.src)).toEqual(["/0", "/1", "/2"]);
    expect(imagensDe(trocados)[2].legenda).toBe("Dois.");
  });
});
