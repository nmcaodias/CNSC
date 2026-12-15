"use client";

/**
 * O painel das contas no Portal da transparência.
 *
 * Um ano de cada vez (o seletor fica por cima de tudo e muda tudo): os
 * totais, de onde veio o dinheiro, para onde foi e, com mais de um ano,
 * a evolução. Receitas a azul-escuro e despesas a azul-claro em todos os gráficos.
 * Cada barra tem o valor escrito, o pormenor ao passar o rato (ou com o
 * teclado) e cada gráfico tem a sua tabela.
 */

import { useId, useState } from "react";
import type { ContasDoAno, Estado } from "@/lib/contas";
import { formatarEuros } from "@/lib/format";

type Item = { categoria: string; centimos: number };

const notaDoEstado: Record<Estado, string> = {
  Aprovado: "Contas aprovadas em Assembleia Geral.",
  Provisório:
    "Contas provisórias: podem mudar até serem aprovadas em Assembleia Geral.",
  Orçamento:
    "Orçamento: o que o clube prevê receber e gastar, não o que já aconteceu.",
};

const eurosInteiros = new Intl.NumberFormat("pt-PT", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});
const compacto = new Intl.NumberFormat("pt-PT", {
  notation: "compact",
  maximumFractionDigits: 1,
});
const percentagem = new Intl.NumberFormat("pt-PT", {
  style: "percent",
  maximumFractionDigits: 0,
});

const euros = (c: number) => eurosInteiros.format(c / 100);
const soma = (itens: Item[]) => itens.reduce((t, i) => t + i.centimos, 0);

/** Os apoios públicos reconhecem-se pelo nome da categoria. */
const eApoio = (categoria: string) =>
  /apoio|subs[ií]dio|comparticipa|contrato|munic[ií]pio|c[aâ]mara|junta|\bdrac?\b|dire[cç][aã]o regional|governo/i.test(
    categoria,
  );

/** Mais de sete categorias: as mais pequenas juntam-se em "Outras". */
function dobrar(itens: Item[]): Item[] {
  if (itens.length <= 7) return itens;
  const resto = itens.slice(6);
  return [
    ...itens.slice(0, 6),
    { categoria: `Outras (${resto.length})`, centimos: soma(resto) },
  ];
}

/** Um passo redondo para o eixo: 1, 2 ou 5 vezes uma potência de 10. */
function passoRedondo(v: number): number {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  for (const m of [1, 2, 5, 10]) if (v <= m * p) return m * p;
  return 10 * p;
}

export function PainelContas({ anos }: { anos: ContasDoAno[] }) {
  const [anoEscolhido, setAnoEscolhido] = useState(anos[0].ano);
  const atual = anos.find((a) => a.ano === anoEscolhido) ?? anos[0];

  const totalReceitas = soma(atual.receitas);
  const totalDespesas = soma(atual.despesas);
  const saldo = totalReceitas - totalDespesas;
  const apoios = soma(atual.receitas.filter((r) => eApoio(r.categoria)));
  const maior = Math.max(
    ...atual.receitas.map((r) => r.centimos),
    ...atual.despesas.map((d) => d.centimos),
    1,
  );

  const totais = [
    { rotulo: "Receitas", valor: formatarEuros(totalReceitas) },
    { rotulo: "Despesas", valor: formatarEuros(totalDespesas) },
    {
      rotulo: saldo >= 0 ? "Saldo positivo" : "Saldo negativo",
      valor: `${saldo > 0 ? "+" : saldo < 0 ? "−" : ""}${formatarEuros(Math.abs(saldo))}`,
    },
    ...(apoios > 0 && totalReceitas > 0
      ? [
          {
            rotulo: `Apoios públicos, ${percentagem.format(apoios / totalReceitas)} das receitas`,
            valor: formatarEuros(apoios),
          },
        ]
      : []),
  ];

  return (
    <div>
      {/* Seletor do ano: por cima de tudo o que muda com ele */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        {anos.length > 1 && (
          <div
            role="radiogroup"
            aria-label="Ano"
            className="inline-flex rounded-full border border-tinta-200 p-1"
          >
            {anos.map((a) => (
              <button
                key={a.ano}
                type="button"
                role="radio"
                aria-checked={a.ano === atual.ano}
                onClick={() => setAnoEscolhido(a.ano)}
                className={`rounded-full px-4 py-1.5 text-[0.9375rem] tabular-nums transition-colors ${
                  a.ano === atual.ano
                    ? "bg-tinta-950 text-papel"
                    : "text-tinta-500 hover:text-tinta-950"
                }`}
              >
                {a.ano}
              </button>
            ))}
          </div>
        )}
        <p className="flex items-center gap-3 text-[0.9375rem] text-tinta-500">
          <span className="rounded-full border border-tinta-300 px-2.5 py-0.5 font-mono text-[0.75rem] tracking-wider text-tinta-900 uppercase">
            {atual.estado}
          </span>
          {notaDoEstado[atual.estado]}
        </p>
      </div>

      {atual.notas.length > 0 && (
        <div className="mt-6 max-w-3xl border-l-2 border-tinta-300 pl-4 text-[0.9375rem] leading-relaxed text-tinta-700">
          {atual.notas.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
      )}

      {/* Totais do ano */}
      <dl
        className={`mt-10 grid border-y border-tinta-200 sm:grid-cols-2 ${
          totais.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
        }`}
      >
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
            <dd className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
              {t.valor}
            </dd>
          </div>
        ))}
      </dl>

      {/* De onde vem e para onde vai, na mesma escala */}
      <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-16">
        <Barras
          titulo="De onde vem o dinheiro"
          tipo="receitas"
          itens={dobrar(atual.receitas)}
          total={totalReceitas}
          maior={maior}
        />
        <Barras
          titulo="Para onde vai"
          tipo="despesas"
          itens={dobrar(atual.despesas)}
          total={totalDespesas}
          maior={maior}
        />
      </div>
      <p className="mt-6 text-[0.875rem] text-tinta-500">
        As barras dos dois lados estão na mesma escala.
      </p>

      <details className="group mt-8 border-t border-tinta-200 pt-5">
        <summary className="cursor-pointer list-none text-[0.9375rem] text-tinta-700 hover:text-tinta-950">
          <span
            aria-hidden="true"
            className="mr-2 inline-block text-tinta-400 transition-transform group-open:rotate-90"
          >
            ▸
          </span>
          Ver as contas de {atual.ano} numa tabela
        </summary>
        <TabelaDoAno contas={atual} />
      </details>

      {anos.length > 1 && (
        <Evolucao
          anos={anos}
          escolhido={atual.ano}
          escolher={setAnoEscolhido}
        />
      )}
    </div>
  );
}

