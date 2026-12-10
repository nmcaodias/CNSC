/**
 * Serviços do clube, tal como no site anterior.
 */

export type Servico = {
  slug: string;
  nome: string;
  descricao: string;
  detalhe?: string;
  /** Ligação para o sítio do site onde o serviço se resolve, quando existe. */
  acao?: { texto: string; href: string };
};

export const resumoServicos =
  "O clube disponibiliza um conjunto de serviços práticos e de apoio aos seus sócios e à comunidade náutica das Ribeiras.";

export const servicos: readonly Servico[] = [
  {
    slug: "apoio-socios",
    nome: "Apoio a Sócios",
    descricao: "Informação, esclarecimentos e apoio na relação com o clube.",
    detalhe:
      "A secretaria responde a dúvidas sobre inscrição, quotas, participação nas atividades e documentação do clube.",
    acao: { texto: "Falar com a secretaria", href: "/contactos" },
  },
  {
    slug: "quotas-adesao",
    nome: "Quotas e Adesão",
    descricao:
      "Processo de adesão simples e transparente. Quota anual para acesso a tudo.",
    detalhe:
      "A adesão e o pagamento da quota podem ser feitos online, nesta página, ou presencialmente na sede.",
    acao: { texto: "Pedido de adesão", href: "/socios/adesao" },
  },
  {
    slug: "calendario",
    nome: "Calendarização de Atividades",
    descricao:
      "Programa anual de treinos, provas, eventos e formação disponível para consulta.",
    acao: { texto: "Ver provas e encontros", href: "/atividades" },
  },
  {
    slug: "embarcacoes",
    nome: "Utilização de Embarcações",
    descricao:
      "Informação sobre disponibilidade e condições de acesso para sócios qualificados.",
    detalhe:
      "O acesso às embarcações depende de qualificação prévia e das condições de mar do dia.",
  },
  {
    slug: "pesca-ludica",
    nome: "Pesca Lúdica",
    descricao:
      "Apoio e informação sobre licenciamento de pesca lúdica nos Açores.",
  },
  {
    slug: "contacto",
    nome: "Contacto e Esclarecimentos",
    descricao:
      "A secretaria está disponível por email e presencialmente na sede.",
    acao: { texto: "Ver contactos", href: "/contactos" },
  },
] as const;
