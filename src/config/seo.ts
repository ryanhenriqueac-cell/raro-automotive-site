import { empresa } from "./empresa";

/**
 * Defina NEXT_PUBLIC_SITE_URL com o domínio definitivo no momento do deploy.
 * Sem ele, o site pede aos buscadores para não indexar (proteção para testes).
 */
const urlDefinida = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

const local = empresa.regiao ? ` em ${empresa.regiao}` : "";

export const seo = {
  url: urlDefinida ?? "http://localhost:3000",
  indexar: Boolean(urlDefinida),
  local,
  titulo: `RARO Automotive | Mecânica, eletrônica e estética automotiva${local}`,
  descricao: `Oficina especializada em mecânica, eletrônica, diagnóstico e estética automotiva${local}. Busca e entrega do veículo mediante agendamento.`,
};
