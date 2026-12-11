/** Somente avaliações reais e autorizadas. Lista vazia = seção oculta. */
export interface Depoimento {
  autor: string;
  texto: string;
  origem: "Google" | "Cliente";
  link?: string;
}

export const depoimentos: Depoimento[] = [];

/** Resumo do Google, preenchido manualmente. Ex.: { nota: 4.9, quantidade: 30 } */
export const resumoGoogle = null as { nota: number; quantidade: number } | null;
