/** Liga e desliga partes do site sem mexer em componentes. */
export const recursos = {
  whatsappFlutuante: true,
  /** Só aparecem se também houver dados em src/data. */
  avaliacoes: true,
  /** Não implementado: exige política de cookies antes de ativar. */
  analytics: false,
};

/** Avisos de pendência só existem com `npm run dev`. */
export const emDesenvolvimento = process.env.NODE_ENV === "development";
