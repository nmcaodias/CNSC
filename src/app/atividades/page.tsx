import type { Metadata } from "next";
import { atividades, eventos, resumoAtividades } from "@/content/atividades";
import { clube } from "@/content/clube";
import { iconesAtividades } from "@/components/icons";
import { ButtonLink, Card, PageHeader, Section, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Atividades",
  description: resumoAtividades,
  alternates: { canonical: "/atividades" },
};

export default function Atividades() {
  return (
    <>
      <PageHeader
        sobretitulo="Atividades"
        titulo="O que fazemos no clube"
        descricao={resumoAtividades}
      />

      {/* Cartões, como no site anterior: fundo escuro, ícone, nome, resumo */}
      <div className="bg-mar-950">
        <div className="container-page py-14 sm:py-20">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {atividades.map((a) => {
              const Icone = iconesAtividades[a.icone];
              return (
                <li key={a.slug}>
                  <a
                    href={`#${a.slug}`}
                    className="flex h-full flex-col items-center rounded-lg border border-white/15 bg-white/5 p-8 text-center transition-colors hover:border-ouro-400/60 hover:bg-white/10"
                  >
                    <Icone className="h-9 w-9 text-ouro-300" />
                    <h3 className="mt-5 text-xl font-medium text-white">
                      {a.nome}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-mar-200">
                      {a.resumo}
                    </p>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Detalhe de cada atividade */}
      <Section>
        <SectionTitle rotulo="Em detalhe">Modalidade a modalidade</SectionTitle>

        <ul className="mt-12 space-y-10">
          {atividades.map((a) => {
            const Icone = iconesAtividades[a.icone];
            return (
              <li
                key={a.slug}
                id={a.slug}
                className="scroll-mt-24 border-l-2 border-ouro-400 pl-6 sm:pl-8"
              >
                <div className="flex items-center gap-3">
                  <Icone className="h-7 w-7 text-mar-600" />
                  <h3 className="text-2xl font-medium text-mar-900">{a.nome}</h3>
                </div>
                <p className="mt-3 max-w-3xl text-lg leading-relaxed text-basalto-800">
                  {a.descricao}
                </p>
                {a.detalhes && (
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-basalto-600">
                    {a.detalhes}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Eventos do clube */}
      <div className="bg-areia-100">
        <Section>
          <SectionTitle rotulo="Calendário">Provas e encontros</SectionTitle>
          <p className="mt-6 max-w-2xl leading-relaxed text-basalto-700">
            As datas de cada edição são anunciadas em Notícias e nas redes
            sociais do clube.
          </p>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {eventos.map((e) => (
              <li key={e.nome}>
                <Card className="h-full">
                  <p className="rotulo text-ouro-600">{e.quando}</p>
                  <h3 className="mt-2 text-lg font-medium text-mar-900">
                    {e.nome}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-basalto-700">
                    {e.detalhe}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      {/* Participar */}
      <Section>
        <div className="border border-mar-900/10 bg-mar-50 p-8 sm:p-10">
          <SectionTitle rotulo="Participar">Como entrar numa companha</SectionTitle>
          <ul className="mt-8 grid gap-4 text-basalto-800 sm:grid-cols-2">
            {[
              "Não é preciso experiência prévia: quase toda a gente começa pelo remo.",
              "Menores precisam de autorização escrita do encarregado de educação.",
              "Comunique ao responsável qualquer condição de saúde relevante.",
              "As sessões dependem do estado do mar e podem ser canceladas no próprio dia.",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <svg
                  viewBox="0 0 20 20"
                  className="mt-1 h-4 w-4 shrink-0 text-ouro-600"
                  aria-hidden="true"
                  fill="currentColor"
                >
                  <path d="M8.2 14.4 4.4 10.6l1.3-1.3 2.5 2.5 6-6 1.3 1.3-7.3 7.3Z" />
                </svg>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/socios/adesao" variante="primario">
              Tornar-me sócio
            </ButtonLink>
            <ButtonLink
              href={`mailto:${clube.contactos.email}?subject=Informa%C3%A7%C3%B5es%20sobre%20atividades`}
              variante="claro"
            >
              Pedir informações
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
