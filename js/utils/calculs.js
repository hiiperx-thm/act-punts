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

/**
 * Anima un comptador numèric (efecte odòmetre fluid)
 */
export function animarComptador(element, valorFinal, duradaMs = 600, esFormatat = false) {
  if (!element || isNaN(valorFinal)) return;

  const valorInicial = parseInt(element.textContent.replace(/\D/g, ""), 10) || 0;
  if (valorInicial === valorFinal) return;

  const inici = performance.now();

  function pas(ara) {
    const progres = Math.min((ara - inici) / duradaMs, 1);
    // Easing out quart
    const factor = 1 - Math.pow(1 - progres, 4);
    const actual = Math.round(valorInicial + (valorFinal - valorInicial) * factor);

    element.textContent = esFormatat ? actual.toLocaleString("ca-ES") : actual;

    if (progres < 1) {
      requestAnimationFrame(pas);
    } else {
      element.textContent = esFormatat ? valorFinal.toLocaleString("ca-ES") : valorFinal;
    }
  }

  requestAnimationFrame(pas);
}
