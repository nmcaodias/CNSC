import { ButtonLink, Section, SectionTitle } from "@/components/ui";
import { Foto } from "@/components/foto";
import { fotos, type Foto as TipoFoto } from "@/content/fotos";
import {
  associadas,
  botesConhecidos,
  lanchasConhecidas,
} from "@/content/botes";
import { epocaAtual, obras2026 } from "@/content/competicao";

const regrasABordo = [
  "Todos a bordo usam colete de salvação, sempre.",
  "Cada saída tem um patrão, que decide se se sai e quem vai a bordo.",
  "Menores só saem com autorização escrita do encarregado de educação.",
  "O mar e as indicações da Capitania mandam: uma saída pode ser cancelada no próprio dia.",
];

/** Quem fez a fotografia, quando não é do clube. */
function Autoria({ foto }: { foto: TipoFoto }) {
  if (!foto.credito) return null;
  return (
    <figcaption className="mt-3 text-[0.8125rem] text-tinta-500">
      Fotografia: {foto.credito.autor}
    </figcaption>
  );
}

type Resultado = (typeof epocaAtual.classificacoes)[number];

/** As linhas de um bote: construção, resultados da época e obra do ano. */
function Ficha({
  dono,
  ano,
  construtor,
  resultado,
  obra,
}: {
  dono?: string;
  ano?: string;
  construtor?: string;
  resultado?: Resultado;
  obra?: string;
}) {
  const linha = "grid grid-cols-[9rem_1fr] gap-4 py-4";
  return (
    <dl className="mt-8 divide-y divide-tinta-200 border-y border-tinta-200">
      {dono && (
        <div className={linha}>
          <dt className="text-tinta-500">De quem é</dt>
          <dd className="leading-relaxed text-tinta-900">{dono}</dd>
        </div>
      )}
      {ano && ano !== "A CONFIRMAR" && (
        <div className={linha}>
          <dt className="text-tinta-500">Construído</dt>
          <dd className="text-tinta-900">{ano}</dd>
        </div>
      )}
      {construtor && (
        <div className={linha}>
          <dt className="text-tinta-500">Mestre</dt>
          <dd className="text-tinta-900">{construtor}</dd>
        </div>
      )}
      {resultado && (
        <div className={linha}>
          <dt className="text-tinta-500">Rota {epocaAtual.ano}</dt>
          <dd className="leading-relaxed text-tinta-900">
            Vela {resultado.vela} · Remo masculino {resultado.remoMasculino}
            {resultado.remoFeminino !== "—" &&
              ` · Remo feminino ${resultado.remoFeminino}`}
            <span className="block text-tinta-500">
              {resultado.participacoes} participações
            </span>
          </dd>
        </div>
      )}
      {obra && (
        <div className={linha}>
          <dt className="text-tinta-500">Obra em 2026</dt>
          <dd className="leading-relaxed text-tinta-900">{obra}</dd>
        </div>
      )}
    </dl>
  );
}

/** Um bote: a fotografia de um lado, o nome e a ficha do outro. */
function Bote({
  id,
  sobre,
  nome,
  foto,
  aoContrario,
  children,
}: {
  id: string;
  /** O registo, ou o que o bote é quando não é do clube. */
  sobre: string;
  nome: string;
  foto: TipoFoto | null;
  aoContrario: boolean;
  children: React.ReactNode;
}) {
  return (
    <li id={id} className="scroll-mt-24 py-12 first:pt-0 sm:py-16">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        {foto && (
          <figure className={aoContrario ? "lg:order-2" : undefined}>
            <Foto
              foto={foto}
              proporcao="paisagem"
              sizes="(min-width: 1024px) 34rem, 100vw"
            />
            <Autoria foto={foto} />
          </figure>
        )}
        <div>
          <p className="font-mono text-[0.875rem] text-tinta-500">{sobre}</p>
          <h3 className="mt-2 text-3xl sm:text-[2.5rem] sm:leading-[1.1]">
            {nome}
          </h3>
          {children}
        </div>
      </div>
    </li>
  );
}

/**
 * A frota: cada bote do clube com a sua fotografia, a alternar de lado; a
 * seguir, com a mesma apresentação, o São Joaquim, que tem dono próprio
 * (dito logo na ficha); depois a lancha Açoreana, a Casa dos Botes e as
 * regras para sair num bote. Vive na página O Clube.
 */
