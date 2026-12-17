import type { Metadata } from "next";
import { PageHeader, Section, Seta } from "@/components/ui";
import { Loja } from "@/components/loja";

export const metadata: Metadata = {
  title: "Loja do clube",
  description:
    "O Boné Companha e a T-shirt Companha do Clube Náutico de Santa Cruz das Ribeiras. Reserve o seu: o que a loja render vai para os botes, a formação e as provas.",
  alternates: { canonical: "/loja" },
};

export default function PaginaLoja() {
  return (
    <>
      <PageHeader
        sobretitulo="Loja"
        titulo="Para levar o clube consigo"
        descricao="O boné e a T-shirt das companhas, feitos para usar todos os dias. A primeira série ainda não tem preço: reserve e avisamos primeiro."
      />
      <Section>
        <Loja />
        <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-tinta-200 pt-8">
          <Seta href="/apoiar#patrocinadores">
            A sua empresa no boné das companhas
          </Seta>
          <Seta href="/transparencia">Para onde vai o dinheiro</Seta>
        </div>
      </Section>
    </>
  );
}
