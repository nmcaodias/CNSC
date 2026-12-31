import type { Metadata } from "next";
import { clube } from "@/content/clube";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description:
    "Como o Clube Náutico de Santa Cruz das Ribeiras trata os dados pessoais dos sócios e dos visitantes do site.",
  alternates: { canonical: "/privacidade" },
};

/** Mude a data sempre que mudar o texto. */
const ATUALIZADA = "31 de dezembro de 2026";

const seccoes = [
  {
    titulo: "Quem trata os seus dados",
    paragrafos: [
      `O ${clube.nome}, com sede em ${clube.morada.linha1}, ${clube.morada.codigoPostal} ${clube.morada.localidade}, NIF ${clube.identificacao.nif}. É uma associação sem fins lucrativos e quem responde pelos dados é a Direção.`,
      `Para qualquer questão sobre dados pessoais, escreva para ${clube.contactos.email}.`,
    ],
  },
  {
    titulo: "Que dados recolhemos",
    paragrafos: [
      "Pedido de adesão: nome, data de nascimento, email, telefone, morada e categoria de sócio. Se quiser, também o NIF, as modalidades de interesse e uma mensagem.",
      "Quotas: o nome de quem paga e a descrição da transferência, tal como aparecem no extrato do banco. Se nos avisar do pagamento pelo site, também o nome do sócio, o email, os anos pagos e a data. O telemóvel, o NIF, o número de sócio e o comprovativo são opcionais.",
      "Caixa de sugestões: o texto e, só se os quiser deixar, o nome e o email.",
      "Pedido de patrocínio: o nome da empresa, a pessoa de contacto, o email ou telefone e a mensagem.",
      "Não recebemos pagamentos no site nem recolhemos dados de cartões. Também não pedimos dados de saúde: se houver algo que devamos saber antes de ir ao mar, diga-o em pessoa a quem dirige a atividade.",
    ],
  },
  {
    titulo: "Menores",
    paragrafos: [
      "O pedido de adesão de quem tem menos de 18 anos é feito com o encarregado de educação, cujo nome também guardamos. É ele quem pode pedir para ver, corrigir ou apagar os dados do menor.",
    ],
  },
  {
    titulo: "Para que os usamos, e com que fundamento",
    paragrafos: [
      "Gerir a inscrição, as quotas e a vida associativa, incluindo as convocatórias da Assembleia Geral: é necessário à relação entre o clube e o sócio, nos termos dos Estatutos.",
      "Inscrever atletas em provas e fazer os seguros: é necessário para poderem participar.",
      "Fazer a contabilidade e prestar contas: são obrigações legais.",
      "Responder a sugestões e a pedidos de patrocínio: foi quem escreveu que nos contactou.",
      "Proteger os formulários contra abusos: é do interesse do clube e de quem os usa.",
      "Para tudo o resto pedimos antes o seu consentimento, que pode retirar a qualquer momento.",
    ],
  },
  {
    titulo: "Durante quanto tempo",
    paragrafos: [
      "Dados de sócio: enquanto durar a inscrição. Depois guardamos só o que a lei obrigar.",
      "Documentos da contabilidade: dez anos, o prazo legal.",
      "Pedidos de adesão que não avançam, sugestões e pedidos de patrocínio: até um ano.",
      "Proteção dos formulários: dois dias para o número de pedidos de cada ligação à internet e de cada email, e 30 dias para evitar pedidos de adesão repetidos. Ficam cifrados, sem o endereço nem o email à vista.",
    ],
  },
  {
    titulo: "Quem tem acesso",
    paragrafos: [
      "No clube, só quem trata dos sócios, das contas ou do assunto sobre o qual nos escreveu.",
      "Fora do clube, só quando é preciso: federações, associações desportivas e seguradoras, para as provas; entidades públicas, quando a lei o exige.",
      "O site usa três serviços, que tratam os dados apenas por conta do clube: a Google, onde ficam a folha dos pedidos e os documentos; a Resend, que envia os emails; e o Netlify, onde o site está alojado. Podem tratar dados fora da União Europeia, com as garantias que o Regulamento Geral sobre a Proteção de Dados exige.",
      "Não vendemos nem cedemos dados pessoais para fins comerciais.",
    ],
  },
  {
    titulo: "Contas, resultados e fotografias",
    paragrafos: [
      "O site mostra o que é próprio da vida pública do clube: os órgãos sociais, os resultados das provas, as contas e fotografias das atividades. Nas páginas das contas, as pessoas singulares não aparecem pelo nome.",
      `Se aparece numa fotografia e prefere que a retiremos, escreva para ${clube.contactos.email}. No caso de crianças, basta o pedido dos pais.`,
    ],
  },
  {
    titulo: "Os seus direitos",
    paragrafos: [
      "Pode pedir para ver, corrigir, apagar ou receber os seus dados, limitar o que fazemos com eles ou opor-se.",
      `Basta escrever para ${clube.contactos.email}. Respondemos no prazo de um mês.`,
      "Se achar que os seus direitos não foram respeitados, pode apresentar queixa à Comissão Nacional de Proteção de Dados (CNPD).",
    ],
  },
  {
    titulo: "Cookies e serviços externos",
    paragrafos: [
      "Este site não usa cookies de publicidade nem de análise de tráfego.",
      "O mapa da página de contactos vem do OpenStreetMap, que recebe o endereço IP de quem abre essa página. Os documentos do clube abrem no Google Drive, com as regras da Google.",
    ],
  },
];

export default function Privacidade() {
  return (
    <>
      <PageHeader
        sobretitulo="Legal"
        titulo="Política de privacidade"
        descricao="Que dados recolhemos, para quê e durante quanto tempo."
      />

      <Section>
        <div className="mx-auto max-w-2xl">
          <div className="space-y-10">
            {seccoes.map((s) => (
              <section key={s.titulo}>
                <h2 className="text-2xl font-medium tracking-tight text-tinta-950">
                  {s.titulo}
                </h2>
                <div className="mt-4 space-y-4 leading-relaxed text-tinta-700">
                  {s.paragrafos.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-12 border-t border-tinta-200 pt-6 text-sm text-tinta-500">
            Atualizada a {ATUALIZADA}.
          </p>
        </div>
      </Section>
    </>
  );
}
