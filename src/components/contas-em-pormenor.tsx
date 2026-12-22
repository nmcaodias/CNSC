"use client";

/**
 * As contas de um ano em pormenor, no Portal da transparência.
 *
 * Abre pelo que se quer saber primeiro: quanto entrou, quanto saiu, quanto
 * há e o resultado do ano. Depois a origem e o destino do dinheiro, as
 * atividades, os botes, os apoios e o que falta receber e pagar. As
 * demonstrações vêm a seguir, com o pormenor recolhido.
 *
 * Os termos são os do modelo de contas das entidades do setor não
 * lucrativo (Portaria n.º 220/2015): demonstração dos resultados por
 * naturezas, balanço por ativo, fundos patrimoniais e passivo, e mapa de
 * recebimentos e pagamentos. Nos resultados diz-se "rendimentos e gastos";
 * na caixa, "recebimentos e pagamentos".
 *
 * A demonstração dos resultados abre em três níveis e começa fechada:
 * rendimentos e gastos, as linhas do modelo, as parcelas de cada linha e,
 * por baixo, os movimentos. Os recebimentos mostram-se com os rótulos do
 * livro público ("Sócio", "Pescador"), nunca com nomes de pessoas.
 *
 * As contas fazem-se em `src/lib/apuramento.ts`; aqui só se mostram.
 * Receitas a azul-escuro e despesas a azul-claro, como no painel dos
 * totais; a parte de uma despesa ainda sem documento vai a cinzento. Cada
 * barra tem o valor escrito ao lado, por isso a cor nunca diz nada sozinha.
 */

import { useState, type ReactNode } from "react";
import {
  apurar,
  creditos,
  detalheDosResultados,
  dividas,
  documentacao,
  fazerCaixa,
  filtrarLivro,
  nomePublico,
  nomesReservados,
  porAtividade,
  porFinalidade,
  POR_CLASSIFICAR,
  receitaPorOrigem,
  SEM_FILTRO,
  type Compromisso,
  type ContasEmPormenor,
  type DetalheDosResultados,
  type FiltroDoLivro,
  type Grupo,
  type Movimento,
  type Parcela,
} from "@/lib/apuramento";
import { previstoNaFrota } from "@/lib/botes-e-casa";
import type { Estado } from "@/lib/contas";
import { formatarData } from "@/lib/format";
import { BotesECasa } from "./botes-e-casa";
import {
  euros,
  Nota,
  percentagem,
  plural,
  Subtitulo,
  Trio,
} from "./pecas-das-contas";

const notaDoEstado: Record<Estado, string> = {
  Aprovado: "Contas aprovadas em Assembleia Geral.",
  Provisório:
    "Contas provisórias: podem mudar até serem aprovadas em Assembleia Geral.",
  Orçamento:
    "Orçamento: o que o clube prevê receber e gastar, não o que já aconteceu.",
};

/** Com uma casa: 99,6% não pode aparecer como 100%. */
const percentagemFina = new Intl.NumberFormat("pt-PT", {
  style: "percent",
  maximumFractionDigits: 1,
});

/** "2026-12-14" → "14-12-2026", para as colunas estreitas. */
const dia = (iso: string) =>
  iso ? `${iso.slice(8, 10)}-${iso.slice(5, 7)}-${iso.slice(0, 4)}` : "";

/** ["a", "b", "c"] → "a, b e c". */
const enumerar = (itens: string[], ultimo = "e") =>
  itens.length < 2
    ? itens.join("")
    : `${itens.slice(0, -1).join(", ")} ${ultimo} ${itens.at(-1)}`;

const minuscula = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
/** "os botes e a Casa" → "Os botes e a Casa": só mexe na primeira letra. */
const comMaiuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const seccoes = [
  ["dinheiro", "Origem e destino"],
  ["atividades", "Atividades"],
  ["botes", "Botes e Casa"],
  ["apoios", "Apoios"],
  ["por-receber-e-pagar", "Por receber e pagar"],
  ["resultado", "Demonstrações"],
  ["caixa", "Caixa"],
  ["livro", "Livro"],
] as const;

/** Como se diz, na tabela, o que o clube tem a haver e o que assumiu. */
const nomeDoSentido: Record<Compromisso["sentido"], string> = {
  "A receber": "Direito a receber",
  "A pagar": "Compromisso assumido",
};

const corDoEstado: Record<string, string> = {
  Documentado: "bg-mar-500",
  "Documentado em parte": "bg-tinta-400",
  "Documento em falta": "bg-alerta-600",
};

