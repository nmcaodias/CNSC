import type { Metadata } from "next";
import { resumoServicos, servicos } from "@/content/servicos";
import { clube } from "@/content/clube";
import { iconesServicos } from "@/components/icons";
import { ButtonLink, Card, PageHeader, Section, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Serviços",
  description: resumoServicos,
  alternates: { canonical: "/servicos" },
};

export default function Servicos() {
  return (
    <>
      <PageHeader
        sobretitulo="Serviços"
        titulo="Como podemos ajudar"
        descricao={resumoServicos}
      />

      <Section>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((s) => {
            const Icone = iconesServicos[s.icone];
            return (
              <li key={s.slug}>
                <Card
                  id={s.slug}
                  className="flex h-full scroll-mt-24 flex-col items-center border-mar-200 bg-mar-50 p-8 text-center"
                >
                  <Icone className="h-9 w-9 text-mar-600" />
                  <h3 className="mt-5 text-xl font-medium text-mar-900">
                    {s.nome}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-basalto-700">
                    {s.descricao}
                  </p>
                  {s.detalhe && (
                    <p className="mt-4 border-t border-mar-900/10 pt-4 text-sm leading-relaxed text-basalto-600">
                      {s.detalhe}
                    </p>
                  )}
                </Card>
              </li>
            );
          })}
        </ul>
      </Section>

      <div className="bg-areia-100">
        <Section>
          <SectionTitle rotulo="Pedidos">Falar com a secretaria</SectionTitle>
          <p className="mt-6 max-w-2xl leading-relaxed text-basalto-700">
            A secretaria responde por email e recebe presencialmente na sede, no{" "}
            {clube.morada.linha1}. Para assuntos de tesouraria, eventos, pesca
            ou regatas há endereços próprios, na página de contactos.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/contactos" variante="primario">
              Ver contactos
            </ButtonLink>
            <ButtonLink href="/socios/quotas" variante="claro">
              Pagar a quota
            </ButtonLink>
          </div>
        </Section>
      </div>
    </>
  );
}
