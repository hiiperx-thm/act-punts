import { IVA } from "../const/config.js";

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
 * Preu amb l'IVA del país si el codi és a la constant IVA.
 * Preu 0 → entrada gratuïta. Codi desconegut → preu original i "(no IVA)".
 */
export function formatarPreuAmbIva(preu, codi, moneda = "") {
  const preuNum = parseFloat(preu);
  if (!preuNum) return "Entrada gratuïta";

  const taxa = IVA[codi];
  const ambIva = taxa !== undefined;
  const importFinal = ambIva ? preuNum * (1 + taxa) : preuNum;
  const text = importFinal.toFixed(2).replace(".", ",");

  return `${text}${moneda} (${ambIva ? "IVA" : "no IVA"})`;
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
