/**
 * Serviços prestados pelo clube a sócios, visitantes e grupos.
 * ⚠️ PREENCHER: preços e disponibilidade a validar pela direção.
 */

export type Servico = {
  slug: string;
  nome: string;
  descricao: string;
  precoSocio: string;
  precoPublico: string;
  nota?: string;
};

export const servicos: readonly Servico[] = [
  {
    slug: "varadouro",
    nome: "Varadouro e rampa de acesso ao mar",
    descricao:
      "Acesso à rampa, apoio na alagem e varagem de embarcações ligeiras e lugar de parqueamento em terra, por época ou por dia.",
    precoSocio: "Incluído na quota (lugar sujeito a disponibilidade)",
    precoPublico: "10 € / dia",
    nota: "Pedidos de lugar para a época devem ser feitos até 31 de março.",
  },
  {
    slug: "aluguer-caiaques",
    nome: "Aluguer de caiaques e SUP",
    descricao:
      "Caiaques individuais e duplos, pranchas de SUP, pagaias e coletes de salvação. Inclui briefing de segurança e indicação dos percursos recomendados para as condições do dia.",
    precoSocio: "5 € / hora",
    precoPublico: "12 € / hora",
    nota: "Sujeito a condições de mar. O clube pode suspender o aluguer sem aviso prévio.",
  },
  {
    slug: "cacifos",
    nome: "Cacifos e arrumação de equipamento",
    descricao:
      "Cacifos individuais para fatos, barbatanas e material de mergulho, com duches e vestiários no edifício do clube.",
    precoSocio: "15 € / época",
    precoPublico: "Não disponível",
  },
  {
    slug: "grupos-escolas",
    nome: "Visitas de escolas e grupos",
    descricao:
      "Programas de meio dia ou dia completo com iniciação ao remo, visita guiada à Casa dos Botes e sessão sobre a história baleeira da freguesia.",
    precoSocio: "—",
    precoPublico: "Orçamento sob consulta",
    nota: "Marcação com, no mínimo, três semanas de antecedência.",
  },
  {
    slug: "casa-dos-botes",
    nome: "Casa dos Botes — visita e cedência",
    descricao:
      "Visita ao abrigo histórico dos botes e cedência do espaço para sessões, apresentações e pequenos eventos culturais ligados ao mar.",
    precoSocio: "Visita gratuita",
    precoPublico: "Visita gratuita · Cedência sob consulta",
  },
  {
    slug: "apoio-regatas",
    nome: "Apoio logístico a provas",
    descricao:
      "Embarcação de apoio, balizagem de percursos, cronometragem e secretariado para provas organizadas por terceiros na costa das Ribeiras.",
    precoSocio: "—",
    precoPublico: "Orçamento sob consulta",
  },
] as const;
