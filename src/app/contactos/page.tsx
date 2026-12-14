import type { Metadata } from "next";
import { clube } from "@/content/clube";
import { PageHeader, Section, SectionTitle } from "@/components/ui";
import { Foto } from "@/components/foto";
import { fotos } from "@/content/fotos";

export const metadata: Metadata = {
  title: "Contactos",
  description: `Emails por área e morada do Clube Náutico de Santa Cruz das Ribeiras, ${clube.morada.linha1}, ${clube.concelho}.`,
  alternates: { canonical: "/contactos" },
};

const ligacao =
  "break-all text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950";

const botaoRede =
  "inline-flex min-h-11 items-center rounded-full border border-tinta-300 px-5 text-[0.9375rem] font-medium text-tinta-950 transition-colors hover:border-tinta-950";

export default function Contactos() {
  const { lat, lng } = clube.coordenadas;
  // A proporção do bbox determina a do mapa: mais largo do que alto, para
  // encher o contentor. 1° de longitude vale cos(lat) de 1° de latitude.
  const altura = 0.013;
  const largura = (altura * 1.6) / Math.cos((lat * Math.PI) / 180);
  const mapa = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - largura}%2C${lat - altura}%2C${lng + largura}%2C${lat + altura}&layer=mapnik&marker=${lat}%2C${lng}`;

  const enderecos = [
    {
      nome: "Sócios e quotas",
      email: clube.contactos.emailSocios,
      para: "Inscrição, quotas e comprovativos de pagamento",
    },
    ...clube.departamentos,
    {
      nome: "Presidência",
      email: clube.contactos.emailPresidente,
      para: "Assuntos institucionais e parcerias",
    },
  ];

  // Enquanto o número estiver por confirmar, a linha do telefone não aparece.
  const numero: string = clube.contactos.telefone;
  const telefone = numero === "A CONFIRMAR" ? "" : numero;

  return (
    <>
      <PageHeader
        sobretitulo="Contactos"
        titulo="Fale connosco"
        descricao="O clube responde por email. Escreva para o endereço geral ou, se o assunto for de uma área, diretamente para quem trata dele."
      />

      <Section>
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Endereço geral, morada e redes */}
          <div className="space-y-12">
            <div>
              <p className="rotulo">Escreva-nos</p>
              <a
                href={`mailto:${clube.contactos.email}`}
                className={`mt-4 inline-block text-2xl font-medium tracking-tight sm:text-[1.75rem] ${ligacao}`}
              >
                {clube.contactos.email}
              </a>
              <p className="mt-3 leading-relaxed text-tinta-700">
                Para dúvidas, pedidos e tudo o que não saiba a quem enviar.
              </p>
              {telefone && (
                <p className="mt-6 text-lg text-tinta-900">
                  <span className="text-tinta-500">Telefone </span>
                  <a
                    href={`tel:${telefone.replace(/\s/g, "")}`}
                    className={ligacao}
                  >
                    {telefone}
                  </a>
                </p>
              )}
            </div>

            <div>
              <p className="rotulo">Sede</p>
              <address className="mt-4 text-lg leading-relaxed text-tinta-900 not-italic">
                {clube.nome}
                <br />
                {clube.morada.linha1}, {clube.morada.linha2}
                <br />
                {clube.morada.codigoPostal} {clube.morada.localidade}
                <br />
                <span className="text-tinta-500">
                  Ilha do {clube.ilha} · {clube.regiao}
                </span>
              </address>
            </div>

            <div>
              <p className="rotulo">Redes</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={clube.redes.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={botaoRede}
                >
                  Instagram
                  <span className="sr-only">(abre noutro separador)</span>
                </a>
                {clube.redes.facebook && (
                  <a
                    href={clube.redes.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={botaoRede}
                  >
                    Facebook
                    <span className="sr-only">(abre noutro separador)</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Endereços por área */}
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-tinta-950">
              Para quem escrever
            </h2>
            <p className="mt-3 leading-relaxed text-tinta-700">
              Cada área tem o seu endereço. Escrever diretamente poupa um
              reencaminhamento.
            </p>
            <dl className="mt-8 divide-y divide-tinta-200 border-y border-tinta-200">
              {enderecos.map((e) => (
                <div
                  key={e.email}
                  className="grid gap-x-8 gap-y-1.5 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline"
                >
                  <dt>
                    <span className="block font-medium text-tinta-950">
                      {e.nome}
                    </span>
                    <span className="mt-0.5 block text-[0.9375rem] text-tinta-500">
                      {e.para}
                    </span>
                  </dt>
                  <dd className="text-[0.9375rem]">
                    <a href={`mailto:${e.email}`} className={ligacao}>
                      {e.email}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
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
