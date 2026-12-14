export interface ManagementLetter {
  month: string;
  year: number;
  pages: number;
  url: string;
  badge?: string;
}

const LINKEDIN_FEED_URL =
  "https://www.linkedin.com/company/nucleo-de-financas-insper/posts/";

export const MANAGEMENT_LETTERS: ManagementLetter[] = [
  {
    month: "Novembro",
    year: 2026,
    pages: 14,
    url: LINKEDIN_FEED_URL,
    badge: "Mais recente",
  },
  {
    month: "Outubro",
    year: 2026,
    pages: 11,
    url: "https://www.linkedin.com/posts/nucleo-de-financas-insper_carta-do-gestor-nf-prospecta-fim-outubro-activity-7523370928278503424-NkfP",
  },
  {
    month: "Setembro",
    year: 2026,
    pages: 10,
    url: "https://www.linkedin.com/posts/nucleo-de-financas-insper_carta-do-gestor-nf-prospecta-fim-setembro-activity-7513322409966522368-I1wz",
  },
  {
    month: "Agosto",
    year: 2026,
    pages: 13,
    url: LINKEDIN_FEED_URL,
  },
  {
    month: "Julho",
    year: 2026,
    pages: 10,
    url: LINKEDIN_FEED_URL,
  },
  {
    month: "Junho",
    year: 2026,
    pages: 12,
    url: "https://pt.linkedin.com/posts/nucleo-de-financas-insper_carta-do-gestor-nf-prospecta-fim-junho-activity-7482439389407670273-fj4Z",
  },
  {
    month: "Maio",
    year: 2026,
    pages: 24,
    url: "https://pt.linkedin.com/posts/nucleo-de-financas-insper_carta-do-gestor-nf-prospecta-fim-maio-de-activity-7473070239715450880-Ipk-",
  },
  {
    month: "Abril",
    year: 2026,
    pages: 23,
    url: "https://pt.linkedin.com/posts/nucleo-de-financas-insper_carta-do-gestor-nf-prospecta-fim-abril-activity-7462830773872623617-sRzi",
  },
  {
    month: "Março",
    year: 2026,
    pages: 19,
    url: "https://pt.linkedin.com/posts/nucleo-de-financas-insper_carta-do-gestor-nf-prospecta-fim-mar%C3%A7o-activity-7450897238874091520-3sW0",
  },
  {
    month: "Fevereiro",
    year: 2026,
    pages: 16,
    url: "https://pt.linkedin.com/posts/nucleo-de-financas-insper_carta-do-gestor-nf-prospecta-fim-fevereiro-activity-7440025077317976065-nGkG",
    badge: "Primeira carta",
  },
];
