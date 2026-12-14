export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  note?: string;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "2016",
    title: "Fundação",
    description:
      "Fundação do Núcleo de Finanças no Insper, em São Paulo, como liga voltada a aproximar alunos da realidade do mercado financeiro.",
  },
  {
    year: "2019",
    title: "Fundo Prospecta e cartas mensais",
    description:
      "Início da operação do Fundo Prospecta com publicação regular de cartas mensais elaboradas pelos membros.",
  },
  {
    year: "2020",
    title: "Marco de 100,09% desde 2019",
    description:
      "O Prospecta, fundo de investimentos teórico gerido pelos membros da entidade, registra 100,09% de rentabilidade acumulada desde 2019.",
    note: "Valores teóricos, sem contabilização de impostos, taxas de administração ou performance.",
  },
  {
    year: "2021",
    title: "Núcleo quantitativo",
    description:
      "Desenvolvimento de projetos de High Frequency Trading (HFT), algoritmos de reversão à média e long & short por cointegração com econometria e Machine Learning.",
  },
  {
    year: "2023",
    title: "11 empresas analisadas e visitas a bancos",
    description:
      "Analistas e trainees de Equity Research cobrem 11 companhias listadas em um único semestre. A liga realiza visitas institucionais ao Bradesco BBI e ao BNP Paribas.",
  },
  {
    year: "2024",
    title: "Market Makers e painel com Luis Stuhlberger",
    description:
      "Gravação do podcast Market Makers no Auditório Insper com Marcos Lisboa, painel com Luis Stuhlberger (Verde Asset), capacitação de Private Equity, evento com a Nomad e visita à Galápagos Capital.",
  },
  {
    year: "2025",
    title: "Prospecta FIM, primeiro projeto de M&A e BTG Pactual",
    description:
      "Reestruturação de Asset Management e criação do Prospecta FIM, primeiro projeto de M&A do NF (Rede D'Or × Fleury, com orientação da MAGMA), palestra de Roberto Sallouti (BTG Pactual) e visita à Turim.",
  },
  {
    year: "2026",
    title: "10 anos de liga e Cartas Mensais do FIM",
    description:
      "Publicação da primeira Carta Mensal do Prospecta FIM em fevereiro — seguida por edições mensais ao longo do ano —, consolidação da frente de Private Equity e celebração de uma década do NF.",
  },
];
