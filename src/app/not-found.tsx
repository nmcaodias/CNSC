import { ButtonLink, Section } from "@/components/ui";

export default function NaoEncontrado() {
  return (
    <Section>
      <div className="max-w-2xl py-10">
        <p className="rotulo">Erro 404</p>
        <h1 className="mt-5 text-[2.5rem] leading-[1.05] sm:text-6xl">
          Esta página não existe
        </h1>
        <p className="mt-7 text-lg leading-relaxed text-tinta-700">
          A ligação pode estar errada ou a página pode ter mudado de sítio.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/">Voltar ao início</ButtonLink>
          <ButtonLink href="/contactos" variante="secundario">
            Contactar o clube
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
