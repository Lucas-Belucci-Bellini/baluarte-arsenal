/**
 * Itens que o arsenal expõe na prateleira da home (contrato §1.2, D-003).
 *
 * Carregado por `() => import(...)` — só quando a home pede. É o que impede os
 * 68 kB do dataset de entrarem no boot da web só pra pintar 12 cards.
 *
 * Enquanto o dataset não é extraído pra cá, este módulo devolve vazio: o
 * contrato existe, a home já sabe consumir, e a prateleira aparece quando o
 * dado chegar. Melhor vazio declarado do que número inventado.
 */

/** @returns {Promise<Array<{selo:string,titulo:string,linha:string}>>} */
export async function itensDaHome() {
  return [];
}

export default itensDaHome;