export function Frota() {
  return (
    <>
      {/* Um bote de cada vez, a alternar de lado */}
      <Section className="!pt-0">
        <ul className="divide-y divide-tinta-200 border-b border-tinta-200">
          {botesConhecidos.map((b, i) => (
            <Bote
              key={b.registo}
              id={b.registo.toLowerCase()}
              sobre={b.registo}
              nome={b.nome}
              foto={b.foto && fotos[b.foto]}
              aoContrario={i % 2 === 1}
            >
              <Ficha
                ano={b.ano}
                construtor={b.construtor}
                resultado={epocaAtual.classificacoes.find(
                  (c) => c.registo === b.registo,
                )}
                obra={obras2026[b.registo]}
              />
            </Bote>
          ))}

          {/* Associados: a mesma ficha, com o dono à cabeça */}
          {associadas.map((a, i) => (
            <Bote
              key={a.nome}
              id={a.id}
              sobre={a.tipo}
              nome={a.nome}
              foto={a.foto && fotos[a.foto]}
              aoContrario={(botesConhecidos.length + i) % 2 === 1}
            >
              <Ficha
                dono={a.de}
                resultado={epocaAtual.classificacoes.find(
                  (c) => c.bote === a.nome && !c.registo,
                )}
              />
              {a.texto && (
                <p className="mt-5 leading-relaxed text-tinta-700">{a.texto}</p>
              )}
            </Bote>
          ))}
        </ul>
      </Section>

      {/* A lancha */}
      {lanchasConhecidas.map((e) => (
        <Section key={e.registo} className="border-t border-tinta-200">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            {e.foto && (
              <Foto
                foto={fotos[e.foto]}
                proporcao="paisagem"
                sizes="(min-width: 1024px) 34rem, 100vw"
              />
            )}
            <div>
              <p className="rotulo">A lancha</p>
              <h3 className="mt-4 text-3xl sm:text-[2.5rem] sm:leading-[1.1]">
                {e.nome}
              </h3>
              <p className="mt-2 font-mono text-[0.875rem] text-tinta-500">
                {e.registo}
              </p>
              {e.de && (
                <p className="mt-6 leading-relaxed text-tinta-900">{e.de}</p>
              )}
              <p className="mt-3 leading-relaxed text-tinta-700">
                É a embarcação de apoio do clube. Transporta e acompanha as
                companhas, reboca os botes, leva as boias do percurso e garante
                a segurança das tripulações, nos treinos e nas regatas.
              </p>
            </div>
          </div>
        </Section>
      ))}

      {/* A casa */}
      <Section className="border-t border-tinta-200">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <Foto
            foto={fotos.dominoAPortaDaCasaDosBotes}
            proporcao="cartao"
            sizes="(min-width: 1024px) 34rem, 100vw"
            className="lg:order-2"
          />
          <div id="casa-dos-botes" className="scroll-mt-24">
            <p className="rotulo">A casa</p>
            <h3 className="mt-4 text-3xl sm:text-[2.5rem] sm:leading-[1.1]">
              Casa dos Botes
            </h3>
            <p className="mt-6 leading-relaxed text-tinta-700">
              É aqui que o clube guarda os botes, as velas e os remos. É daqui
              que saem para o mar em dia de regata, e é para aqui que voltam.
            </p>
            <p className="mt-4 leading-relaxed text-tinta-700">
              É também à porta da Casa dos Botes que se disputam as provas mais
              renhidas do clube: as de dominó. Os melhores jogadores do mundo
              são nossos. Pelo menos é o que eles dizem.
            </p>
          </div>
        </div>
      </Section>

      {/* Sair num bote */}
      <section className="border-t border-tinta-200">
        <div className="container-page py-16 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <SectionTitle rotulo="A bordo">Sair num bote</SectionTitle>
              <p className="mt-6 leading-relaxed text-tinta-700">
                As companhas são de sócios. Quem nunca remou começa nos treinos,
                ao lado de quem já sabe.
              </p>
              <div className="mt-8">
                <ButtonLink href="/socios/adesao">Tornar-me sócio</ButtonLink>
              </div>
            </div>
            <ul className="divide-y divide-tinta-200 border-y border-tinta-200">
              {regrasABordo.map((r) => (
                <li
                  key={r}
                  className="flex gap-4 py-5 leading-relaxed text-tinta-700"
                >
                  <span aria-hidden="true" className="text-tinta-400">
                    —
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
