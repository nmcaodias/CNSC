import type { Metadata } from "next";
import Link from "next/link";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { clube } from "@/content/clube";
import { formatarEuros } from "@/lib/format";
import { ButtonLink, Card, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pagamento",
  description: "Confirmação do pagamento ao Clube Náutico de Santa Cruz das Ribeiras.",
  robots: { index: false, follow: false },
};

type Procura = Promise<{ sessao?: string }>;

export default async function Sucesso({
  searchParams,
}: {
  searchParams: Procura;
}) {
  const { sessao: id } = await searchParams;
  const stripe = getStripe();

  if (!id || !stripe) {
    return (
      <Estado
        tom="neutro"
        titulo="Não encontrámos este pagamento"
        texto="O endereço não indica nenhuma sessão de pagamento válida. Se já pagou, não repita: verifique o email de confirmação ou contacte o clube."
      />
    );
  }

  let sessao: Stripe.Checkout.Session;
  try {
    sessao = await stripe.checkout.sessions.retrieve(id, {
      expand: ["payment_intent"],
    });
  } catch {
    return (
      <Estado
        tom="neutro"
        titulo="Não encontrámos este pagamento"
        texto="A sessão de pagamento não existe ou expirou. Se o valor foi debitado, contacte o clube com a data e a hora da operação."
      />
    );
  }

  const referencia = sessao.metadata?.referencia ?? sessao.client_reference_id;
  const total = sessao.amount_total ?? 0;
  const ehAdesao = sessao.metadata?.tipo === "adesao";

  // Multibanco: a sessão fecha mas o pagamento fica a aguardar a referência.
  const intencao =
    typeof sessao.payment_intent === "object" ? sessao.payment_intent : null;
  const multibanco =
    intencao?.next_action?.type === "multibanco_display_details"
      ? intencao.next_action.multibanco_display_details
      : null;

  if (sessao.payment_status === "paid") {
    return (
      <Estado
        tom="sucesso"
        titulo={ehAdesao ? "Inscrição recebida e paga" : "Quota paga"}
        texto={
          ehAdesao
            ? "Obrigado. A direção vai validar o pedido e entra em contacto por email para confirmar a inscrição e o número de sócio."
            : "Obrigado. A sua quota fica registada como paga. Enviámos o comprovativo para o email indicado."
        }
        referencia={referencia}
        total={total}
      />
    );
  }

  if (multibanco) {
    return (
      <Section>
        <div className="mx-auto max-w-2xl">
          <Marcador tom="pendente" />
          <h1 className="mt-6 text-[2rem] leading-[1.1] sm:text-5xl">
            Falta pagar a referência
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-tinta-700">
            Gerámos uma referência Multibanco. Use estes dados no homebanking
            ou num caixa automático. Assim que o pagamento entrar, fica tudo
            tratado — não precisa de voltar a este site.
          </p>

          <Card className="mt-8 bg-tinta-50">
            <dl className="divide-y divide-tinta-200">
              <Linha rotulo="Entidade" valor={multibanco.entity ?? "—"} mono />
              <Linha
                rotulo="Referência"
                valor={multibanco.reference ?? "—"}
                mono
              />
              <Linha rotulo="Valor" valor={formatarEuros(total)} />
              {referencia && (
                <Linha rotulo="Pedido" valor={referencia} mono />
              )}
            </dl>
          </Card>

          <p className="mt-6 text-sm leading-relaxed text-tinta-500">
            A referência tem validade limitada. Se expirar antes de pagar,
            repita o processo ou contacte o clube. Guardámos também estes dados
            no email de confirmação da Stripe.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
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

  return (
    <Estado
      tom="pendente"
      titulo="Pagamento a aguardar confirmação"
      texto="O pagamento foi iniciado mas ainda não está confirmado. Pode demorar algumas horas, consoante o método escolhido. Receberá um email assim que estiver concluído."
      referencia={referencia}
      total={total}
    />
  );
}

function Linha({
  rotulo,
  valor,
  mono,
}: {
  rotulo: string;
  valor: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0">
      <dt className="text-sm text-tinta-700">{rotulo}</dt>
      <dd
        className={`text-lg font-medium tracking-tight text-tinta-950 ${
          mono ? "font-mono tracking-wide" : ""
        }`}
      >
        {valor}
      </dd>
    </div>
  );
}

function Marcador({ tom }: { tom: "sucesso" | "pendente" | "neutro" }) {
  const cfg = {
    sucesso: { cor: "bg-mar-600", rotulo: "Pago" },
    pendente: { cor: "bg-tinta-950", rotulo: "A aguardar" },
    neutro: { cor: "bg-tinta-400", rotulo: "Sem informação" },
  }[tom];

  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-tinta-50 py-1.5 pr-4 pl-2 text-sm font-medium text-tinta-700">
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 rounded-full ${cfg.cor}`}
      />
      {cfg.rotulo}
    </span>
  );
}

function Estado({
  tom,
  titulo,
  texto,
  referencia,
  total,
}: {
  tom: "sucesso" | "pendente" | "neutro";
  titulo: string;
  texto: string;
  referencia?: string | null;
  total?: number;
}) {
  return (
    <Section>
      <div className="mx-auto max-w-2xl">
        <Marcador tom={tom} />
        <h1 className="mt-6 text-[2rem] leading-[1.1] sm:text-5xl">
          {titulo}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-tinta-700">{texto}</p>

        {(referencia || total) && (
          <Card className="mt-8 bg-tinta-50">
            <dl className="divide-y divide-tinta-200">
              {referencia && (
                <Linha rotulo="Pedido" valor={referencia} mono />
              )}
              {typeof total === "number" && total > 0 && (
                <Linha rotulo="Valor" valor={formatarEuros(total)} />
              )}
            </dl>
          </Card>
        )}

        <p className="mt-8 text-sm leading-relaxed text-tinta-500">
          Qualquer questão, escreva para{" "}
          <a
            href={`mailto:${clube.contactos.emailSocios}`}
            className="font-medium text-mar-700 underline underline-offset-4"
          >
            {clube.contactos.emailSocios}
          </a>
          .
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" variante="secundario">
            Voltar ao início
          </ButtonLink>
          <Link
            href="/atividades"
            className="inline-flex min-h-11 items-center text-sm text-tinta-950 underline decoration-tinta-300 underline-offset-4 hover:decoration-tinta-950"
          >
            Ver as próximas atividades →
          </Link>
        </div>
      </div>
    </Section>
  );
}
