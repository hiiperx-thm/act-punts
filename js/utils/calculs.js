// Utilitats: funcions genèriques de càlcul i format

/**
 * Normalitza un text: passa a minúscules i elimina accents
 */
export function normalitzarText(text = "") {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * Formata un nombre amb separador de milers en català
 */
export function formatarNumero(num) {
  if (typeof num === "number") {
    return num.toLocaleString("ca-ES");
  }
  return num || "Sense dades";
}

/**
 * Formata un preu amb decimals i moneda
 */
export function formatarPreu(preu, moneda = "€") {
  const num = parseFloat(preu);
  if (isNaN(num) || num === 0) {
    return "Entrada gratuïta";
  }
  return `${num.toFixed(2).replace(".", ",")}${moneda}`;
}
