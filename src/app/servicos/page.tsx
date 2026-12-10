import type { Metadata } from "next";
import { resumoServicos, servicos } from "@/content/servicos";
import { clube } from "@/content/clube";
import { ButtonLink, PageHeader, Section, SectionTitle } from "@/components/ui";
import { Foto } from "@/components/foto";
import { fotos } from "@/content/fotos";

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

      <Section className="!pb-0">
        <Foto
          foto={fotos.tripulacao}
          proporcao="larga"
          sizes="(min-width: 1280px) 76rem, 100vw"
        />
      </Section>

      <Section>
        <ul className="grid gap-px bg-tinta-200 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((s, i) => (
            <li key={s.slug} className="bg-papel">
              <div
                id={s.slug}
                className="flex h-full scroll-mt-24 flex-col p-8"
              >
                <span className="numeral">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-5 text-xl">{s.nome}</h2>
                <p className="mt-3 leading-relaxed text-tinta-700">
                  {s.descricao}
                </p>
                {s.detalhe && (
                  <p className="mt-5 border-t border-tinta-200 pt-5 text-[0.9375rem] leading-relaxed text-tinta-500">
                    {s.detalhe}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="!pt-0">
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[
            fotos.passeioDeLancha,
            fotos.passeioDeBote,
            fotos.entradaDoPorto,
            fotos.aBordoDoPasseio,
          ].map((f) => (
            <li key={f.src.src}>
              <Foto
                foto={f}
                proporcao="quadrada"
                sizes="(min-width: 1024px) 18rem, 45vw"
              />
            </li>
          ))}
        </ul>
      </Section>

      <section className="border-t border-tinta-200">
        <div className="container-page py-16 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionTitle rotulo="Pedidos">Falar com a secretaria</SectionTitle>
            <div>
              <p className="text-lg leading-relaxed text-tinta-700">
                A secretaria responde por email e recebe presencialmente na
                sede, no {clube.morada.linha1}. Para assuntos de tesouraria,
                eventos, pesca ou regatas há endereços próprios, na página de
                contactos.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/contactos">Ver contactos</ButtonLink>
                <ButtonLink href="/socios/quotas" variante="secundario">
                  Pagar a quota
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
