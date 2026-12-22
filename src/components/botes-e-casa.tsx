"use client";

/**
 * Os botes, o cafre e a Casa dos Botes: um cartão por embarcação e um para
 * a Casa; escolhe-se um e depois o ano, para ver o investimento, as fontes
 * de financiamento e cada obra, com o modelo desenhado ao lado.
 *
 * As contas fazem-se em `src/lib/botes-e-casa.ts`; aqui só se mostram.
 *
 * Regras de palavras, para não se perderem numa revisão:
 *
 * - Fala-se de investimento assumido e de fontes de financiamento. Nunca
 *   de "pago", "já pago" nem "por pagar" em cada bote, no cafre ou na Casa.
 * - Cada obra do ano diz "Fatura no arquivo", "Documento em falta" ou
 *   "Fatura de dezembro".
 * - Uma linha de valor zero é "em espécie", sem valor.
 * - No ano seguinte os apoios e os meios próprios são estimativas, e
 *   diz-se sempre que o são.
 * - As notas de cada obra no ficheiro são de trabalho interno (números de
 *   fatura, prazos, quem estimou): não se publicam. O estado e o apoio
 *   dizem o que interessa a quem lê.
 * - A Casa dos Botes não tem calendário: as datas da obra ainda não são
 *   certas.
 */

import { useState, type ReactNode } from "react";
import {
  nomePublico,
  nomesReservados,
  type ContasEmPormenor,
} from "@/lib/apuramento";
import {
  agendaDe,
  CASA_DOS_BOTES,
  contaDaCasa,
  contasDaFrota,
  materialComum,
  type ContaDaCasa,
  type ContaDaEmbarcacao,
  type EstadoDaObra,
  type Fonte,
  type TipoDeFonte,
} from "@/lib/botes-e-casa";
import { VISTAS } from "@/lib/modelo-do-bote";
import {
  DesenhoDaCasa,
  DesenhoDoBote,
  ModeloDaCasa,
  ModeloDoBote,
} from "./modelos-dos-botes";
import { euros, Nota, Trio } from "./pecas-das-contas";

/** O cinzento é sempre o que o clube põe; as cores são o que vem de fora. */
const corDaFonte: Record<TipoDeFonte, string> = {
  apoio: "bg-receita",
  estimativa: "bg-despesa",
  seguro: "bg-tinta-700",
  donativos: "bg-alerta-300",
  proprios: "bg-tinta-300",
};

const corDoEstado: Record<EstadoDaObra, string> = {
  "Fatura no arquivo": "bg-mar-500",
  "Fatura de dezembro": "bg-tinta-400",
  "Documento em falta": "bg-alerta-600",
  "Sem valor atribuído": "bg-tinta-300",
};

const taxa = new Intl.NumberFormat("pt-PT", {
  style: "percent",
  maximumFractionDigits: 2,
});

const classeDoComprimido = (premido: boolean) =>
  `min-h-9 rounded-full border px-3.5 py-1 text-[0.875rem] transition-colors ${
    premido
      ? "border-tinta-950 bg-tinta-950 text-papel"
      : "border-tinta-200 text-tinta-700 hover:border-tinta-950 hover:text-tinta-950"
  }`;

/** Uma linha de obra, de trabalho ou de calendário. */
type Linha = {
  titulo: string;
  /** À direita: um valor, "em espécie", "por orçamentar" ou uma data. */
  valor: string;
  cor: string;
  /** O estado e o resto, numa linha: junta-se com pontos a meio. */
  texto: string[];
  nota?: string;
  /** As zonas do modelo que a linha realça. */
  zona?: string;
};

