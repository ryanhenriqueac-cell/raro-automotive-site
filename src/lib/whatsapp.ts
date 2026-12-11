import { empresa } from "@/config/empresa";
import { redes } from "@/config/redes";

/** Monta a URL oficial do WhatsApp. Sem número configurado, cai no Linktree. */
export function linkWhatsApp(mensagem: string): string {
  if (!empresa.whatsapp) return redes.linktree;
  return `https://wa.me/${empresa.whatsapp.numero}?text=${encodeURIComponent(mensagem)}`;
}

export const mensagens = {
  geral: "Olá, RARO Automotive! Gostaria de conversar sobre um atendimento para o meu carro.",
  buscaEntrega:
    "Olá, RARO Automotive! Gostaria de consultar a busca e entrega do meu veículo. Minha região é: ",
  servico: (nome: string) =>
    `Olá, RARO Automotive! Gostaria de solicitar uma avaliação de ${nome} para o meu carro.`,
};

export interface Solicitacao {
  marca: string;
  modelo: string;
  ano: string;
  motorizacao: string;
  quilometragem: string;
  servicos: string[];
  descricao: string;
  modalidade: "" | "levar" | "busca";
  regiao: string;
  data: string;
  periodo: "" | "manha" | "tarde";
  nome: string;
}

export function formatarData(iso: string): string {
  const [a, m, d] = iso.split("-");
  return d ? `${d}/${m}/${a}` : "";
}

export const rotuloModalidade = {
  "": "",
  levar: "Levarei meu veículo até a RARO",
  busca: "Gostaria de solicitar busca e entrega",
} as const;

export const rotuloPeriodo = { "": "", manha: "Manhã", tarde: "Tarde" } as const;

/** Linhas opcionais vazias são omitidas para a mensagem chegar limpa. */
export function mensagemSolicitacao(s: Solicitacao): string {
  const linhas: [string, string][] = [
    ["Nome", s.nome],
    ["Veículo", `${s.marca} ${s.modelo}`],
    ["Ano", s.ano],
    ["Motorização", s.motorizacao],
    ["Quilometragem", s.quilometragem && `${s.quilometragem} km`],
    ["Serviços desejados", s.servicos.join(", ")],
    ["Descrição do problema", s.descricao],
    ["Modalidade de atendimento", rotuloModalidade[s.modalidade]],
    ["Região", s.modalidade === "busca" ? s.regiao : ""],
    ["Data de preferência", formatarData(s.data)],
    ["Período", rotuloPeriodo[s.periodo]],
  ];
  const corpo = linhas
    .map(([r, v]) => [r, v.trim()])
    .filter(([, v]) => v)
    .map(([r, v]) => `${r}: ${v}`)
    .join("\n");
  return `Olá, RARO Automotive! Gostaria de solicitar um atendimento.\n\n${corpo}\n\nAguardo a confirmação da disponibilidade.`;
}
