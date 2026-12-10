import type { Metadata } from "next";
import { clube } from "@/content/clube";
import { FormularioContacto } from "@/components/formulario-contacto";
import { Aviso, PageHeader, Section, SectionTitle } from "@/components/ui";
import { Foto } from "@/components/foto";
import { fotos } from "@/content/fotos";

export const metadata: Metadata = {
  title: "Contactos",
  description: `Morada, emails por departamento e formulário de contacto do Clube Náutico de Santa Cruz das Ribeiras, ${clube.morada.linha1}, ${clube.concelho}.`,
  alternates: { canonical: "/contactos" },
};

export default function Contactos() {
  const { lat, lng } = clube.coordenadas;
  // A proporção do bbox determina a do mapa: mais largo do que alto, para
  // encher o contentor. 1° de longitude vale cos(lat) de 1° de latitude.
  const altura = 0.013;
  const largura = (altura * 1.6) / Math.cos((lat * Math.PI) / 180);
  const mapa = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - largura}%2C${lat - altura}%2C${lng + largura}%2C${lat + altura}&layer=mapnik&marker=${lat}%2C${lng}`;

  const emails = [
    { rotulo: "Geral", valor: clube.contactos.email },
    { rotulo: "Sócios e quotas", valor: clube.contactos.emailSocios },
    { rotulo: "Presidência", valor: clube.contactos.emailPresidente },
  ];

  return (
    <>
      <PageHeader
        sobretitulo="Contactos"
        titulo="Fale connosco"
        descricao="A secretaria responde por email e recebe presencialmente na sede. Para assuntos específicos, use o endereço do departamento."
      />

      <Section>
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* Coordenadas */}
          <div className="space-y-12">
            <div>
              <p className="rotulo">Sede</p>
              <address className="mt-4 text-lg leading-relaxed text-tinta-900 not-italic">
                {clube.morada.linha1}
                <br />
                {clube.morada.codigoPostal} {clube.morada.localidade}
                <br />
                <span className="text-tinta-500">
                  Ilha do {clube.ilha} · {clube.regiao}
                </span>
              </address>
            </div>

            <div>
              <p className="rotulo">Email</p>
              <dl className="mt-4 divide-y divide-tinta-200 border-y border-tinta-200">
                {emails.map((e) => (
                  <div
                    key={e.valor}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5"
                  >
                    <dt className="text-[0.9375rem] text-tinta-500">
                      {e.rotulo}
                    </dt>
                    <dd>
                      <a
                        href={`mailto:${e.valor}`}
                        className="text-[0.9375rem] break-all text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
                      >
                        {e.valor}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <p className="rotulo">Departamentos</p>
              <dl className="mt-4 divide-y divide-tinta-200 border-y border-tinta-200">
                {clube.departamentos.map((d) => (
                  <div
                    key={d.nome}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5"
                  >
                    <dt className="text-[0.9375rem] text-tinta-500">
                      {d.nome}
                    </dt>
                    <dd>
                      <a
                        href={`mailto:${d.email}`}
                        className="text-[0.9375rem] break-all text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
                      >
                        {d.email}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <p className="rotulo">Redes</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={clube.redes.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-tinta-300 px-5 text-[0.9375rem] font-medium text-tinta-950 transition-colors hover:border-tinta-950"
                >
                  Instagram
                  <span className="sr-only">(abre noutro separador)</span>
                </a>
                {clube.redes.facebook && (
                  <a
                    href={clube.redes.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-full border border-tinta-300 px-5 text-[0.9375rem] font-medium text-tinta-950 transition-colors hover:border-tinta-950"
                  >
                    Facebook
                    <span className="sr-only">(abre noutro separador)</span>
                  </a>
                )}
              </div>
            </div>

            <Aviso tom="atencao" titulo="Dados por confirmar">
              Falta o número de telefone, o NIF e o IBAN do clube, e o ponto
              exato da sede no mapa. Preencha-os em{" "}
              <code className="font-mono text-xs">src/content/clube.ts</code>.
            </Aviso>
          </div>

          {/* Formulário */}
          <FormularioContacto />
        </div>
      </Section>

      {/* Mapa */}
      <Section className="border-t border-tinta-200 !pt-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionTitle rotulo="Onde estamos">
              {clube.localidade}, ilha do {clube.ilha}
            </SectionTitle>
            <p className="mt-6 leading-relaxed text-tinta-700">
              Santa Cruz das Ribeiras fica na costa sul da ilha do Pico, na
              freguesia das Ribeiras, concelho das Lajes do Pico. A sede é no{" "}
              {clube.morada.linha1}.
            </p>
            <p className="mt-6 text-sm text-tinta-500">
              Mapa © colaboradores do{" "}
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                OpenStreetMap
              </a>
              . Localização aproximada.
            </p>
          </div>

          <div>
            <div className="mb-8 space-y-4">
              <Foto
                foto={fotos.aldeia}
                proporcao="paisagem"
                sizes="(min-width: 1024px) 40rem, 100vw"
              />
              <div className="grid grid-cols-2 gap-4">
                <Foto
                  foto={fotos.vilaEOPorto}
                  proporcao="paisagem"
                  sizes="(min-width: 1024px) 20rem, 45vw"
                />
                <Foto
                  foto={fotos.ruaDaVila}
                  proporcao="paisagem"
                  sizes="(min-width: 1024px) 20rem, 45vw"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-tinta-200">
              <iframe
              src={mapa}
              title={`Mapa com a localização aproximada do clube em ${clube.localidade}`}
              referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full border-0 lg:h-[24rem]"
              />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
