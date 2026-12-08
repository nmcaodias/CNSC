import type { Metadata } from "next";
import { clube } from "@/content/clube";
import {
  Aviso,
  ButtonLink,
  Card,
  PageHeader,
  Section,
  SectionTitle,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Contactos",
  description:
    "Morada, telefone, email e horário do Clube Náutico de Santa Cruz das Ribeiras, Lajes do Pico, ilha do Pico.",
  alternates: { canonical: "/contactos" },
};

const assuntos = [
  {
    titulo: "Quero ser sócio",
    texto: "Use o formulário de adesão — é o caminho mais rápido.",
    accao: { href: "/socios/adesao", rotulo: "Pedido de adesão" },
  },
  {
    titulo: "Quotas e pagamentos",
    texto: "Dúvidas sobre valores, anos em atraso ou recibos.",
    accao: {
      href: `mailto:${clube.contactos.emailSocios}`,
      rotulo: clube.contactos.emailSocios,
    },
  },
  {
    titulo: "Atividades e reservas",
    texto: "Aluguer de caiaques, visitas de grupos e cedência de espaços.",
    accao: {
      href: `mailto:${clube.contactos.email}`,
      rotulo: clube.contactos.email,
    },
  },
];

export default function Contactos() {
  const { lat, lng } = clube.coordenadas;
  // A proporção do bbox determina a do mapa: mais largo do que alto, para
  // encher o contentor. 1° de longitude vale cos(lat) de 1° de latitude.
  const altura = 0.013;
  const largura = (altura * 1.6) / Math.cos((lat * Math.PI) / 180);
  const mapa = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - largura}%2C${lat - altura}%2C${lng + largura}%2C${lat + altura}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <>
      <PageHeader
        sobretitulo="Contactos"
        titulo="Onde estamos e como falar connosco"
        descricao={`${clube.localidade}, freguesia das ${clube.freguesia}, concelho das ${clube.concelho}, ilha do ${clube.ilha}.`}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div>
            <SectionTitle>Contactos</SectionTitle>

            <dl className="mt-8 space-y-7">
              <div>
                <dt className="text-xs font-semibold tracking-wide text-basalto-600 uppercase">
                  Morada
                </dt>
                <dd className="mt-1.5 text-lg leading-relaxed text-basalto-900">
                  <address className="not-italic">
                    {clube.morada.linha1}
                    <br />
                    {clube.morada.linha2}
                    <br />
                    {clube.morada.codigoPostal} {clube.morada.localidade}
                    <br />
                    {clube.ilha}, {clube.regiao}
                  </address>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold tracking-wide text-basalto-600 uppercase">
                  Email geral
                </dt>
                <dd className="mt-1.5 text-lg">
                  <a
                    href={`mailto:${clube.contactos.email}`}
                    className="font-medium text-mar-800 underline-offset-4 hover:underline"
                  >
                    {clube.contactos.email}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold tracking-wide text-basalto-600 uppercase">
                  Email de sócios
                </dt>
                <dd className="mt-1.5 text-lg">
                  <a
                    href={`mailto:${clube.contactos.emailSocios}`}
                    className="font-medium text-mar-800 underline-offset-4 hover:underline"
                  >
                    {clube.contactos.emailSocios}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold tracking-wide text-basalto-600 uppercase">
                  Telefone
                </dt>
                <dd className="mt-1.5 text-lg">
                  <a
                    href={`tel:${clube.contactos.telefone.replace(/\s/g, "")}`}
                    className="font-medium text-mar-800 underline-offset-4 hover:underline"
                  >
                    {clube.contactos.telefoneFormatado}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold tracking-wide text-basalto-600 uppercase">
                  Horário da sede
                </dt>
                <dd className="mt-1.5">
                  <ul className="space-y-1 text-basalto-900">
                    {clube.horario.map((h) => (
                      <li key={h.dias} className="flex justify-between gap-6">
                        <span>{h.dias}</span>
                        <span className="text-basalto-700">{h.horas}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold tracking-wide text-basalto-600 uppercase">
                  Redes sociais
                </dt>
                <dd className="mt-2 flex flex-wrap gap-3">
                  <a
                    href={clube.redes.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-mar-900/15 px-4 text-sm font-medium text-mar-800 hover:bg-areia-100"
                  >
                    Instagram
                    <span className="sr-only">(abre noutro separador)</span>
                  </a>
                  <a
                    href={clube.redes.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-mar-900/15 px-4 text-sm font-medium text-mar-800 hover:bg-areia-100"
                  >
                    Facebook
                    <span className="sr-only">(abre noutro separador)</span>
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-10">
              <Aviso tom="atencao" titulo="Dados a confirmar">
                Morada, telefone, emails e coordenadas são valores de exemplo.
                Atualize-os em{" "}
                <code className="rounded bg-white/60 px-1 py-0.5 text-xs">
                  src/content/clube.ts
                </code>
                .
              </Aviso>
            </div>
          </div>

          <div>
            <div className="overflow-hidden rounded-xl border border-mar-900/10">
              <iframe
                src={mapa}
                title={`Mapa com a localização aproximada do clube em ${clube.localidade}`}
                referrerPolicy="no-referrer-when-downgrade"
                className="h-96 w-full border-0 lg:h-[30rem]"
              />
            </div>
            <p className="mt-3 text-sm text-basalto-600">
              Mapa © colaboradores do{" "}
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                OpenStreetMap
              </a>
              . Localização aproximada, a confirmar.
            </p>
          </div>
        </div>
      </Section>

      {/* Encaminhamento por assunto */}
      <div className="bg-areia-50">
        <Section>
          <SectionTitle>Qual é o assunto?</SectionTitle>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {assuntos.map((a) => (
              <li key={a.titulo}>
                <Card className="flex h-full flex-col">
                  <h3 className="font-display text-lg font-semibold text-mar-900">
                    {a.titulo}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-basalto-700">
                    {a.texto}
                  </p>
                  <ButtonLink
                    href={a.accao.href}
                    variante="claro"
                    className="mt-5 self-start break-all"
                  >
                    {a.accao.rotulo}
                  </ButtonLink>
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </>
  );
}