export function BotesECasa({
  contas,
  abrirEm,
  anoSeguinte = false,
}: {
  contas: ContasEmPormenor;
  /** O cartão que abre escolhido; sem ele, o primeiro. */
  abrirEm?: string;
  /** Abre no investimento do ano seguinte, e não no do ano das contas. */
  anoSeguinte?: boolean;
}) {
  const { ano } = contas;
  const frota = contasDaFrota(contas);
  const casa = contaDaCasa(contas);
  const comum = materialComum(contas);

  const [escolhido, setEscolhido] = useState(
    abrirEm ?? frota[0]?.embarcacao.nome ?? CASA_DOS_BOTES,
  );
  const [seguinte, setSeguinte] = useState(anoSeguinte);
  const [elevacao, setElevacao] = useState(VISTAS[0][1]);

  const conta = frota.find((f) => f.embarcacao.nome === escolhido);

  return (
    <div>
      <div className="-mx-1 flex snap-x gap-3 overflow-x-auto p-1 sm:grid sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] sm:gap-4">
        {frota.map((f) => {
          const { nome, tipo, registo } = f.embarcacao;
          const cafre = tipo === "cafre";
          const projeto = cafre && f.investimento === 0 && f.previsto > 0;
          return (
            <Cartao
              key={nome}
              nome={nome}
              premido={nome === escolhido}
              escolher={() => setEscolhido(nome)}
              sub={
                cafre
                  ? `Cafre${projeto ? `, a construir em ${ano + 1}` : ""}`
                  : registo
              }
              linha={
                seguinte
                  ? `Previsto para ${ano + 1}: ${euros(f.previsto)}`
                  : projeto
                    ? `Projeto para ${ano + 1}`
                    : `Investimento de ${ano}: ${euros(f.investimento)}`
              }
            >
              <DesenhoDoBote
                embarcacao={f.embarcacao}
                descricao={`Desenho do ${cafre ? "cafre" : "bote"} ${nome}, à vela`}
              />
            </Cartao>
          );
        })}
        {casa && (
          <Cartao
            nome={CASA_DOS_BOTES}
            premido={escolhido === CASA_DOS_BOTES}
            escolher={() => setEscolhido(CASA_DOS_BOTES)}
            sub="Onde se guardam os botes"
            linha={
              seguinte
                ? `Obra de ${ano + 1}. ${casa.estimado ? "Estimativa" : "Com valor conhecido"}: ${euros(casa.conhecido)}`
                : `Compromisso para ${ano + 1}`
            }
          >
            <DesenhoDaCasa descricao="Desenho da Casa dos Botes" />
          </Cartao>
        )}
      </div>

      <div role="group" aria-label="Ano" className="mt-6 flex flex-wrap gap-2">
        {[false, true].map((s) => (
          <button
            key={String(s)}
            type="button"
            aria-pressed={s === seguinte}
            onClick={() => setSeguinte(s)}
            className={classeDoComprimido(s === seguinte)}
          >
            {s ? `Investimento para ${ano + 1}` : `Investimento de ${ano}`}
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        className="mt-6 rounded-xl border border-tinta-200 p-5 sm:p-8"
      >
        {conta ? (
          <Embarcacao
            key={escolhido}
            conta={conta}
            contas={contas}
            seguinte={seguinte}
            elevacao={elevacao}
            mudarDeVista={setElevacao}
          />
        ) : casa ? (
          <Casa conta={casa} contas={contas} seguinte={seguinte} />
        ) : null}
      </div>

      <Nota>
        {comum > 0 &&
          !seguinte &&
          `O total de ${ano} inclui ${euros(comum)} de material comum aos botes. `}
        Arraste um modelo para o rodar e passe por uma obra, ou toque em
        &quot;Ver no modelo&quot;, para ver onde fica.
      </Nota>
    </div>
  );
}

function Cartao({
  nome,
  sub,
  linha,
  premido,
  escolher,
  children,
}: {
  nome: string;
  sub: string;
  linha: string;
  premido: boolean;
  escolher: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={premido}
      onClick={escolher}
      className={`flex w-36 min-w-0 shrink-0 snap-start flex-col gap-1 rounded-xl border p-3 text-left transition-colors sm:w-auto sm:p-4 ${
        premido
          ? "border-tinta-950 ring-1 ring-tinta-950"
          : "border-tinta-200 hover:border-tinta-400"
      }`}
    >
      {children}
      <span className="mt-2 font-medium text-tinta-950">{nome}</span>
      <span className="text-[0.8125rem] text-tinta-500">{sub}</span>
      <span className="text-[0.8125rem] leading-snug text-tinta-500 tabular-nums">
        {linha}
      </span>
    </button>
  );
}

/** A grelha de um pormenor: o modelo à esquerda, a conta à direita. */
function Grelha({
  modelo,
  children,
}: {
  modelo: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="min-w-0 self-start lg:sticky lg:top-24">{modelo}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Cabecalho({ titulo, sub }: { titulo: string; sub: string }) {
  return (
    <>
      <h4 className="text-xl">{titulo}</h4>
      <p className="mt-1 text-[0.875rem] leading-snug text-tinta-500">{sub}</p>
    </>
  );
}

/** Uma barra repartida pelas fontes, com cada valor escrito na legenda. */
function Fontes({ titulo, fontes }: { titulo: string; fontes: Fonte[] }) {
  if (fontes.length === 0) return null;
  return (
    <>
      <p className="rotulo mt-6">{titulo}</p>
      <span aria-hidden="true" className="mt-3 flex h-3 w-full gap-0.5">
        {fontes.map((f, i) => (
          <span
            key={f.nome}
            className={`h-full min-w-0.5 ${corDaFonte[f.tipo]} ${
              i === fontes.length - 1 ? "rounded-r-[4px]" : ""
            }`}
            style={{ flexGrow: f.centimos, flexBasis: 0 }}
          />
        ))}
      </span>
      <ul className="mt-3 flex flex-col gap-1.5 text-[0.875rem] text-tinta-700">
        {fontes.map((f) => (
          <li key={f.nome} className="flex items-baseline gap-2">
            <span
              aria-hidden="true"
              className={`size-2.5 shrink-0 rounded-[3px] ${corDaFonte[f.tipo]}`}
            />
            <span>
              {f.nome}:{" "}
              <span className="whitespace-nowrap tabular-nums">
                {euros(f.centimos)}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

/**
 * Uma lista de obras, de trabalhos ou de datas. Passar por uma linha com
 * zona realça-a no modelo; o botão "Ver no modelo" deixa-a realçada, para
 * quem não tem rato.
 */
function Lista({
  titulo,
  linhas,
  fixa,
  fixar,
  ver,
}: {
  titulo: string;
  linhas: Linha[];
  fixa?: string;
  fixar?: (zona: string) => void;
  ver?: (zona: string) => void;
}) {
  if (linhas.length === 0) return null;
  return (
    <>
      <p className="rotulo mt-8">{titulo}</p>
      <ul className="mt-2">
        {linhas.map(({ zona = "", ...l }, i) => (
          <li
            key={`${i}-${l.titulo}`}
            onPointerEnter={zona && ver ? () => ver(zona) : undefined}
            onPointerLeave={zona && ver ? () => ver("") : undefined}
            className="border-t border-tinta-200 py-3"
          >
            <p className="flex items-baseline justify-between gap-4">
              <span className="leading-snug font-medium text-tinta-950">
                {l.titulo}
              </span>
              <span className="text-[0.9375rem] whitespace-nowrap text-tinta-700 tabular-nums">
                {l.valor}
              </span>
            </p>
            {l.texto.length > 0 && (
              <p className="mt-1 flex items-baseline gap-2 text-[0.875rem] leading-snug text-tinta-500">
                <span
                  aria-hidden="true"
                  className={`size-2 shrink-0 rounded-full ${l.cor}`}
                />
                {l.texto.join(" · ")}
              </p>
            )}
            {l.nota && (
              <p className="mt-1 text-[0.875rem] leading-snug text-tinta-500">
                {l.nota}
              </p>
            )}
            {zona && fixar && (
              <button
                type="button"
                aria-pressed={fixa === zona}
                onClick={() => fixar(fixa === zona ? "" : zona)}
                onFocus={() => ver?.(zona)}
                onBlur={() => ver?.("")}
                className="mt-1 py-1.5 text-[0.8125rem] text-tinta-700 underline decoration-tinta-300 decoration-dotted underline-offset-4 hover:text-tinta-950 aria-pressed:font-medium aria-pressed:text-tinta-950 aria-pressed:decoration-solid"
              >
                Ver no modelo
              </button>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

/** O que se realça: a linha por que se passa ou, sem ela, a que se fixou. */
function useZona() {
  const [vista, ver] = useState("");
  const [fixa, fixar] = useState("");
  return { zona: vista || fixa, fixa, fixar, ver };
}

function Embarcacao({
  conta,
  contas,
  seguinte,
  elevacao,
  mudarDeVista,
}: {
  conta: ContaDaEmbarcacao;
  contas: ContasEmPormenor;
  seguinte: boolean;
  elevacao: number;
  mudarDeVista: (elevacao: number) => void;
}) {
  const { ano } = contas;
  const { embarcacao: e } = conta;
  const cafre = e.tipo === "cafre";
  const realce = useZona();
  const reservados = nomesReservados(contas);

  const doAno: Linha[] = conta.obras.map((o) => ({
    titulo: o.obra,
    valor: o.centimos > 0 ? euros(o.centimos) : "em espécie",
    cor: corDoEstado[o.estado],
    texto: [
      o.estado,
      o.tipo,
      nomePublico(reservados, o.quem),
      o.centimos === 0
        ? ""
        : o.apoio
          ? `${o.apoio === "Seguro" ? "Indemnização de seguro" : `Apoio ${o.apoio}`}: ${euros(o.apoioCentimos)}`
          : "Sem apoio",
    ].filter(Boolean),
    zona: o.zona,
  }));

  const doPlano: Linha[] = conta.plano.map((o) => ({
    titulo: o.obra,
    valor: o.centimos > 0 ? euros(o.centimos) : "em espécie",
    cor: o.centimos > 0 && o.apoioRecebido ? "bg-mar-500" : "bg-tinta-300",
    texto: [
      o.centimos === 0
        ? "Sem valor atribuído"
        : o.apoioRecebido
          ? "Compromisso assumido"
          : o.apoio
            ? "Investimento previsto, candidatura por decidir"
            : "Investimento previsto, por estimativa",
      o.tipo,
      nomePublico(reservados, o.quem),
      o.centimos === 0 || !o.apoio
        ? ""
        : o.apoioRecebido
          ? `Apoio ${o.apoio}, já recebido: ${euros(o.apoioCentimos)}`
          : `Apoio ${o.apoio}: estimativa de ${euros(o.apoioEstimado)}, máximo legal de ${euros(o.apoioCentimos)}`,
    ].filter(Boolean),
    zona: o.zona,
  }));

  const calendario: Linha[] = agendaDe(contas, cafre ? "cafre" : "botes").map(
    (p) => ({
      titulo: p.atividade,
      valor: p.quando,
      cor: "bg-tinta-300",
      texto: p.estado ? [p.estado] : [],
    }),
  );

  const { porDecidir } = conta;

  return (
    <Grelha
      modelo={
        <>
          <ModeloDoBote embarcacao={e} elevacao={elevacao} zona={realce.zona} />
          <div
            role="group"
            aria-label="Vista do modelo"
            className="mt-4 flex flex-wrap gap-2"
          >
            {VISTAS.map(([nome, valor]) => (
              <button
                key={nome}
                type="button"
                aria-pressed={valor === elevacao}
                onClick={() => mudarDeVista(valor)}
                className={classeDoComprimido(valor === elevacao)}
              >
                {nome}
              </button>
            ))}
          </div>
        </>
      }
    >
      <Cabecalho
        titulo={cafre ? `Cafre ${e.nome}` : e.nome}
        sub={
          cafre
            ? `Embarcação de formação em vela e remo tradicional${e.registo ? ` · ${e.registo}` : ""}`
            : [
                e.registo,
                `bote baleeiro${e.classificado ? " classificado como Património Regional" : ""}`,
              ]
                .filter(Boolean)
                .join(" · ")
        }
      />

      {!seguinte &&
        (conta.obras.length === 0 ? (
          <p className="mt-5 leading-relaxed text-tinta-700">
            {conta.previsto > 0 || conta.plano.length > 0
              ? `Sem obras faturadas em ${ano}. Escolha ${ano + 1} para ver ${cafre ? "a construção, o que custa e quem contribui" : "as obras previstas e as fontes de financiamento"}.`
              : `Sem obras faturadas em ${ano}.`}
          </p>
        ) : (
          <>
            <Trio
              itens={[
                [`Investimento assumido em ${ano}`, euros(conta.investimento)],
                ["Meios próprios do clube", euros(conta.proprios)],
              ]}
            />
            <Fontes titulo="Fontes de financiamento" fontes={conta.fontes} />
            <Lista
              titulo={`Obras de ${ano}`}
              linhas={doAno}
              fixa={realce.fixa}
              fixar={realce.fixar}
              ver={realce.ver}
            />
          </>
        ))}

      {seguinte &&
        (conta.plano.length === 0 ? (
          <p className="mt-5 leading-relaxed text-tinta-700">
            Sem obras previstas para {ano + 1}.
          </p>
        ) : (
          <>
            <Trio
              itens={[
                [
                  `Investimento previsto para ${ano + 1}`,
                  euros(conta.previsto),
                ],
                ...(conta.apoiosPrevistos > 0
                  ? [
                      [
                        "Apoios, por estimativa",
                        euros(conta.apoiosPrevistos),
                      ] as [string, string],
                    ]
                  : []),
                [
                  "Meios próprios, por estimativa",
                  euros(conta.propriosPrevistos),
                ],
                ...(conta.emEspecie > 0
                  ? [
                      ["Contributos em espécie", String(conta.emEspecie)] as [
                        string,
                        string,
                      ],
                    ]
                  : []),
              ]}
            />
            <Fontes
              titulo="Fontes de financiamento"
              fontes={conta.fontesPrevistas}
            />
            {porDecidir.maximo > 0 && (
              <Nota>
                {porDecidir.nomes.length === 1
                  ? `O apoio ${porDecidir.nomes[0]} está por decidir.`
                  : `Os apoios ${porDecidir.nomes.join(" e ")} estão por decidir.`}{" "}
                A estimativa conta com{" "}
                {taxa.format(porDecidir.estimado / porDecidir.maximo)} do máximo
                legal, que {cafre ? "nesta embarcação" : "neste bote"} é de{" "}
                {euros(porDecidir.maximo)}: é a proporção do máximo legal que o
                apoio de {ano} cobriu. O que o apoio não cobrir fica a cargo dos
                meios próprios do clube.
              </Nota>
            )}
            {conta.emEspecie > 0 && (
              <Nota>
                As linhas em espécie são contributos cedidos ou doados, ainda
                sem valor atribuído: não entram na soma. O resto é investimento
                do clube, com meios próprios.
              </Nota>
            )}
            <Lista
              titulo={
                cafre
                  ? "O que entra na construção"
                  : `Obras previstas para ${ano + 1}`
              }
              linhas={doPlano}
              fixa={realce.fixa}
              fixar={realce.fixar}
              ver={realce.ver}
            />
            <Lista
              titulo={
                cafre
                  ? "Calendário do cafre"
                  : `Atividades de ${ano + 1}, comuns aos botes`
              }
              linhas={calendario}
            />
          </>
        ))}
    </Grelha>
  );
}

function Casa({
  conta,
  contas,
  seguinte,
}: {
  conta: ContaDaCasa;
  contas: ContasEmPormenor;
  seguinte: boolean;
}) {
  const { ano } = contas;
  const realce = useZona();
  const { apoio, estimado } = conta;

  // Com uma estimativa global, as frentes mostram o que a obra inclui, sem
  // valores; sem ela, cada frente diz o seu valor ou que está por orçamentar.
  const trabalhos: Linha[] = conta.trabalhos.map((t) => ({
    titulo: t.trabalho,
    valor: estimado
      ? ""
      : t.centimos > 0
        ? euros(t.centimos)
        : "por orçamentar",
    cor: t.centimos > 0 ? "bg-mar-500" : "bg-tinta-300",
    texto: [],
    zona: t.zona,
  }));
  const quanto = estimado ? "por estimativa" : "nos valores conhecidos";
  const fontes: Fonte[] = [
    {
      nome: apoio ? `Apoio ${apoio.apoio}, já recebido e por aplicar` : "Apoio",
      tipo: "apoio" as const,
      centimos: conta.doApoio,
    },
    {
      nome: "Meios próprios do clube, por estimativa",
      tipo: "proprios" as const,
      centimos: conta.doClube,
    },
  ].filter((f) => f.centimos > 0);

  // A despesa corrente da Casa está no livro, numa rubrica com o nome dela.
  const rubricas = new Map<string, number>();
  for (const m of contas.movimentos)
    if (m.sentido === "Despesa" && m.rubrica.includes(CASA_DOS_BOTES))
      rubricas.set(m.rubrica, (rubricas.get(m.rubrica) ?? 0) + m.centimos);

  return (
    <Grelha modelo={<ModeloDaCasa zona={seguinte ? realce.zona : ""} />}>
      <Cabecalho
        titulo={CASA_DOS_BOTES}
        sub={
          seguinte
            ? `Investimento para ${ano + 1}: a obra da Casa`
            : `Compromisso assumido em ${ano}`
        }
      />
      {seguinte ? (
        <>
          <Trio
            itens={[
              [
                estimado
                  ? "Investimento estimado"
                  : "Investimento com valor conhecido",
                euros(conta.conhecido),
              ],
              ...(apoio
                ? [
                    [`Apoio ${apoio.apoio}`, euros(conta.doApoio)] as [
                      string,
                      string,
                    ],
                  ]
                : []),
              ["Meios próprios, por estimativa", euros(conta.doClube)],
            ]}
          />
          <Fontes
            titulo={`Fontes de financiamento, ${quanto}`}
            fontes={fontes}
          />
          {estimado ? (
            <Nota>
              O valor da obra é uma estimativa e será confirmado com os
              orçamentos.
              {apoio &&
                " O apoio mantém-se; o que passar dele fica a cargo dos meios próprios do clube."}
            </Nota>
          ) : (
            conta.semValor > 0 && (
              <Nota>
                Das {conta.trabalhos.length} frentes da obra, {conta.semValor}{" "}
                ainda não {conta.semValor === 1 ? "tem" : "têm"} orçamento.
                {apoio &&
                  " Quando tiverem, o apoio mantém-se e o que passar dele fica a cargo dos meios próprios do clube."}
              </Nota>
            )
          )}
          <Lista
            titulo={
              estimado ? "O que a obra inclui" : "A obra, frente a frente"
            }
            linhas={trabalhos}
            fixa={realce.fixa}
            fixar={realce.fixar}
            ver={realce.ver}
          />
        </>
      ) : (
        <>
          <p className="mt-5 leading-relaxed text-tinta-700">
            Em {ano} o clube comprometeu-se a fazer a obra da Casa dos Botes em{" "}
            {ano + 1}
            {apoio
              ? `, com o apoio ${apoio.apoio} que ainda está por aplicar`
              : ""}
            . O investimento conta em {ano + 1}: escolha esse ano para ver a
            obra e as fontes de financiamento.
          </p>
          {apoio && (
            <Trio
              itens={[
                [`Apoio ${apoio.apoio}, atribuído`, euros(apoio.atribuido)],
                ["Por aplicar na Casa dos Botes", euros(apoio.porJustificar)],
              ]}
            />
          )}
          {[...rubricas].map(([rubrica, centimos]) => (
            <p key={rubrica} className="mt-5 leading-relaxed text-tinta-700">
              A despesa corrente de {ano} está no livro, na rubrica &quot;
              {rubrica}&quot;: {euros(centimos)}.
            </p>
          ))}
        </>
      )}
    </Grelha>
  );
}
