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

/**
 * A frota: cada bote do clube com a sua fotografia, a alternar de lado, a
 * lancha Açoreana e o São Joaquim (associados) e as regras para sair num bote. Vive na página O Clube.
 */
export function Frota() {
  return (
    <>
      {/* Um bote de cada vez, a alternar de lado */}
      <Section className="!pt-0">
        <ul className="divide-y divide-tinta-200 border-b border-tinta-200">
          {botesConhecidos.map((b, i) => {
            const resultado = epocaAtual.classificacoes.find(
              (c) => c.registo === b.registo,
            );
            const obra = obras2026[b.registo];
            return (
              <li
                key={b.registo}
                id={b.registo.toLowerCase()}
                className="scroll-mt-24 py-12 first:pt-0 sm:py-16"
              >
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  {b.foto && (
                    <figure className={i % 2 === 1 ? "lg:order-2" : undefined}>
                      <Foto
                        foto={fotos[b.foto]}
                        proporcao="paisagem"
                        sizes="(min-width: 1024px) 34rem, 100vw"
                      />
                      <Autoria foto={fotos[b.foto]} />
                    </figure>
                  )}

                  <div>
                    <p className="font-mono text-[0.875rem] text-tinta-500">
                      {b.registo}
                    </p>
                    <h3 className="mt-2 text-3xl sm:text-[2.5rem] sm:leading-[1.1]">
                      {b.nome}
                    </h3>

                    <dl className="mt-8 divide-y divide-tinta-200 border-y border-tinta-200">
                      {b.ano !== "A CONFIRMAR" && (
                        <div className="grid grid-cols-[9rem_1fr] gap-4 py-4">
                          <dt className="text-tinta-500">Construído</dt>
                          <dd className="text-tinta-900">{b.ano}</dd>
                        </div>
                      )}
                      {b.construtor && (
                        <div className="grid grid-cols-[9rem_1fr] gap-4 py-4">
                          <dt className="text-tinta-500">Mestre</dt>
                          <dd className="text-tinta-900">{b.construtor}</dd>
                        </div>
                      )}
                      {resultado && (
                        <div className="grid grid-cols-[9rem_1fr] gap-4 py-4">
                          <dt className="text-tinta-500">
                            Rota {epocaAtual.ano}
                          </dt>
                          <dd className="leading-relaxed text-tinta-900">
                            Vela {resultado.vela} · Remo masculino{" "}
                            {resultado.remoMasculino}
                            {resultado.remoFeminino !== "—" &&
                              ` · Remo feminino ${resultado.remoFeminino}`}
                            <span className="block text-tinta-500">
                              {resultado.participacoes} participações
                            </span>
                          </dd>
                        </div>
                      )}
                      {obra && (
                        <div className="grid grid-cols-[9rem_1fr] gap-4 py-4">
                          <dt className="text-tinta-500">Obra em 2026</dt>
                          <dd className="leading-relaxed text-tinta-900">
                            {obra}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                </div>
              </li>
            );
          })}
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
                Nas regatas é a embarcação de apoio: leva as boias do percurso e
                acompanha os botes.
              </p>
            </div>
          </div>
        </Section>
      ))}

      {/* Associados: andam com o clube, mas não são do clube */}
      <Section className="border-t border-tinta-200 !py-14 sm:!py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="rotulo">Associado ao clube</p>
            <p className="mt-4 max-w-sm leading-relaxed text-tinta-700">
              Um bote que corre com o clube e tem dono próprio.
            </p>
          </div>
          <dl className="divide-y divide-tinta-200 border-y border-tinta-200">
            {associadas.map((a) => (
              <div
                key={a.nome}
                className="grid gap-2 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8"
              >
                <dt>
                  <span className="block text-xl font-medium tracking-tight text-tinta-950">
                    {a.nome}
                  </span>
                  <span className="mt-1 block text-[0.9375rem] text-tinta-500">
                    {a.tipo}
                  </span>
                </dt>
                <dd className="leading-relaxed text-tinta-700">
                  {a.de}
                  {a.texto && <span className="block">{a.texto}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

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
