/**
 * Serviços do clube, tal como no site anterior.
 */

export type Servico = {
  slug: string;
  nome: string;
  descricao: string;
  detalhe?: string;
  icone: "socios" | "quotas" | "calendario" | "embarcacoes" | "pesca" | "contacto";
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
    icone: "socios",
  },
  {
    slug: "quotas-adesao",
    nome: "Quotas e Adesão",
    descricao:
      "Processo de adesão simples e transparente. Quota anual para acesso a tudo.",
    detalhe:
      "A adesão e o pagamento da quota podem ser feitos online, nesta página, ou presencialmente na sede.",
    icone: "quotas",
  },
  {
    slug: "calendario",
    nome: "Calendarização de Atividades",
    descricao:
      "Programa anual de treinos, provas, eventos e formação disponível para consulta.",
    icone: "calendario",
  },
  {
    slug: "embarcacoes",
    nome: "Utilização de Embarcações",
    descricao:
      "Informação sobre disponibilidade e condições de acesso para sócios qualificados.",
    detalhe:
      "O acesso às embarcações depende de qualificação prévia e das condições de mar do dia.",
    icone: "embarcacoes",
  },
  {
    slug: "pesca-ludica",
    nome: "Pesca Lúdica",
    descricao:
      "Apoio e informação sobre licenciamento de pesca lúdica nos Açores.",
    icone: "pesca",
  },
  {
    slug: "contacto",
    nome: "Contacto e Esclarecimentos",
    descricao:
      "A secretaria está disponível por email e presencialmente na sede.",
    icone: "contacto",
  },
] as const;