export function PainelEmPormenor({ anos }: { anos: ContasEmPormenor[] }) {
  const [anoEscolhido, setAnoEscolhido] = useState(anos[0].ano);
  const [atividadeEscolhida, setAtividadeEscolhida] = useState("");
  const [filtro, setFiltro] = useState<FiltroDoLivro>(SEM_FILTRO);

  const contas = anos.find((a) => a.ano === anoEscolhido) ?? anos[0];
  const { ano, estado } = contas;
  const a = apurar(contas);
  const caixa = fazerCaixa(contas);
  const finalidades = porFinalidade(contas.movimentos);
  const atividades = porAtividade(contas.movimentos);
  const receitas = receitaPorOrigem(contas.movimentos);
  const provisorio = estado !== "Aprovado";
  const docs = documentacao(contas);
  const reservados = nomesReservados(contas);
  /** "Fornecedores: quem", sem destacar uma pessoa enquanto em conferência. */
  const linhaDoBalanco = (c: Compromisso): LinhaDaPonte => [
    `${c.conta}: ${reservados.has(c.quem) ? nomePublico(reservados, c.quem) : c.rotulo || c.quem}`,
    euros(c.centimos),
  ];
  const naData = caixa.data ? `a ${formatarData(caixa.data)}` : "hoje";

  const mudarDeAno = (novo: number) => {
    setAnoEscolhido(novo);
    setAtividadeEscolhida("");
    setFiltro(SEM_FILTRO);
  };

  /** Filtra o livro e leva o visitante até ele. */
  const verNoLivro = (f: Partial<FiltroDoLivro>) => {
    setFiltro({ ...SEM_FILTRO, ...f });
    document.getElementById("livro")?.scrollIntoView({ block: "start" });
  };

  // Quem financia a conservação dos botes: só entra quem pôs dinheiro.
  const deFora = a.investimento - a.meiosProprios;
  const quemFinancia: [nome: string, centimos: number][] = [
    ["subsídios", a.apoioAosBotes],
    ["indemnização de seguro", a.seguro],
    ["donativos", a.donativos],
  ];
  const fontes = quemFinancia.filter(([, centimos]) => centimos > 0);
  const apoiosAosBotes = contas.apoios
    .filter((x) => x.botesDoAno > 0)
    .map((x) => x.apoio);
  const liquido = `Resultado líquido do período${provisorio ? ", provisório" : ""}`;
  const { naturezas, indicadores } = a;
  const aPagar = dividas(contas.compromissos);
  const detalhe = detalheDosResultados(contas);

  // O painel dos botes só aparece se a pasta trouxer a frota ou a Casa.
  const temCafre = contas.frota.some((e) => e.tipo === "cafre");
  const temCasa = contas.casa.length > 0;
  const temBotes = contas.frota.length > 0 || temCasa;
  const previsto = previstoNaFrota(contas);
  const textoDosBotes = [
    previsto > 0
      ? `Para ${ano + 1} estão previstos ${euros(previsto)} nos botes${temCafre ? " e na construção do cafre" : ""}${temCasa ? ", e a obra da Casa dos Botes" : ""}, com apoios e meios próprios por estimativa.`
      : temCasa
        ? `Para ${ano + 1} está prevista a obra da Casa dos Botes.`
        : "",
    `Escolha ${enumerar(
      [
        contas.frota.length > 0 ? "um bote" : "",
        temCafre ? "o cafre" : "",
        temCasa ? "a Casa dos Botes" : "",
      ].filter(Boolean),
      "ou",
    )} e depois o ano, para ver as obras e quem as financia.`,
  ]
    .filter(Boolean)
    .join(" ");

  // O que se quer saber primeiro: quanto entrou, quanto saiu, quanto há e
  // o que deu o ano, contando também o que falta receber e pagar.
  const maiorOrigem = receitas[0];
  const totais = [
    {
      rotulo: `Recebido em ${ano}`,
      valor: euros(caixa.recebido),
      nota:
        maiorOrigem && caixa.recebido > 0
          ? `A maior origem: ${maiorOrigem.nome}, ${percentagem.format(maiorOrigem.centimos / caixa.recebido)}`
          : "Sem recebimentos neste período",
    },
    {
      rotulo: `Pago em ${ano}`,
      valor: euros(caixa.pago),
      nota: `${plural(caixa.pagamentos, "pagamento", "pagamentos")}${a.doAnoAnterior > 0 ? `, com ${euros(a.doAnoAnterior)} de contas de ${ano - 1}` : ""}`,
    },
    {
      rotulo: `Caixa e depósitos, ${naData}`,
      valor: euros(a.dinheiro),
      nota: `A 1 de janeiro: ${euros(caixa.inicio)}${a.porAplicar > 0 ? `. Do saldo, ${euros(a.porAplicar)} são subsídios afetos a obras por fazer` : ""}`,
    },
    {
      rotulo: liquido,
      valor: euros(a.resultado),
      nota: `Rendimentos de ${euros(a.rendimentos)} e gastos de ${euros(a.gastos)}, já com o que falta receber e pagar`,
    },
  ];

  const osIndicadores: [rotulo: string, valor: string, conta: string][] = [];
  if (indicadores.financiamentoExterno !== null)
    osIndicadores.push([
      "Financiamento externo da conservação dos botes",
      percentagem.format(indicadores.financiamentoExterno),
      "Subsídios, seguro e donativos a dividir pelo gasto com os botes",
    ]);
  // Sem os botes e a Casa inventariados, a autonomia financeira e a liquidez
  // não dizem nada de seguro: não se mostram até haver inventário.
  if (indicadores.pesoDosSubsidios !== null)
    osIndicadores.push([
      "Peso dos subsídios e doações",
      percentagem.format(indicadores.pesoDosSubsidios),
      "Subsídios, doações e legados a dividir pelos rendimentos do período",
    ]);

  if (maiorOrigem && caixa.recebido > 0)
    osIndicadores.push([
      "Peso da maior origem de receita",
      percentagem.format(maiorOrigem.centimos / caixa.recebido),
      `${maiorOrigem.nome}, a dividir por tudo o que foi recebido`,
    ]);

  return (
    <div>
      {/* Ano e estado: por cima de tudo o que muda com eles */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        {anos.length > 1 && (
          <div
            role="radiogroup"
            aria-label="Ano"
            className="inline-flex rounded-full border border-tinta-200 p-1"
          >
            {anos.map((x) => (
              <button
                key={x.ano}
                type="button"
                role="radio"
                aria-checked={x.ano === ano}
                onClick={() => mudarDeAno(x.ano)}
                className={`rounded-full px-4 py-1.5 text-[0.9375rem] tabular-nums transition-colors ${
                  x.ano === ano
                    ? "bg-tinta-950 text-papel"
                    : "text-tinta-500 hover:text-tinta-950"
                }`}
              >
                {x.ano}
              </button>
            ))}
          </div>
        )}
        <p className="flex flex-wrap items-center gap-3 text-[0.9375rem] text-tinta-500">
          <span className="rounded-full border border-tinta-300 px-2.5 py-0.5 font-mono text-[0.75rem] tracking-wider text-tinta-900 uppercase">
            {ano} · {estado}
          </span>
          {!provisorio || estado === "Orçamento" ? notaDoEstado[estado] : ""}
        </p>
      </div>

      {estado === "Provisório" && (
        <p
          role="note"
          className="mt-6 max-w-3xl rounded-lg border border-alerta-600 px-4 py-3 text-[0.9375rem] leading-relaxed text-tinta-900"
        >
          <strong className="font-semibold">
            Contas provisórias{caixa.data && `, ${naData}`}.
          </strong>{" "}
          Vão à Assembleia Geral de janeiro de {ano + 1} e podem ainda mudar.
        </p>
      )}

      {/* Os quatro números do ano */}
      <dl className="mt-8 grid border-y border-tinta-200 sm:grid-cols-2 lg:grid-cols-4">
        {totais.map((t, i) => (
          <div
            key={t.rotulo}
            className={`border-tinta-200 py-7 ${
              i > 0 ? "border-t sm:border-t-0" : ""
            } ${i % 2 === 1 ? "sm:border-l sm:pl-8" : "sm:pr-8"} ${
              i >= 2 ? "sm:border-t lg:border-t-0" : ""
            } ${i >= 1 ? "lg:border-l lg:pl-8" : ""}`}
          >
            <dt className="text-[0.9375rem] leading-snug text-tinta-500">
              {t.rotulo}
            </dt>
            <dd className="mt-2 text-3xl font-medium tracking-tight whitespace-nowrap tabular-nums">
              {t.valor}
            </dd>
            <dd className="mt-2 text-[0.875rem] leading-snug text-tinta-500">
              {t.nota}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-8 max-w-3xl text-lg leading-relaxed text-tinta-700">
        {a.investimento > 0
          ? `Em ${ano} o clube comprometeu-se a investir ${euros(a.investimento)} na conservação e reparação dos botes baleeiros${
              deFora > 0
                ? `, ${percentagem.format(deFora / a.investimento)} com financiamento externo: ${enumerar(fontes.map(([nome]) => nome))}`
                : ""
            }.`
          : `Em ${ano} não houve obras faturadas nos botes.`}
      </p>

      {docs.total > 0 && (
        <p className="mt-6 text-[0.9375rem] text-tinta-700">
          <span className="font-semibold text-tinta-950 tabular-nums">
            {docs.documentado} de {docs.total}
          </span>{" "}
          pagamentos com documento de suporte
          {docs.valor > 0 && (
            <>
              {" "}
              ({percentagemFina.format(docs.valorDocumentado / docs.valor)} do
              valor)
            </>
          )}
          {docs.emParte > 0 && (
            <>
              {" · "}
              {docs.emParte === 1
                ? "1 documentada em parte"
                : `${docs.emParte} documentadas em parte`}
            </>
          )}
          {docs.emFalta > 0 && (
            <>
              {" · "}
              {docs.emFalta} com documento em falta
            </>
          )}
          {caixa.comPdf > 0 && (
            <>
              {" · "}
              {caixa.comPdf} com o PDF para abrir
            </>
          )}
          .{" "}
          <a href="#livro" className="underline underline-offset-4">
            Ver no livro de despesas
          </a>
        </p>
      )}

      <nav
        aria-label="Secções das contas"
        className="sticky top-16 z-30 mt-10 border-b border-tinta-200 bg-papel py-3 sm:top-20"
      >
        <ul className="flex gap-2 overflow-x-auto">
          {seccoes
            .filter(([id]) => id !== "botes" || temBotes)
            .map(([id, nome]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex min-h-9 items-center rounded-full border border-tinta-200 px-3.5 text-[0.875rem] whitespace-nowrap text-tinta-700 hover:border-tinta-950 hover:text-tinta-950"
                >
                  {nome}
                </a>
              </li>
            ))}
        </ul>
      </nav>

      {/* Para que serviu o dinheiro */}
      <Bloco
        id="dinheiro"
        titulo="De onde veio o dinheiro e para que serviu"
        texto="Escolha uma finalidade para ver, no livro, os pagamentos que a compõem."
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Subtitulo>Recebimentos por origem</Subtitulo>
            <Circular
              centro="recebido"
              outras="Outras origens"
              itens={receitas.map((r) => ({
                nome: r.nome,
                centimos: r.centimos,
              }))}
            />
          </div>
          <div>
            <Subtitulo>Pagamentos por finalidade</Subtitulo>
            <Circular
              centro="pago"
              outras="Outras finalidades"
              itens={finalidades.map((g) => ({
                nome: g.nome,
                centimos: g.despesa,
                pormenor: [
                  plural(g.pagamentos, "pagamento", "pagamentos"),
                  g.documentado < g.despesa
                    ? `${euros(g.despesa - g.documentado)} ainda sem documento`
                    : "",
                ]
                  .filter(Boolean)
                  .join(" · "),
                escolher: () => verNoLivro({ finalidade: g.nome }),
              }))}
            />
          </div>
        </div>
      </Bloco>

      {/* Receitas e despesas por atividade, em caixa */}
      <Bloco
        id="atividades"
        titulo="Receitas e despesas por atividade"
        texto="Em regime de caixa: um saldo negativo pode querer dizer apenas que o apoio dessa atividade ainda não foi recebido. Escolha uma atividade para ver a despesa por finalidade."
      >
        <ul className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.875rem] text-tinta-700">
          <Legenda cor="bg-receita">Receita</Legenda>
          <Legenda cor="bg-despesa">Despesa</Legenda>
        </ul>
        <Atividades
          contas={contas}
          escolhida={atividadeEscolhida}
          escolher={setAtividadeEscolhida}
          verNoLivro={verNoLivro}
        />
      </Bloco>

      {/* Os botes, o cafre e a Casa dos Botes */}
      {temBotes && (
        <Bloco
          id="botes"
          titulo={comMaiuscula(
            enumerar(
              [
                contas.frota.length > 0 ? "os botes" : "",
                temCafre ? "o cafre" : "",
                temCasa ? "a Casa dos Botes" : "",
              ].filter(Boolean),
            ),
          )}
          texto={textoDosBotes}
        >
          <BotesECasa key={ano} contas={contas} />
        </Bloco>
      )}

      {/* Apoios públicos, um a um */}
      <Bloco
        id="apoios"
        titulo="Apoios públicos, um a um"
        texto="Quanto foi atribuído, quanto já entrou e que parte já está justificada. A parte cinzenta é o que falta justificar."
      >
        {contas.apoios.length === 0 ? (
          <p className="text-tinta-500">Sem apoios públicos neste ano.</p>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {contas.apoios.map((x) => (
              <article
                key={x.apoio}
                className="rounded-xl border border-tinta-200 p-6"
              >
                <h4 className="text-lg">{x.apoio}</h4>
                <p className="mt-1 text-[0.875rem] text-tinta-500">
                  {x.entidade}
                </p>
                <Trio
                  itens={[
                    ["Atribuído", euros(x.atribuido)],
                    ["Recebido", euros(x.recebido)],
                    ["Justificado", euros(x.justificado)],
                  ]}
                />
                <Barra
                  partes={[
                    [x.justificado, "bg-despesa"],
                    [x.porJustificar, "bg-tinta-400"],
                  ]}
                  largura={1}
                />
                <p className="mt-3 text-[0.875rem] leading-relaxed text-tinta-500">
                  {x.atribuido > 0 &&
                    `${percentagem.format(x.justificado / x.atribuido)} justificado. `}
                  {x.porJustificar > 0 &&
                    `Falta justificar ${euros(x.porJustificar)}${x.prazo ? ` até ${formatarData(x.prazo)}` : ""}. `}
                  {x.nota && `${x.nota}.`}
                </p>
              </article>
            ))}
          </div>
        )}
      </Bloco>

      {/* O que falta receber e pagar */}
      <Bloco
        id="por-receber-e-pagar"
        titulo="Direitos e compromissos: o que falta receber e pagar"
        texto={`O que é de ${ano} e ainda não passou pelo banco nem pela caixa.`}
      >
        {contas.compromissos.length === 0 ? (
          <p className="text-tinta-500">Nada por receber nem por pagar.</p>
        ) : (
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            {(["A receber", "A pagar"] as const).map((sentido) => {
              const lista = contas.compromissos.filter(
                (c) => c.sentido === sentido,
              );
              if (lista.length === 0) return null;
              return (
                <div key={sentido}>
                  <p className="flex items-baseline justify-between gap-4 border-b-2 border-tinta-300 pb-2.5">
                    <span className="text-lg">{nomeDoSentido[sentido]}</span>
                    <span className="font-medium whitespace-nowrap tabular-nums">
                      {euros(lista.reduce((t, c) => t + c.centimos, 0))}
                    </span>
                  </p>
                  <ul>
                    {lista.map((c) => (
                      <li key={c.id} className="border-b border-tinta-200 py-3">
                        <p className="flex items-baseline justify-between gap-4 text-[0.9375rem]">
                          <span className="leading-snug text-tinta-900">
                            {c.quem}
                          </span>
                          <span className="whitespace-nowrap tabular-nums">
                            {euros(c.centimos)}
                          </span>
                        </p>
                        <p className="mt-1 text-[0.875rem] leading-snug text-tinta-500">
                          {[c.descricao, c.prazo, c.estado]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </Bloco>

      {/* Resultados e balanço, pelo acréscimo */}
      <Bloco
        id="resultado"
        titulo={`Demonstrações financeiras de ${ano}`}
        texto="Em regime de acréscimo: contam os rendimentos e os gastos do ano, recebidos e pagos ou não, e cada subsídio conta no ano do gasto que financia."
      >
        <div className="max-w-3xl">
          <div>
            <Subtitulo>
              Demonstração dos resultados por naturezas, {ano}
              {provisorio && " (provisória)"}
            </Subtitulo>
            <Resultados
              detalhe={detalhe}
              liquido={liquido}
              resultado={a.resultado}
            />
            <Nota>
              Abra cada linha para ver de que é feita, até ao movimento.
              Resultado antes de depreciações, gastos de financiamento e
              impostos: {euros(naturezas.antesDeJuros)}. Sem depreciações,
              porque os botes e o equipamento ainda não estão inventariados
              {provisorio &&
                ", e antes do apuramento do imposto sobre o rendimento"}
              .
            </Nota>

            <Recolhido
              titulo="Leitura do resultado: atividade corrente e conservação dos botes"
              valor={euros(a.excedente)}
            >
              <Ponte
                linhas={[
                  [
                    "Rendimentos da atividade corrente",
                    euros(a.rendimentosDasAtividades),
                  ],
                  [
                    "Menos: gastos da atividade corrente",
                    euros(a.gastosDasAtividades),
                  ],
                  [
                    "Resultado da atividade corrente",
                    euros(a.excedente),
                    "soma",
                  ],
                  [
                    "Conservação e reparação dos botes, gasto do período",
                    euros(a.investimento),
                  ],
                  [
                    apoiosAosBotes.length === 1
                      ? `Menos: subsídio ${apoiosAosBotes[0]}`
                      : apoiosAosBotes.length > 1
                        ? `Menos: subsídios ${enumerar(apoiosAosBotes)}`
                        : "Menos: subsídios",
                    euros(a.apoioAosBotes),
                  ],
                  ...(a.seguro > 0
                    ? [
                        [
                          "Menos: indemnização de seguro",
                          euros(a.seguro),
                        ] as LinhaDaPonte,
                      ]
                    : []),
                  ...(a.donativos > 0
                    ? [
                        [
                          "Menos: donativos consignados aos botes",
                          euros(a.donativos),
                        ] as LinhaDaPonte,
                      ]
                    : []),
                  [
                    "Autofinanciamento do clube na conservação dos botes",
                    euros(a.meiosProprios),
                    "soma",
                  ],
                  [
                    "Resultado líquido do período: resultado corrente menos autofinanciamento",
                    euros(a.resultado),
                    "total",
                  ],
                ]}
              />
              <Nota>
                A atividade corrente financia a parte da conservação dos botes
                que os subsídios, o seguro e os donativos não cobrem.
              </Nota>
            </Recolhido>

            <Recolhido titulo="Reconciliação entre a caixa e o resultado">
              <Ponte
                linhas={[
                  [`Recebido em ${ano}`, euros(a.recebido)],
                  [
                    `Mais: faturado ou devido ao clube em ${ano}, ainda por receber`,
                    euros(a.aReceber),
                  ],
                  [
                    `Mais: subsídio recebido em anos anteriores, para gastos de ${ano}`,
                    euros(a.deAntes),
                  ],
                  [
                    `Menos: subsídio recebido em ${ano}, para gastos de anos seguintes`,
                    euros(a.paraDepois),
                  ],
                  ["Mais: juros dos depósitos", euros(a.juros)],
                  [`Rendimentos de ${ano}`, euros(a.rendimentos), "soma"],
                  [
                    `Pago em ${ano}, sem as contas de ${ano - 1}`,
                    euros(a.pagoDoAno),
                  ],
                  [
                    "Mais: faturado ao clube ou devido, ainda por pagar",
                    euros(a.aPagar),
                  ],
                  [`Gastos de ${ano}`, euros(a.gastos), "soma"],
                  [
                    "Resultado líquido do período: rendimentos menos gastos",
                    euros(a.resultado),
                    "total",
                  ],
                ]}
              />
              <Nota>
                Ficam de fora {euros(a.doAnoAnterior)} de contas de {ano - 1}{" "}
                pagas este ano.
              </Nota>
            </Recolhido>
          </div>

          <Recolhido
            id="balanco"
            titulo={`Balanço ${caixa.data ? `em ${formatarData(caixa.data)}` : `de ${ano}`}${provisorio ? " (provisório)" : ""}`}
            valor={euros(a.ativo)}
          >
            <p className="rotulo mt-6">Ativo</p>
            <Ponte
              junto
              linhas={[
                [
                  "Bens do património histórico e cultural e ativos fixos tangíveis",
                  "por inventariar",
                ],
                ...creditos(contas.compromissos).map(linhaDoBalanco),
                ...contas.dinheiro.map(
                  (d): LinhaDaPonte => [
                    `Caixa e depósitos bancários: ${minuscula(d.onde)}`,
                    euros(d.fim),
                  ],
                ),
                ["Total do ativo", euros(a.ativo), "soma"],
              ]}
            />
            <p className="rotulo mt-8">Fundos patrimoniais</p>
            <Ponte
              junto
              linhas={[
                [
                  "Fundos e resultados transitados, a 1 de janeiro",
                  euros(a.fundosNoInicio),
                ],
                ...(a.acerto !== 0
                  ? [
                      [
                        "Ajustamento de saldos iniciais, por confirmar",
                        euros(a.acerto),
                      ] as LinhaDaPonte,
                    ]
                  : []),
                ["Resultado líquido do período", euros(a.resultado)],
                ["Total dos fundos patrimoniais", euros(a.fundos), "soma"],
              ]}
            />
            <p className="rotulo mt-8">Passivo</p>
            <Ponte
              junto
              linhas={[
                ...aPagar.antes.map(linhaDoBalanco),
                ...contas.apoios
                  .filter((x) => x.recebido > 0 && x.porJustificar > 0)
                  .map(
                    (x): LinhaDaPonte => [
                      `Diferimentos: subsídio recebido por reconhecer, ${x.apoio}`,
                      euros(x.porJustificar),
                    ],
                  ),
                ...aPagar.depois.map(linhaDoBalanco),
                ["Total do passivo", euros(a.passivo), "soma"],
                [
                  "Total dos fundos patrimoniais e do passivo",
                  euros(a.ativo),
                  "total",
                ],
              ]}
            />
            <Nota>
              Os subsídios recebidos e ainda por aplicar ficam em diferimentos
              até a obra ser feita. Os botes, as velas e o equipamento estão por
              inventariar e por isso não têm valor no ativo.
              {a.acerto !== 0 &&
                " O ajustamento de saldos iniciais confirma-se com os extratos do ano anterior; se forem juros, passa a rendimento do período."}
            </Nota>
          </Recolhido>

          {osIndicadores.length > 0 && (
            <Recolhido id="indicadores" titulo="Indicadores">
              <dl className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
                {osIndicadores.map(([rotulo, valor, conta]) => (
                  <div key={rotulo}>
                    <dt className="text-[0.875rem] leading-snug text-tinta-500">
                      {rotulo}
                    </dt>
                    <dd className="mt-1 text-xl font-medium tracking-tight whitespace-nowrap tabular-nums">
                      {valor}
                    </dd>
                    <dd className="mt-1 text-[0.8125rem] leading-snug text-tinta-500">
                      {conta}
                    </dd>
                  </div>
                ))}
              </dl>
            </Recolhido>
          )}
        </div>
      </Bloco>

      {/* Recebimentos e pagamentos, à parte */}
      <Bloco
        id="caixa"
        titulo="Recebimentos e pagamentos: o regime de caixa"
        texto={`Só o dinheiro que entrou e saiu. Não é o resultado do ano: aqui entram contas de ${ano - 1} pagas em ${ano} e fica de fora o que falta receber e pagar.`}
      >
        <div>
          <div className="max-w-xl">
            <Subtitulo>Mapa de recebimentos e pagamentos</Subtitulo>
            <Ponte
              linhas={[
                [
                  "Saldo do ano anterior: caixa e depósitos a 1 de janeiro",
                  euros(caixa.inicio),
                ],
                ["Mais: recebimentos do período", euros(caixa.recebido)],
                ["Menos: pagamentos do período", euros(caixa.pago)],
                ...(caixa.outros !== 0
                  ? [
                      [
                        "Mais: juros e ajustamentos, que não passam pelo livro",
                        euros(caixa.outros),
                      ] as LinhaDaPonte,
                    ]
                  : []),
                [
                  `Saldo para o período seguinte: caixa e depósitos, ${naData}`,
                  euros(caixa.fim),
                  "total",
                ],
              ]}
            />
          </div>

          <div className="mt-12">
            {/* Sem a nota de cada conta: é de trabalho interno (contagens,
                quem contou), não é para publicar. */}
            <Subtitulo>Caixa e depósitos bancários, conta a conta</Subtitulo>
            <Tabela
              legenda="Caixa e depósitos bancários do clube"
              colunas={["Onde", "A 1 de janeiro", "Saldo", "Em"]}
              numericas={[1, 2]}
              semQuebra={[3]}
              linhas={contas.dinheiro.map((d) => ({
                chave: d.id,
                celulas: [d.onde, euros(d.inicio), euros(d.fim), dia(d.data)],
              }))}
            />
          </div>
        </div>
      </Bloco>

      {/* O livro de despesas */}
      <Bloco
        id="livro"
        titulo="Livro de despesas"
        texto={`Todos os pagamentos do ano, um por linha, com o que se comprou e a quem.${
          caixa.comPdf > 0
            ? ` Na coluna Documento, as faturas e os recibos sublinhados abrem o seu PDF: ${caixa.comPdf} dos ${plural(caixa.pagamentos, "pagamento tem", "pagamentos têm")} pelo menos um.`
            : ""
        }`}
      >
        <Livro
          movimentos={contas.movimentos}
          finalidades={finalidades.map((g) => g.nome)}
          atividades={atividades
            .filter((x) => x.despesa > 0)
            .map((x) => x.nome)}
          filtro={filtro}
          filtrar={setFiltro}
        />
      </Bloco>

      <Recolhido
        titulo="Como ler estes números"
        className="mt-12 border-t border-tinta-200 pt-5"
      >
        <ul className="mt-5 max-w-3xl list-disc space-y-2 pl-5 text-[0.9375rem] leading-relaxed text-tinta-700">
          <li>
            Resultado líquido do período: rendimentos menos gastos do ano, pelo
            que foi faturado ou é devido, mesmo que ainda não tenha sido
            recebido ou pago. Um subsídio é reconhecido no período do gasto que
            financia.
          </li>
          <li>
            Conservação e reparação dos botes: é um gasto do período, não um
            ativo. Só passa a ativo o que for registado no inventário.
          </li>
          <li>
            Resultado da atividade corrente: o resultado antes da conservação
            dos botes e do seu financiamento. Autofinanciamento: a parte da
            conservação que o clube paga com o resultado da atividade corrente.
          </li>
          <li>
            Balanço: o ativo é o que o clube tem, o passivo é o que deve e os
            fundos patrimoniais são a diferença. Diferimentos: subsídios já
            recebidos para obras ainda por fazer.
          </li>
          <li>
            Recebimentos e pagamentos: só o dinheiro que entrou e saiu das
            contas no banco e do numerário. Tem de fechar com o banco.
          </li>
          <li>
            Documentado: há documento de suporte arquivado e ligado ao
            pagamento. Quase sempre é fatura ou recibo; em alguns casos é outro
            documento, como o extrato, o talão do banco ou uma declaração.
          </li>
          <li>
            Documentado em parte: as faturas ligadas somam menos do que o
            pagamento.
          </li>
          <li>
            As empresas e as entidades aparecem pelo nome; as pessoas, como
            &quot;Fornecedor em nome individual&quot;. O NIF, o IBAN e a morada
            nunca são publicados.
          </li>
          <li>
            As contas de um ano são provisórias até a Assembleia Geral as
            aprovar.
          </li>
        </ul>
      </Recolhido>
    </div>
  );
}

/** Um pormenor que fica fechado até o visitante o querer ver. */
function Recolhido({
  id,
  titulo,
  valor,
  className = "border-b border-tinta-200",
  children,
}: {
  id?: string;
  titulo: string;
  /** Um total, à direita, para se ler sem abrir. */
  valor?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <details id={id} className={`group scroll-mt-36 ${className}`}>
      <summary className="flex cursor-pointer list-none items-baseline gap-2 py-3.5 text-[1.0625rem] text-tinta-900 hover:text-tinta-950 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="inline-block text-tinta-400 transition-transform group-open:rotate-90"
        >
          ▸
        </span>
        <span className="min-w-0 flex-1 leading-snug">{titulo}</span>
        {valor && (
          <span className="whitespace-nowrap text-tinta-700 tabular-nums">
            {valor}
          </span>
        )}
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}

function Bloco({
  id,
  titulo,
  texto,
  children,
}: {
  id: string;
  titulo: string;
  texto: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="mt-12 scroll-mt-36 border-t border-tinta-200 pt-10 first-of-type:border-t-0"
    >
      <h3 id={`${id}-titulo`} className="text-2xl sm:text-[1.75rem]">
        {titulo}
      </h3>
      <p className="mt-4 max-w-3xl leading-relaxed text-tinta-700">{texto}</p>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Legenda({ cor, children }: { cor: string; children: ReactNode }) {
  return (
    <li className="flex items-center gap-2">
      <span aria-hidden="true" className={`size-2.5 rounded-[3px] ${cor}`} />
      {children}
    </li>
  );
}

type LinhaDaPonte = [rotulo: string, valor: string, tipo?: "soma" | "total"];

/** Uma conta de somar e subtrair, linha a linha, até ao total. */
function Ponte({
  linhas,
  junto = false,
}: {
  linhas: LinhaDaPonte[];
  /** Por baixo de um rótulo de grupo, com menos espaço por cima. */
  junto?: boolean;
}) {
  return (
    <dl className={junto ? "mt-2" : "mt-5"}>
      {linhas.map(([rotulo, valor, tipo], i) => (
        <div
          key={`${i}-${rotulo}`}
          className={`flex items-baseline justify-between gap-6 py-2.5 ${
            tipo === "total"
              ? "font-medium text-tinta-950"
              : tipo === "soma"
                ? "border-b-2 border-tinta-300 font-medium text-tinta-950"
                : "border-b border-tinta-200 text-tinta-700"
          }`}
        >
          <dt className="text-[0.9375rem] leading-snug">{rotulo}</dt>
          <dd className="text-[0.9375rem] whitespace-nowrap tabular-nums">
            {valor}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Uma linha que abre: Rendimentos, uma linha do modelo ou uma parcela. */
function Abre({
  nivel,
  rotulo,
  valor,
  children,
}: {
  nivel: 1 | 2 | 3;
  rotulo: string;
  valor: string;
  children: ReactNode;
}) {
  return (
    <details
      className={`[&[open]>summary_.seta]:rotate-90 ${nivel > 1 ? "ml-5" : ""}`}
    >
      <summary
        className={`flex cursor-pointer list-none items-baseline justify-between gap-6 border-b border-tinta-200 py-2.5 hover:bg-tinta-50 [&::-webkit-details-marker]:hidden ${
          nivel === 1
            ? "font-medium text-tinta-950"
            : nivel === 2
              ? "text-[0.9375rem] text-tinta-700"
              : "text-[0.875rem] text-tinta-700"
        }`}
      >
        <span className="flex items-baseline leading-snug">
          <span
            aria-hidden="true"
            className="seta mr-2 inline-block text-tinta-400 transition-transform"
          >
            ▸
          </span>
          <span>{rotulo}</span>
        </span>
        <span className="whitespace-nowrap tabular-nums">{valor}</span>
      </summary>
      {children}
    </details>
  );
}

/** Uma linha que não abre: o fim de um ramo. */
function Folha({
  rotulo,
  valor,
  apagada = false,
}: {
  rotulo: string;
  valor: string;
  /** Um movimento, por baixo de uma parcela: mais pequeno e mais claro. */
  apagada?: boolean;
}) {
  return (
    <p
      className={`ml-5 flex items-baseline justify-between gap-6 border-b border-tinta-200 py-2 pl-5 ${
        apagada
          ? "text-[0.8125rem] text-tinta-500"
          : "text-[0.875rem] text-tinta-700"
      }`}
    >
      <span className="leading-snug">{rotulo}</span>
      <span className="whitespace-nowrap tabular-nums">{valor}</span>
    </p>
  );
}

const nomeDaParcela = (p: Parcela) =>
  p.contagem > 0
    ? `${p.nome} · ${
        p.unidade === "obra"
          ? plural(p.contagem, "obra", "obras")
          : plural(p.contagem, "movimento", "movimentos")
      }`
    : p.nome;

/**
 * A demonstração dos resultados em três níveis, fechada à partida: os
 * rendimentos e os gastos, as linhas do modelo, as parcelas e, por baixo de
 * cada parcela, os movimentos do livro ou as obras.
 */
function Resultados({
  detalhe,
  liquido,
  resultado,
}: {
  detalhe: DetalheDosResultados;
  liquido: string;
  resultado: number;
}) {
  const lado = (nome: string, l: DetalheDosResultados["rendimentos"]) => (
    <Abre nivel={1} rotulo={nome} valor={euros(l.centimos)}>
      {l.linhas.map((linha) =>
        linha.parcelas.length === 0 ? (
          <Folha
            key={linha.chave}
            rotulo={linha.nome}
            valor={euros(linha.centimos)}
          />
        ) : (
          <Abre
            key={linha.chave}
            nivel={2}
            rotulo={linha.nome}
            valor={euros(linha.centimos)}
          >
            {linha.parcelas.map((p, i) =>
              p.pormenor.length === 0 ? (
                <Folha
                  key={`${i}-${p.nome}`}
                  rotulo={nomeDaParcela(p)}
                  valor={euros(p.centimos)}
                />
              ) : (
                <Abre
                  key={`${i}-${p.nome}`}
                  nivel={3}
                  rotulo={nomeDaParcela(p)}
                  valor={euros(p.centimos)}
                >
                  {p.pormenor.map((x, n) => (
                    <Folha
                      key={n}
                      apagada
                      rotulo={[dia(x.data), x.descricao, x.quem]
                        .filter(Boolean)
                        .join(" · ")}
                      valor={euros(x.centimos)}
                    />
                  ))}
                </Abre>
              ),
            )}
          </Abre>
        ),
      )}
    </Abre>
  );
  return (
    <div className="mt-5">
      {lado("Rendimentos", detalhe.rendimentos)}
      {lado("Gastos", detalhe.gastos)}
      <p className="flex items-baseline justify-between gap-6 py-2.5 font-medium text-tinta-950">
        <span className="text-[0.9375rem] leading-snug">{liquido}</span>
        <span className="text-[0.9375rem] whitespace-nowrap tabular-nums">
          {euros(resultado)}
        </span>
      </p>
    </div>
  );
}

function CabecalhoDaBarra({ nome, valor }: { nome: string; valor: string }) {
  return (
    <span className="flex items-baseline justify-between gap-4 text-[0.9375rem]">
      <span className="leading-snug text-tinta-900">{nome}</span>
      <span className="whitespace-nowrap text-tinta-700 tabular-nums">
        {valor}
      </span>
    </span>
  );
}

/** Uma barra de uma ou mais partes; `largura` de 0 a 1, da coluna toda. */
function Barra({
  partes,
  largura,
}: {
  partes: [centimos: number, cor: string][];
  largura: number;
}) {
  const visiveis = partes.filter(([c]) => c > 0);
  return (
    <span
      aria-hidden="true"
      className="mt-1.5 flex h-3 gap-0.5"
      style={{ width: `${Math.max(largura * 100, 1)}%` }}
    >
      {visiveis.map(([centimos, cor], i) => (
        <span
          key={cor}
          className={`h-full min-w-0.5 ${cor} ${
            i === visiveis.length - 1 ? "rounded-r-[4px]" : ""
          }`}
          style={{ flexGrow: centimos, flexBasis: 0 }}
        />
      ))}
    </span>
  );
}

type Fatia = {
  nome: string;
  centimos: number;
  /** Uma linha pequena por baixo do nome. */
  pormenor?: string;
  /** Com ela, a linha da legenda é um botão. */
  escolher?: () => void;
};

/**
 * Seis cores do site, distintas entre si nos dois temas. A sexta é sempre a
 * das "Outras", quando há mais fatias do que cores.
 */
const CORES = [
  "var(--color-receita)",
  "var(--color-despesa)",
  "var(--color-alerta-600)",
  "var(--color-mar-700)",
  "var(--color-alerta-300)",
  "var(--color-tinta-400)",
];

/** Abaixo de 1 %, uma casa decimal: 0,4 % não pode aparecer como 0 %. */
const parte = (c: number, total: number) =>
  (c / total < 0.01 ? percentagemFina : percentagem).format(c / total);

/**
 * Um gráfico circular com a legenda ao lado: cada fatia é uma parte do
 * total, da maior para a menor. Com mais de seis, as cinco maiores têm a sua
 * cor e as restantes juntam-se em "Outras", que abre para as mostrar uma a
 * uma. Cada linha da legenda tem o valor e a percentagem: a cor nunca diz
 * nada sozinha.
 */
function Circular({
  itens,
  centro,
  outras,
}: {
  itens: Fatia[];
  /** A palavra por baixo do total, no meio do círculo. */
  centro: string;
  /** Como se chama o grupo das mais pequenas: "Outras origens". */
  outras: string;
}) {
  const visiveis = itens.filter((x) => x.centimos > 0);
  const total = visiveis.reduce((t, x) => t + x.centimos, 0);
  if (total === 0)
    return <p className="mt-5 text-tinta-500">Sem movimentos.</p>;

  const MAX = CORES.length;
  const principais =
    visiveis.length <= MAX ? visiveis : visiveis.slice(0, MAX - 1);
  const resto = visiveis.length <= MAX ? [] : visiveis.slice(MAX - 1);
  const somaDoResto = resto.reduce((t, x) => t + x.centimos, 0);
  const fatias = [
    ...principais.map((x) => x.centimos),
    ...(resto.length > 0 ? [somaDoResto] : []),
  ];

  const R = 48;
  const C = 2 * Math.PI * R;
  const folga = fatias.length > 1 ? 1.2 : 0;
  const comprimentos = fatias.map((c) => (c / total) * C);
  const inicios = comprimentos.map((_, i) =>
    comprimentos.slice(0, i).reduce((t, c) => t + c, 0),
  );

  const linha = (x: Fatia, cor: string | null) => {
    const conteudo = (
      <>
        <span className="flex items-baseline gap-2 text-[0.9375rem]">
          <span
            aria-hidden="true"
            className="size-2.5 shrink-0 rounded-[3px]"
            style={{ background: cor ?? "transparent" }}
          />
          <span className="min-w-0 flex-1 leading-snug text-tinta-900">
            {x.nome}
          </span>
          <span className="whitespace-nowrap text-tinta-700 tabular-nums">
            {euros(x.centimos)}
          </span>
          <span className="w-12 shrink-0 text-right text-[0.8125rem] whitespace-nowrap text-tinta-500 tabular-nums">
            {parte(x.centimos, total)}
          </span>
        </span>
        {x.pormenor && (
          <span className="mt-0.5 block pl-[1.125rem] text-[0.8125rem] text-tinta-500">
            {x.pormenor}
          </span>
        )}
      </>
    );
    return (
      <li key={x.nome} className="border-b border-tinta-200 last:border-b-0">
        {x.escolher ? (
          <button
            type="button"
            onClick={x.escolher}
            aria-label={`${x.nome}: ${euros(x.centimos)}, ${parte(x.centimos, total)}. Ver os pagamentos no livro.`}
            className="block w-full rounded-md py-2 text-left outline-none hover:bg-tinta-50 focus-visible:ring-2 focus-visible:ring-tinta-950"
          >
            {conteudo}
          </button>
        ) : (
          <div className="py-2">{conteudo}</div>
        )}
      </li>
    );
  };

  return (
    <div className="mt-5 grid items-start gap-6 sm:grid-cols-[10rem_minmax(0,1fr)]">
      <div className="relative mx-auto w-40 sm:mx-0">
        <svg viewBox="0 0 120 120" aria-hidden="true" className="block w-full">
          <g transform="rotate(-90 60 60)">
            {fatias.map((c, i) => (
              <circle
                key={i}
                cx="60"
                cy="60"
                r={R}
                fill="none"
                stroke={CORES[i]}
                strokeWidth="18"
                strokeDasharray={`${Math.max(comprimentos[i] - folga, 0.5)} ${C}`}
                strokeDashoffset={-inicios[i]}
              />
            ))}
          </g>
        </svg>
        <p className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[0.875rem] font-medium tabular-nums">
            {euros(total)}
          </span>
          <span className="text-[0.75rem] text-tinta-500">{centro}</span>
        </p>
      </div>
      <div className="min-w-0">
        <ul>{principais.map((x, i) => linha(x, CORES[i]))}</ul>
        {resto.length > 0 && (
          <details className="group border-t border-tinta-200">
            <summary className="flex cursor-pointer list-none items-baseline gap-2 py-2 text-[0.9375rem] [&::-webkit-details-marker]:hidden">
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-[3px]"
                style={{ background: CORES[MAX - 1] }}
              />
              <span className="min-w-0 flex-1 leading-snug text-tinta-900">
                {outras} ({resto.length})
                <span
                  aria-hidden="true"
                  className="ml-2 inline-block text-tinta-400 transition-transform group-open:rotate-90"
                >
                  ▸
                </span>
              </span>
              <span className="whitespace-nowrap text-tinta-700 tabular-nums">
                {euros(somaDoResto)}
              </span>
              <span className="w-12 shrink-0 text-right text-[0.8125rem] whitespace-nowrap text-tinta-500 tabular-nums">
                {parte(somaDoResto, total)}
              </span>
            </summary>
            <ul className="pl-[1.125rem]">
              {resto.map((x) => linha(x, null))}
            </ul>
          </details>
        )}
      </div>
    </div>
  );
}

const classeDoBotao =
  "-mx-2 block w-[calc(100%+1rem)] rounded-md px-2 py-2 text-left outline-none hover:bg-tinta-50 focus-visible:ring-2 focus-visible:ring-tinta-950";

/** A despesa por finalidade; cada barra leva ao livro, já filtrado. */
function ListaDeFinalidades({
  grupos,
  escolher,
  total,
}: {
  grupos: Grupo[];
  escolher: (g: Grupo) => void;
  /** Com um total, a legenda de cada barra diz a parte que lhe cabe. */
  total?: number;
}) {
  const maior = grupos[0]?.despesa || 1;
  if (grupos.length === 0)
    return <p className="mt-5 text-tinta-500">Sem pagamentos.</p>;
  return (
    <ul className="mt-3">
      {grupos.map((g) => (
        <li key={g.nome}>
          <button
            type="button"
            onClick={() => escolher(g)}
            aria-label={`${g.nome}: ${euros(g.despesa)}, dos quais ${euros(g.documentado)} com documento. Ver os pagamentos no livro.`}
            className={classeDoBotao}
          >
            <CabecalhoDaBarra nome={g.nome} valor={euros(g.despesa)} />
            <Barra
              partes={[
                [g.documentado, "bg-despesa"],
                [g.despesa - g.documentado, "bg-tinta-300"],
              ]}
              largura={g.despesa / maior}
            />
            <span className="mt-1.5 block text-[0.8125rem] text-tinta-500">
              {total
                ? `${percentagem.format(g.despesa / total)} da despesa da atividade`
                : `${percentagem.format(g.despesa > 0 ? g.documentado / g.despesa : 0)} com documento`}
              {" · "}
              {plural(g.pagamentos, "pagamento", "pagamentos")}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function Atividades({
  contas,
  escolhida,
  escolher,
  verNoLivro,
}: {
  contas: ContasEmPormenor;
  escolhida: string;
  escolher: (nome: string) => void;
  verNoLivro: (f: Partial<FiltroDoLivro>) => void;
}) {
  const atividades = porAtividade(contas.movimentos);
  const atual = atividades.find((x) => x.nome === escolhida) ?? atividades[0];
  if (!atual) return <p className="text-tinta-500">Sem movimentos.</p>;

  const maior = Math.max(
    ...atividades.map((x) => Math.max(x.receita, x.despesa)),
    1,
  );
  const gastos = porFinalidade(
    contas.movimentos.filter(
      (m) => (m.atividade || POR_CLASSIFICAR) === atual.nome,
    ),
  );

  const pormenor =
    gastos.length > 0 ? (
      <>
        <p className="rotulo mt-4">Despesa por finalidade</p>
        <ListaDeFinalidades
          grupos={gastos}
          total={atual.despesa}
          escolher={(g) =>
            verNoLivro({ finalidade: g.nome, atividade: atual.nome })
          }
        />
      </>
    ) : (
      <p className="mt-4 text-tinta-500">Sem despesa nesta atividade.</p>
    );

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <Subtitulo>Saldo de cada atividade</Subtitulo>
        <ul className="mt-3">
          {atividades.map((x) => (
            <li key={x.nome} className="border-b border-tinta-200">
              <button
                type="button"
                aria-pressed={x.nome === atual.nome}
                onClick={() => escolher(x.nome === escolhida ? "" : x.nome)}
                className={`${classeDoBotao} ${
                  x.nome === atual.nome ? "bg-tinta-100" : ""
                }`}
              >
                <CabecalhoDaBarra
                  nome={x.nome}
                  valor={`${x.resultado > 0 ? "+" : ""}${euros(x.resultado)}`}
                />
                {x.receita > 0 && (
                  <Barra
                    partes={[[x.receita, "bg-receita"]]}
                    largura={x.receita / maior}
                  />
                )}
                {x.despesa > 0 && (
                  <Barra
                    partes={[[x.despesa, "bg-despesa"]]}
                    largura={x.despesa / maior}
                  />
                )}
                <span className="mt-1.5 block text-[0.8125rem] text-tinta-500">
                  Receita {euros(x.receita)} · despesa {euros(x.despesa)}
                </span>
              </button>
              {/* No telemóvel o pormenor abre por baixo da linha tocada; no
                  computador fica na coluna ao lado. */}
              {x.nome === escolhida && (
                <div className="pb-4 pl-3 lg:hidden">{pormenor}</div>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="hidden lg:block">
        <Subtitulo>{atual.nome}</Subtitulo>
        {pormenor}
      </div>
    </div>
  );
}

const classeDoCampo =
  "min-h-11 max-w-full rounded-lg border border-tinta-300 bg-papel px-3 text-[0.9375rem] text-tinta-950";

function Livro({
  movimentos,
  finalidades,
  atividades,
  filtro,
  filtrar,
}: {
  movimentos: Movimento[];
  finalidades: string[];
  atividades: string[];
  filtro: FiltroDoLivro;
  filtrar: (f: FiltroDoLivro) => void;
}) {
  const linhas = filtrarLivro(movimentos, filtro);
  const soma = linhas.reduce((t, m) => t + m.centimos, 0);
  // O estado só se mostra se houver mais do que um: 99 linhas a dizer
  // "Documentado" não dizem nada.
  const estados = [
    "Documentado",
    "Documentado em parte",
    "Documento em falta",
  ].filter((e) => movimentos.some((m) => m.estado === e));
  const comEstado = estados.length > 1;
  const filtrado = Object.values(filtro).some(Boolean);

  const escolha = (
    campo: keyof FiltroDoLivro,
    rotulo: string,
    todos: string,
    opcoes: string[],
  ) => (
    <select
      aria-label={rotulo}
      value={filtro[campo]}
      onChange={(e) => filtrar({ ...filtro, [campo]: e.target.value })}
      className={classeDoCampo}
    >
      <option value="">{todos}</option>
      {opcoes.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {escolha(
          "finalidade",
          "Para que serviu",
          "Todas as finalidades",
          finalidades,
        )}
        {escolha("atividade", "Atividade", "Todas as atividades", atividades)}
        {comEstado &&
          escolha("estado", "Estado do documento", "Todos os estados", estados)}
        <input
          type="search"
          aria-label="Procurar no livro"
          placeholder="Procurar no livro"
          value={filtro.busca}
          onChange={(e) => filtrar({ ...filtro, busca: e.target.value })}
          className={`${classeDoCampo} min-w-[12rem] flex-1 sm:flex-none`}
        />
        {filtrado && (
          <button
            type="button"
            onClick={() => filtrar(SEM_FILTRO)}
            className="min-h-11 px-2 text-[0.9375rem] text-tinta-700 underline decoration-tinta-300 underline-offset-4 hover:text-tinta-950 hover:decoration-tinta-950"
          >
            Limpar filtros
          </button>
        )}
      </div>

      <p
        aria-live="polite"
        className="mt-4 text-[0.9375rem] text-tinta-700 tabular-nums"
      >
        {plural(linhas.length, "pagamento", "pagamentos")} nesta seleção, que{" "}
        {linhas.length === 1 ? "soma" : "somam"} {euros(soma)}.
      </p>

      {/* "relative": o texto só para leitores de ecrã das ligações fica preso
          a esta caixa; sem isso, alargava a página nos ecrãs estreitos. */}
      <div
        tabIndex={0}
        role="region"
        aria-label="Livro de despesas"
        className="relative mt-5 max-h-[34rem] overflow-auto rounded-xl border border-tinta-200"
      >
        <table className="w-full border-collapse sm:min-w-[52rem] text-left text-[0.875rem]">
          <caption className="sr-only">Livro de despesas</caption>
          <thead>
            <tr>
              {[
                "Data",
                "Para quê",
                "A quem",
                "Atividade",
                "Valor",
                ...(comEstado ? ["Estado"] : []),
                "Documento",
              ].map((c) => (
                <th
                  key={c}
                  scope="col"
                  className={`sticky top-0 border-b border-tinta-300 bg-papel px-3 py-2.5 font-normal whitespace-nowrap text-tinta-500 ${
                    c === "Valor" ? "text-right" : ""
                  } ${
                    ["Data", "Para quê", "Valor"].includes(c)
                      ? ""
                      : "hidden sm:table-cell"
                  }`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {linhas.map((m) => (
              <tr key={m.id} className="border-b border-tinta-200 align-top">
                <td className="px-2 py-2.5 whitespace-nowrap tabular-nums sm:px-3">
                  {dia(m.data)}
                </td>
                <td className="px-2 py-2.5 [overflow-wrap:anywhere] text-tinta-900 sm:px-3 sm:[overflow-wrap:normal]">
                  {m.descricao}
                  {/* No telemóvel, quem e o documento vão por baixo. */}
                  <span className="mt-1 block text-[0.8125rem] text-tinta-500 sm:hidden">
                    {m.quem}
                    {comEstado && ` · ${m.estado}`}
                    <span className="block [overflow-wrap:anywhere]">
                      <Documentos movimento={m} />
                    </span>
                  </span>
                </td>
                <td className="hidden px-3 py-2.5 sm:table-cell">{m.quem}</td>
                <td className="hidden px-3 py-2.5 text-tinta-700 sm:table-cell">
                  {m.atividade || POR_CLASSIFICAR}
                </td>
                <td className="px-2 py-2.5 text-right whitespace-nowrap tabular-nums sm:px-3">
                  {euros(m.centimos)}
                </td>
                {comEstado && (
                  <td className="hidden px-3 py-2.5 whitespace-nowrap sm:table-cell">
                    <span
                      aria-hidden="true"
                      className={`mr-2 inline-block size-2 rounded-full ${
                        corDoEstado[m.estado] ?? "bg-tinta-300"
                      }`}
                    />
                    {m.estado}
                  </td>
                )}
                <td className="hidden px-3 py-2.5 text-tinta-700 sm:table-cell">
                  <Documentos movimento={m} />
                </td>
              </tr>
            ))}
            {linhas.length === 0 && (
              <tr>
                <td colSpan={7} className="px-3 py-6 text-tinta-500">
                  Nenhum pagamento com estes filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Abre o PDF de uma fatura ou recibo, noutro separador. */
function Comprovativo({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-tinta-300 underline-offset-4 hover:text-tinta-950 hover:decoration-tinta-950"
    >
      {children}
      <span className="sr-only"> (PDF)</span>
    </a>
  );
}

/**
 * Os documentos de um pagamento: cada referência abre o seu PDF, e o talão
 * de pagamento tem a sua ligação. Se as ligações não forem tantas como as
 * referências, não se sabe qual é de qual: as referências ficam em texto e
 * os PDF vêm a seguir, numerados, para nenhum abrir o documento errado.
 */
function Documentos({ movimento: m }: { movimento: Movimento }) {
  const referencias = m.documento.split(" + ").filter(Boolean);
  const aPar = m.pdfs.length === referencias.length;
  // Uma ligação vazia é de um documento que não é público: fica em texto.
  const soltos = aPar ? [] : m.pdfs.filter(Boolean);
  const partes: ReactNode[] = [
    ...referencias.map((nome, i) =>
      aPar && m.pdfs[i] ? (
        <Comprovativo key={`d${i}`} href={m.pdfs[i]}>
          {nome}
        </Comprovativo>
      ) : (
        nome
      ),
    ),
    ...soltos.map((pdf, i) => (
      <Comprovativo key={`p${i}`} href={pdf}>
        {soltos.length > 1 ? `PDF ${i + 1}` : "PDF"}
      </Comprovativo>
    )),
  ];
  const taloes = m.pdfsDoTalao.map((pdf, i) => (
    <Comprovativo key={`t${i}`} href={pdf}>
      {m.pdfsDoTalao.length > 1 ? `Talão ${i + 1}` : "Talão de pagamento"}
    </Comprovativo>
  ));

  if (partes.length === 0 && taloes.length === 0)
    return m.talao ? "Talão de pagamento" : "";

  return (
    <>
      {partes.map((parte, i) => (
        <span key={`d${i}`}>
          {i > 0 && " + "}
          {parte}
        </span>
      ))}
      {taloes.map((talao, i) => (
        <span key={`t${i}`}>
          {(partes.length > 0 || i > 0) && " · "}
          {talao}
        </span>
      ))}
    </>
  );
}

function Tabela({
  legenda,
  colunas,
  numericas,
  semQuebra = [],
  linhas,
}: {
  legenda: string;
  colunas: string[];
  /** Os índices das colunas de valores, alinhadas à direita. */
  numericas: number[];
  /** Os índices das colunas curtas que não devem partir, como as datas. */
  semQuebra?: number[];
  linhas: { chave: string; celulas: string[] }[];
}) {
  const alinhar = (i: number) =>
    numericas.includes(i)
      ? "text-right whitespace-nowrap tabular-nums"
      : semQuebra.includes(i)
        ? "whitespace-nowrap tabular-nums"
        : "";
  return (
    <div className="mt-5 overflow-x-auto">
      <table className="w-full border-collapse text-left text-[0.8125rem] sm:text-[0.9375rem]">
        <caption className="sr-only">{legenda}</caption>
        <thead>
          <tr className="border-b border-tinta-950 text-[0.875rem] text-tinta-500">
            {colunas.map((c, i) => (
              <th
                key={`${i}-${c}`}
                scope="col"
                className={`py-2 pr-2 font-normal last:pr-0 sm:pr-4 ${alinhar(i)}`}
              >
                {c || <span className="sr-only">Sentido</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.map((l) => (
            <tr key={l.chave} className="border-b border-tinta-200 align-top">
              {l.celulas.map((c, i) => (
                <td
                  key={i}
                  className={`py-2.5 pr-2 last:pr-0 sm:pr-4 ${alinhar(i)} ${
                    i === 0 ? "text-tinta-900" : ""
                  }`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
