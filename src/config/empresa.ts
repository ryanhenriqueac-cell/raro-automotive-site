/**
 * DADOS COMERCIAIS — única fonte de verdade.
 * Campo `null` = ainda não confirmado. Em desenvolvimento aparece como
 * "pendente"; em produção simplesmente não é exibido. Nunca invente valores.
 */
export interface Horario {
  /** 0 = domingo, 1 = segunda ... 6 = sábado. */
  dias: number[];
  rotulo: string;
  /** Formato 24h: "08:00". */
  abre: string;
  fecha: string;
}

export interface Empresa {
  nome: string;
  nomeComercial: string;
  nomeAnterior: string;
  whatsapp: { numero: string; exibicao: string } | null;
  telefone: string | null;
  email: string | null;
  endereco: {
    rua: string;
    bairro: string;
    cidade: string;
    uf: string;
    cep: string;
  } | null;
  /** Ex.: [{ dias: [1, 2, 3, 4, 5], rotulo: "Segunda a sexta", abre: "08:00", fecha: "18:00" }] */
  horarios: Horario[] | null;
  /** Link do Google Maps usado em "Como chegar". */
  mapaLink: string | null;
  /** URL de incorporação (iframe) do Google Maps. */
  mapaEmbed: string | null;
  /** Link direto para avaliar a empresa no Google. */
  avaliarGoogle: string | null;
  /** Região atendida, usada no SEO local. Ex.: "Belo Horizonte". */
  regiao: string | null;
  razaoSocial: string | null;
  cnpj: string | null;
}

export const empresa: Empresa = {
  nome: "RARO Automotive",
  nomeComercial: "RARO — Serviços Automotivos",
  nomeAnterior: "RR Reparação Automotiva",
  // Confirmado pelo proprietário em 11/12/2026.
  whatsapp: { numero: "5531997851561", exibicao: "(31) 99785-1561" },
  telefone: null,
  email: null,
  // Endereço informado pelo proprietário em 11/12/2026.
  endereco: {
    rua: "R. Gustavo da Silveira, 1000",
    bairro: "Horto Florestal",
    cidade: "Belo Horizonte",
    uf: "MG",
    cep: "31035-200",
  },
  // Informado pelo proprietário em 11/12/2026. Domingo fechado.
  horarios: [
    { dias: [1, 2, 3, 4, 5], rotulo: "Segunda a sexta", abre: "08:00", fecha: "18:00" },
    { dias: [6], rotulo: "Sábado", abre: "08:00", fecha: "14:00" },
  ],
  mapaLink: "https://www.google.com/maps/search/?api=1&query=R.+Gustavo+da+Silveira,+1000+-+Horto+Florestal,+Belo+Horizonte+-+MG,+31035-200",
  mapaEmbed: "https://www.google.com/maps?q=R.+Gustavo+da+Silveira,+1000+-+Horto+Florestal,+Belo+Horizonte+-+MG,+31035-200&output=embed",
  avaliarGoogle: null,
  regiao: "Belo Horizonte",
  razaoSocial: null,
  cnpj: null,
};
