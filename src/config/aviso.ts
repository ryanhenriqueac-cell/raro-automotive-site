/**
 * Faixa de aviso no topo do site (férias, feriado, plantão).
 * Aparece sozinha entre `inicio` e `fim`, inclusive. `null` = sem aviso.
 *
 * export const aviso: Aviso | null = {
 *   texto: "Estaremos em recesso de 24/12 a 02/01.",
 *   inicio: "2026-12-15",
 *   fim: "2027-01-02",
 * };
 */
export interface Aviso {
  texto: string;
  inicio: string;
  fim: string;
}

export const aviso = null as Aviso | null;
