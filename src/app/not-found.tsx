import { ButtonLink, Section } from "@/components/ui";

export default function NaoEncontrado() {
  return (
    <Section>
      <div className="mx-auto max-w-xl py-10 text-center">
        <p className="font-display text-sm font-semibold tracking-[0.18em] text-coral-700 uppercase">
          Erro 404
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-mar-900">
          Esta página não existe
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-basalto-700">
          A ligação pode estar errada ou a página pode ter mudado de sítio.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variante="secundario">
            Voltar ao início
          </ButtonLink>
          <ButtonLink href="/contactos" variante="claro">
            Contactar o clube
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
