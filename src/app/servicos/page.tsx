import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { resumoServicos, servicos } from "@/content/servicos";
import { clube } from "@/content/clube";
import { ButtonLink, PageHeader, Section, SectionTitle } from "@/components/ui";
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
        foto="portoCheioDeBotes"
      />

      <Section>
        <ul className="grid gap-px bg-tinta-200 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((s) => (
            <li key={s.slug} className="bg-papel">
              <div
                id={s.slug}
                className="flex h-full scroll-mt-24 flex-col p-8"
              >
                <h2 className="text-2xl tracking-tight">{s.nome}</h2>
                <p className="mt-4 leading-relaxed text-tinta-700">
                  {s.descricao}
                </p>
                {s.detalhe && (
                  <p className="mt-5 border-t border-tinta-200 pt-5 text-[0.9375rem] leading-relaxed text-tinta-500">
                    {s.detalhe}
                  </p>
                )}
                {/* A ligação fica no fundo do cartão, alinhada com as
                    outras, mesmo quando os textos têm alturas diferentes. */}
                {s.acao && (
                  <Link
                    href={s.acao.href}
                    className="mt-auto pt-8 text-[0.9375rem] text-tinta-950 underline decoration-tinta-300 underline-offset-4 transition-colors hover:decoration-tinta-950"
                  >
                    {s.acao.texto}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Pedidos — faixa escura sobre a vila: a secretaria recebe na
          sede, e é a vila que diz onde isso é. */}
      <section className="relative isolate overflow-hidden bg-noite-950 text-white">
        <Image
          src={fotos.vilaEIgreja.src}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className="absolute inset-0 -z-20 object-cover object-[42%_60%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-noite-950/70 via-noite-950/88 to-noite-950/94"
        />
        <div className="container-page py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <SectionTitle rotulo="Pedidos" claro>
              Falar com a secretaria
            </SectionTitle>
            <div>
              <p className="text-lg leading-relaxed text-white/80">
                A secretaria responde por email e recebe presencialmente na
                sede, no {clube.morada.linha1}. Para assuntos de tesouraria,
                eventos, pesca ou regatas há endereços próprios, na página de
                contactos.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/contactos" variante="claro">
                  Ver contactos
                </ButtonLink>
                <ButtonLink href="/socios/quotas" variante="contorno">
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
