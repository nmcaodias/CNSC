import type { Metadata } from "next";
import { IconeServico } from "@/components/icones";
import Image from "next/image";
import Link from "next/link";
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
        foto="portoCheioDeBotes"
      />

      {/* Duas colunas: a fotografia fica fixa à esquerda enquanto a
          lista corre, para a página não ser só texto a flutuar. */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Foto
              foto={fotos.aMeterOsBotesNaAgua}
              proporcao="retrato"
              sizes="(min-width: 1024px) 26rem, 100vw"
              posicao="58% 50%"
            />
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-tinta-500">
              O clube atende na sede e no porto, e responde por email ao que não
              se resolve lá.
            </p>
          </div>

          <ul className="divide-y divide-tinta-200 border-y border-tinta-200">
            {servicos.map((s) => (
              <li
                key={s.slug}
                id={s.slug}
                className="grid scroll-mt-28 gap-x-6 gap-y-3 py-8 first:pt-0 last:pb-0 sm:grid-cols-[3rem_1fr] sm:py-9"
              >
                {/* O ícone em coluna própria: assim alinham todos, em vez
                    de cada um nascer onde o título acaba. */}
                <IconeServico
                  slug={s.slug}
                  className="w-11 text-tinta-400 sm:mt-0.5 sm:w-full"
                />
                <div>
                  <h2 className="text-xl tracking-tight sm:text-2xl">
                    {s.nome}
                  </h2>
                  <p className="mt-3 leading-relaxed text-tinta-700">
                    {s.descricao}
                    {s.detalhe && (
                      <span className="text-tinta-500"> {s.detalhe}</span>
                    )}
                  </p>
                  {s.acao && (
                    <Link
                      href={s.acao.href}
                      className="mt-4 inline-block text-[0.9375rem] text-tinta-950 underline decoration-tinta-300 underline-offset-4 transition-colors hover:decoration-tinta-950"
                    >
                      {s.acao.texto}
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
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
