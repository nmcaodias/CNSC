import type { Metadata } from "next";
import { clube } from "@/content/clube";
import { Aviso, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description:
    "Como o Clube Náutico de Santa Cruz das Ribeiras trata os dados pessoais dos sócios e dos visitantes do site.",
  alternates: { canonical: "/privacidade" },
};

const seccoes = [
  {
    titulo: "Quem trata os seus dados",
    paragrafos: [
      `O responsável pelo tratamento é o ${clube.nome}, com sede em ${clube.morada.linha1}, ${clube.morada.codigoPostal} ${clube.morada.localidade}, NIF ${clube.identificacao.nif}.`,
      `Para qualquer questão sobre dados pessoais, escreva para ${clube.contactos.email}.`,
    ],
  },
  {
    titulo: "Que dados recolhemos",
    paragrafos: [
      "No pedido de adesão: nome, data de nascimento, email, telefone, morada, código postal, localidade, categoria de sócio pretendida e, opcionalmente, NIF, modalidades de interesse, mensagem livre e nome do encarregado de educação, no caso de menores.",
      "No pagamento de quotas: o nome do ordenante e o descritivo da transferência, tal como aparecem no extrato bancário, e, se nos avisar pelo site, o nome, o email e, se os indicar, o telemóvel, o NIF e o número de sócio, os anos pagos, a data da transferência e o comprovativo.",
      "Na caixa de sugestões: o texto da sugestão e, só se os quiser deixar, o nome e o email. Servem para a Direção ler a sugestão e, se for o caso, responder.",
      "Não recebemos pagamentos online nem recolhemos dados de cartão.",
    ],
  },
  {
    titulo: "Para que usamos os dados",
    paragrafos: [
      "Gerir a inscrição e o registo de sócios, cobrar quotas e emitir os respetivos comprovativos.",
      "Comunicar convocatórias de Assembleia Geral, avisos sobre atividades e informações relevantes para a vida do clube.",
      "Cumprir obrigações legais e contabilísticas aplicáveis às associações.",
      "Confirmar, por email, que recebemos o seu pedido de adesão ou o seu aviso de quota paga, com a referência e os passos seguintes.",
      "Proteger os formulários do site contra abusos: guardamos durante dois dias, de forma cifrada e sem o próprio endereço, o número de pedidos feitos de cada ligação à internet e de cada email; e, durante 30 dias, uma marca cifrada de cada pedido de adesão, para não o registar duas vezes. Não servem para identificar ninguém.",
    ],
  },
  {
    titulo: "Com que fundamento",
    paragrafos: [
      "A execução da relação associativa e o cumprimento dos estatutos, quanto à gestão de sócios e à cobrança de quotas.",
      "O cumprimento de obrigações legais, quanto à conservação de registos contabilísticos.",
      "O seu consentimento, quanto ao envio de comunicações não essenciais. Pode retirá-lo a qualquer momento, sem afetar a licitude do tratamento anterior.",
    ],
  },
  {
    titulo: "Durante quanto tempo",
    paragrafos: [
      "Os dados de sócio são conservados enquanto durar a inscrição e, depois disso, pelo prazo necessário ao cumprimento de obrigações legais.",
      "Os registos contabilísticos são conservados pelo prazo legalmente exigido.",
      "Os pedidos de adesão não concretizados são eliminados ao fim de um ano.",
    ],
  },
  {
    titulo: "Com quem partilhamos",
    paragrafos: [
      "Com as federações e associações desportivas, quando necessário à inscrição em provas.",
      "Com entidades públicas, quando a lei o exija.",
      "Os pedidos de adesão e os avisos de quota paga feitos no site ficam numa folha de cálculo do clube, no Google Drive, e seguem por email para o endereço geral do clube, pelo serviço Resend, que também envia a confirmação para o seu email. As marcas contra abusos ficam no Netlify, onde o site está alojado. A Google, a Resend e o Netlify tratam-nos apenas por conta do clube.",
      "Não vendemos nem cedemos dados pessoais para fins comerciais.",
    ],
  },
  {
    titulo: "Os seus direitos",
    paragrafos: [
      "Pode pedir acesso, retificação, apagamento, limitação ou portabilidade dos seus dados, e opor-se a determinados tratamentos.",
      `Para exercer qualquer destes direitos, escreva para ${clube.contactos.email}. Respondemos no prazo de um mês.`,
      "Se considerar que os seus direitos não foram respeitados, pode apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD).",
    ],
  },
  {
    titulo: "Cookies",
    paragrafos: [
      "Este site não usa cookies de publicidade nem de análise de tráfego.",
      "O mapa da página de contactos é carregado a partir do OpenStreetMap, que recebe o seu endereço IP ao servir as imagens.",
    ],
  },
];

export default function Privacidade() {
  return (
    <>
      <PageHeader
        sobretitulo="Legal"
        titulo="Política de privacidade"
        descricao="Como tratamos os dados pessoais de sócios e visitantes."
      />

      <Section>
        <div className="mx-auto max-w-2xl">
          <Aviso tom="atencao" titulo="Texto por rever">
            Este documento é um ponto de partida, não aconselhamento jurídico.
            Antes de publicar, deve ser revisto por quem acompanha o clube e
            ajustado à realidade do tratamento de dados que é efetivamente
            feito.
          </Aviso>

          <div className="mt-10 space-y-10">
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
        </div>
      </Section>
    </>
  );
}
