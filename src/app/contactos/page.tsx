import type { Metadata } from "next";
import { clube } from "@/content/clube";
import { FormularioContacto } from "@/components/formulario-contacto";
import { Aviso, Card, PageHeader, Section, SectionTitle } from "@/components/ui";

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

  return (
    <>
      <PageHeader
        sobretitulo="Contactos"
        titulo="Fale connosco"
        descricao="A secretaria responde por email e recebe presencialmente na sede. Para assuntos específicos, use o endereço do departamento."
      />

      {/* Contactos + formulário, sobre fundo escuro, como no site anterior */}
      <div className="bg-mar-900">
        <div className="container-page grid gap-14 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="rotulo text-ouro-300">Sede</p>
            <address className="mt-3 text-lg leading-relaxed text-white not-italic">
              {clube.morada.linha1} · {clube.morada.linha2}
              <br />
              {clube.morada.codigoPostal} {clube.morada.localidade}
              <br />
              Ilha do {clube.ilha} · {clube.regiao}
            </address>

            <p className="rotulo mt-9 text-ouro-300">Contactos</p>
            <ul className="mt-3 space-y-1.5 text-lg">
              {[
                clube.contactos.email,
                clube.contactos.emailPresidente,
                clube.contactos.emailSocios,
              ].map((email) => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    className="break-all text-mar-100 underline-offset-4 hover:text-white hover:underline"
                  >
                    {email}
                  </a>
                </li>
              ))}
            </ul>

            <p className="rotulo mt-9 text-ouro-300">Departamentos</p>
            <ul className="mt-3 space-y-1.5">
              {clube.departamentos.map((d) => (
                <li key={d.nome} className="text-mar-100">
                  <span className="text-white">{d.nome}</span> ·{" "}
                  <a
                    href={`mailto:${d.email}`}
                    className="break-all underline-offset-4 hover:text-white hover:underline"
                  >
                    {d.email}
                  </a>
                </li>
              ))}
            </ul>

            <p className="rotulo mt-9 text-ouro-300">Redes sociais</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={clube.redes.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center border border-white/35 px-5 font-cond text-sm tracking-[0.12em] text-white uppercase hover:bg-white/10"
              >
                Instagram
                <span className="sr-only">(abre noutro separador)</span>
              </a>
              {clube.redes.facebook && (
                <a
                  href={clube.redes.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center border border-white/35 px-5 font-cond text-sm tracking-[0.12em] text-white uppercase hover:bg-white/10"
                >
                  Facebook
                  <span className="sr-only">(abre noutro separador)</span>
                </a>
              )}
            </div>

            <div className="mt-10 border-l-2 border-ouro-400 bg-white/5 p-5">
              <h2 className="font-cond text-lg font-medium text-white">
                Venha visitar-nos
              </h2>
              <p className="mt-1.5 leading-relaxed text-mar-100">
                O clube tem as portas abertas à comunidade. Passe pela sede ou
                contacte-nos por email.
              </p>
            </div>
          </div>

          <FormularioContacto />
        </div>
      </div>

      {/* Mapa */}
      <Section>
        <SectionTitle rotulo="Onde estamos">
          {clube.localidade}, ilha do {clube.ilha}
        </SectionTitle>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <div>
            <div className="overflow-hidden border border-mar-900/10">
              <iframe
                src={mapa}
                title={`Mapa com a localização aproximada do clube em ${clube.localidade}`}
                referrerPolicy="no-referrer-when-downgrade"
                className="h-96 w-full border-0 lg:h-[26rem]"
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
              . Localização aproximada.
            </p>
          </div>

          <div className="space-y-6">
            <Card className="bg-areia-50">
              <h3 className="text-lg font-medium text-mar-900">Como chegar</h3>
              <p className="mt-2 text-sm leading-relaxed text-basalto-700">
                Santa Cruz das Ribeiras fica na costa sul da ilha do Pico, na
                freguesia das Ribeiras, concelho das Lajes do Pico. A sede é no{" "}
                {clube.morada.linha1}.
              </p>
            </Card>

            <Aviso tom="atencao" titulo="Dados por confirmar">
              Falta o número de telefone, o NIF e o IBAN do clube, e o ponto
              exato da sede no mapa. Preencha-os em{" "}
              <code className="bg-white/60 px-1 py-0.5 text-xs">
                src/content/clube.ts
              </code>
              .
            </Aviso>
          </div>
        </div>
      </Section>
    </>
  );
}
