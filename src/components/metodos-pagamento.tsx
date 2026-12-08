import { clube } from "@/content/clube";
import { Card } from "@/components/ui";

/** Cartões de confiança: métodos aceites e alternativa por transferência. */
export function MetodosPagamento() {
  return (
    <Card className="bg-areia-50">
      <h2 className="font-display text-lg font-semibold text-mar-900">
        Como pode pagar
      </h2>
      <ul className="mt-4 space-y-3 text-sm text-basalto-800">
        <li className="flex gap-3">
          <Marca>MB WAY</Marca>
          <span className="leading-relaxed">
            Confirma no telemóvel. Pagamento imediato, até 5000 €.
          </span>
        </li>
        <li className="flex gap-3">
          <Marca>Multibanco</Marca>
          <span className="leading-relaxed">
            Recebe entidade e referência para pagar no homebanking ou no ATM.
            A confirmação pode demorar algumas horas.
          </span>
        </li>
        <li className="flex gap-3">
          <Marca>Cartão</Marca>
          <span className="leading-relaxed">
            Débito ou crédito, com confirmação imediata.
          </span>
        </li>
      </ul>

      <div className="mt-6 border-t border-mar-900/10 pt-5 text-sm leading-relaxed text-basalto-700">
        <p className="font-medium text-basalto-900">
          Prefere transferência bancária?
        </p>
        <p className="mt-1">
          IBAN {clube.identificacao.iban}. Indique o seu nome na descrição e
          envie o comprovativo para{" "}
          <a
            href={`mailto:${clube.contactos.emailSocios}`}
            className="font-medium text-coral-700 underline underline-offset-4"
          >
            {clube.contactos.emailSocios}
          </a>
          .
        </p>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-basalto-600">
        Os pagamentos são processados pela Stripe. O clube não guarda dados de
        cartão nem tem acesso a eles.
      </p>
    </Card>
  );
}

function Marca({ children }: { children: string }) {
  return (
    <span className="inline-flex h-6 shrink-0 items-center rounded border border-mar-300 bg-white px-2 text-xs font-semibold text-mar-800">
      {children}
    </span>
  );
}