function Barras({
  titulo,
  tipo,
  itens,
  total,
  maior,
}: {
  titulo: string;
  tipo: "receitas" | "despesas";
  itens: Item[];
  total: number;
  maior: number;
}) {
  const [ativo, setAtivo] = useState<number | null>(null);
  const cor = tipo === "receitas" ? "bg-receita" : "bg-despesa";

  return (
    <figure>
      <figcaption className="flex items-center gap-2.5">
        <span aria-hidden="true" className={`size-2.5 rounded-[3px] ${cor}`} />
        <span className="text-lg font-medium tracking-tight">{titulo}</span>
      </figcaption>

      {itens.length === 0 ? (
        <p className="mt-5 text-tinta-500">Sem {tipo} registadas neste ano.</p>
      ) : (
        <ul className="mt-5 space-y-1">
          {itens.map((item, i) => {
            const parte = total > 0 ? item.centimos / total : 0;
            // Até 78% da largura: o resto fica para o valor à frente.
            const largura = Math.max((item.centimos / maior) * 78, 0.6);
            const descricao = `${item.categoria}: ${formatarEuros(item.centimos)}, ${percentagem.format(parte)} das ${tipo}`;
            return (
              <li
                key={item.categoria}
                tabIndex={0}
                aria-label={descricao}
                onPointerEnter={() => setAtivo(i)}
                onPointerLeave={() => setAtivo(null)}
                onFocus={() => setAtivo(i)}
                onBlur={() => setAtivo(null)}
                className="relative -mx-2 rounded-md px-2 py-2 outline-none focus-visible:ring-2 focus-visible:ring-tinta-950"
              >
                <span className="block text-[0.9375rem] leading-snug text-tinta-900">
                  {item.categoria}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1.5 flex items-center gap-2.5"
                >
                  <span
                    className={`h-3.5 shrink-0 rounded-r-[4px] transition-[filter] ${cor} ${
                      ativo === i ? "brightness-110 saturate-125" : ""
                    }`}
                    style={{ width: `${largura}%` }}
                  />
                  <span className="text-[0.875rem] whitespace-nowrap text-tinta-700 tabular-nums">
                    {euros(item.centimos)}
                  </span>
                </span>

                {ativo === i && (
                  <span
                    role="presentation"
                    // À direita do valor, na linha da barra; nas barras
                    // compridas, por cima da ponta, sem sair da coluna.
                    style={{
                      left: `min(calc(${largura}% + 5.5rem), calc(100% - 9rem))`,
                    }}
                    className="pointer-events-none absolute bottom-0 z-10 w-max rounded-lg border border-tinta-200 bg-papel px-3 py-2 shadow-lg"
                  >
                    <span className="block text-[0.9375rem] font-medium tabular-nums text-tinta-950">
                      {formatarEuros(item.centimos)}
                    </span>
                    <span className="block text-[0.8125rem] text-tinta-500">
                      {percentagem.format(parte)} das {tipo}
                    </span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </figure>
  );
}

function TabelaDoAno({ contas }: { contas: ContasDoAno }) {
  const grupos = [
    { tipo: "Receitas", itens: contas.receitas },
    { tipo: "Despesas", itens: contas.despesas },
  ];
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[28rem] border-collapse text-left text-[0.9375rem]">
        <caption className="sr-only">
          Contas de {contas.ano}, {contas.estado.toLowerCase()}
        </caption>
        <thead>
          <tr className="border-b border-tinta-950 text-[0.875rem] text-tinta-500">
            <th scope="col" className="py-2 pr-4 font-normal">
              Categoria
            </th>
            <th scope="col" className="py-2 pl-4 text-right font-normal">
              Valor
            </th>
            <th scope="col" className="py-2 pl-4 text-right font-normal">
              Parte
            </th>
          </tr>
        </thead>
        {grupos.map((g) => {
          const total = soma(g.itens);
          return (
            <tbody key={g.tipo}>
              <tr>
                <th
                  scope="colgroup"
                  colSpan={3}
                  className="rotulo pt-6 pb-2 text-left font-normal"
                >
                  {g.tipo}
                </th>
              </tr>
              {g.itens.map((i) => (
                <tr key={i.categoria} className="border-b border-tinta-200">
                  <td className="py-2.5 pr-4 text-tinta-900">{i.categoria}</td>
                  <td className="py-2.5 pl-4 text-right tabular-nums">
                    {formatarEuros(i.centimos)}
                  </td>
                  <td className="py-2.5 pl-4 text-right text-tinta-500 tabular-nums">
                    {total > 0 ? percentagem.format(i.centimos / total) : "—"}
                  </td>
                </tr>
              ))}
              <tr>
                <td className="py-2.5 pr-4 font-medium">Total</td>
                <td className="py-2.5 pl-4 text-right font-medium tabular-nums">
                  {formatarEuros(total)}
                </td>
                <td />
              </tr>
            </tbody>
          );
        })}
      </table>
    </div>
  );
}

/** Receitas e despesas lado a lado, um par de colunas por ano. */
function Evolucao({
  anos,
  escolhido,
  escolher,
}: {
  anos: ContasDoAno[];
  escolhido: number;
  escolher: (ano: number) => void;
}) {
  const [ativo, setAtivo] = useState<number | null>(null);
  const idTitulo = useId();
  const cronologicos = [...anos].sort((a, b) => a.ano - b.ano);
  const linhas = cronologicos.map((a) => ({
    ano: a.ano,
    estado: a.estado,
    receitas: soma(a.receitas),
    despesas: soma(a.despesas),
  }));
  // Eixo em euros, com quatro ou cinco marcas redondas.
  const maximo =
    Math.max(...linhas.flatMap((l) => [l.receitas, l.despesas])) / 100;
  const passo = passoRedondo(maximo / 4);
  const teto = passo * Math.max(1, Math.ceil(maximo / passo));
  const marcas = Array.from(
    { length: Math.round(teto / passo) + 1 },
    (_, i) => i * passo,
  );
  const altura = (centimos: number) => `${(centimos / 100 / teto) * 100}%`;

  return (
    <figure
      className="mt-16 border-t border-tinta-200 pt-12"
      aria-labelledby={idTitulo}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <figcaption
          id={idTitulo}
          className="text-lg font-medium tracking-tight"
        >
          Ano a ano
        </figcaption>
        <ul className="flex gap-5 text-[0.875rem] text-tinta-700">
          <li className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-[3px] bg-receita"
            />
            Receitas
          </li>
          <li className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-[3px] bg-despesa"
            />
            Despesas
          </li>
        </ul>
      </div>

      <div className="mt-8 grid grid-cols-[auto_1fr] gap-x-3">
        {/* Eixo dos valores */}
        <div className="relative h-56 w-14 text-right text-[0.75rem] text-tinta-500 tabular-nums">
          {marcas.map((m) => (
            <span
              key={m}
              className="absolute right-0 translate-y-1/2 whitespace-nowrap"
              style={{ bottom: `${(m / teto) * 100}%` }}
            >
              {compacto.format(m)} €
            </span>
          ))}
        </div>

        <div className="relative h-56">
          {marcas.map((m) => (
            <span
              key={m}
              aria-hidden="true"
              className={`absolute inset-x-0 h-px ${m === 0 ? "bg-tinta-300" : "bg-tinta-200"}`}
              style={{ bottom: `${(m / teto) * 100}%` }}
            />
          ))}

          <ul className="absolute inset-0 flex items-end justify-around">
            {linhas.map((l, i) => {
              const saldo = l.receitas - l.despesas;
              return (
                <li
                  key={l.ano}
                  className="relative flex h-full flex-1 justify-center"
                >
                  <button
                    type="button"
                    onClick={() => escolher(l.ano)}
                    onPointerEnter={() => setAtivo(i)}
                    onPointerLeave={() => setAtivo(null)}
                    onFocus={() => setAtivo(i)}
                    onBlur={() => setAtivo(null)}
                    aria-pressed={l.ano === escolhido}
                    aria-label={`${l.ano}: receitas ${formatarEuros(l.receitas)}, despesas ${formatarEuros(l.despesas)}. Mostrar este ano.`}
                    className={`flex h-full items-end gap-0.5 rounded-t-md px-3 outline-none focus-visible:ring-2 focus-visible:ring-tinta-950 ${
                      ativo === i ? "bg-tinta-100" : ""
                    }`}
                  >
                    <span
                      className="w-5 rounded-t-[4px] bg-receita"
                      style={{ height: altura(l.receitas) }}
                    />
                    <span
                      className="w-5 rounded-t-[4px] bg-despesa"
                      style={{ height: altura(l.despesas) }}
                    />
                  </button>

                  {ativo === i && (
                    <span
                      role="presentation"
                      className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-max -translate-x-1/2 rounded-lg border border-tinta-200 bg-papel px-3 py-2 text-[0.8125rem] shadow-lg"
                    >
                      <span className="block font-medium text-tinta-950">
                        {l.ano} · {l.estado}
                      </span>
                      {[
                        {
                          nome: "Receitas",
                          valor: l.receitas,
                          cor: "bg-receita",
                        },
                        {
                          nome: "Despesas",
                          valor: l.despesas,
                          cor: "bg-despesa",
                        },
                      ].map((s) => (
                        <span
                          key={s.nome}
                          className="mt-1 flex items-center gap-2"
                        >
                          <span
                            aria-hidden="true"
                            className={`h-0.5 w-3 ${s.cor}`}
                          />
                          <span className="font-medium text-tinta-950 tabular-nums">
                            {formatarEuros(s.valor)}
                          </span>
                          <span className="text-tinta-500">{s.nome}</span>
                        </span>
                      ))}
                      <span className="mt-1 block text-tinta-500">
                        Saldo {saldo >= 0 ? "+" : "−"}
                        {formatarEuros(Math.abs(saldo))}
                      </span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Anos */}
        <span />
        <ul className="mt-3 flex justify-around text-[0.875rem] tabular-nums">
          {linhas.map((l) => (
            <li
              key={l.ano}
              className={`flex-1 text-center ${
                l.ano === escolhido
                  ? "font-medium text-tinta-950"
                  : "text-tinta-500"
              }`}
            >
              {l.ano}
            </li>
          ))}
        </ul>
      </div>

      <details className="group mt-8 border-t border-tinta-200 pt-5">
        <summary className="cursor-pointer list-none text-[0.9375rem] text-tinta-700 hover:text-tinta-950">
          <span
            aria-hidden="true"
            className="mr-2 inline-block text-tinta-400 transition-transform group-open:rotate-90"
          >
            ▸
          </span>
          Ver os anos numa tabela
        </summary>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[32rem] border-collapse text-left text-[0.9375rem]">
            <thead>
              <tr className="border-b border-tinta-950 text-[0.875rem] text-tinta-500">
                {["Ano", "Receitas", "Despesas", "Saldo", "Estado"].map(
                  (c, i) => (
                    <th
                      key={c}
                      scope="col"
                      className={`py-2 font-normal ${i === 0 ? "pr-4" : i === 4 ? "pl-4" : "pl-4 text-right"}`}
                    >
                      {c}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {[...linhas].reverse().map((l) => {
                const saldo = l.receitas - l.despesas;
                return (
                  <tr key={l.ano} className="border-b border-tinta-200">
                    <th
                      scope="row"
                      className="py-2.5 pr-4 font-medium tabular-nums"
                    >
                      {l.ano}
                    </th>
                    <td className="py-2.5 pl-4 text-right tabular-nums">
                      {formatarEuros(l.receitas)}
                    </td>
                    <td className="py-2.5 pl-4 text-right tabular-nums">
                      {formatarEuros(l.despesas)}
                    </td>
                    <td className="py-2.5 pl-4 text-right tabular-nums">
                      {saldo >= 0 ? "+" : "−"}
                      {formatarEuros(Math.abs(saldo))}
                    </td>
                    <td className="py-2.5 pl-4 text-tinta-500">{l.estado}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
