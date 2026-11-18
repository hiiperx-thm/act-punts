import { PuntInteres } from "../models/PuntInteres.js";
import { Atraccio } from "../models/Atraccio.js";
import { Museu } from "../models/Museu.js";
import { Espai } from "../models/Espai.js";
import { normalitzarText } from "../utils/calculs.js";

export function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  // Passem les capçaleres a minúscules i sense accents
  let headers = lines[0].split(";").map((h) => normalitzarText(h));

  // Detectem si el CSV té 13 capçaleres (falta 'edat') però les dades tenen 14 columnes
  const primeraFilaValors = lines[1].split(";");
  if (headers.length === 13 && primeraFilaValors.length === 14 && !headers.includes("edat")) {
    headers.splice(12, 0, "edat");
  }

  return lines.slice(1).map((line, index) => {
    const values = line.split(";");
    const id = `punt-${Date.now()}-${index}`;
    const obj = {};

    headers.forEach((header, i) => {
      obj[header] = values[i]?.trim() || "";
    });

    // Convertim els camps numèrics (si estan buits o no són números, posem 0)
    const preu = Number(obj.preu?.replace(",", ".")) || 0;
    const edat = Number(obj.edat) || 0;
    const puntuacio = Number(obj.puntuacio?.replace(",", ".")) || 0;

    // Normalitzem el tipus (minúscules i sense accents) per comparar segur
    const tipusNormalitzat = normalitzarText(obj.tipus || "");

    switch (tipusNormalitzat) {
      case "atraccio":
        return new Atraccio(
          id,
          obj.pais,
          obj.codi,
          obj.ciutat,
          obj.nom,
          obj.direccio,
          obj.tipus,
          obj.latitud,
          obj.longitud,
          puntuacio,
          obj.horaris,
          preu,
          edat,
          obj.moneda,
        );

      case "museu":
        return new Museu(
          id,
          obj.pais,
          obj.codi,
          obj.ciutat,
          obj.nom,
          obj.direccio,
          obj.tipus,
          obj.latitud,
          obj.longitud,
          puntuacio,
          obj.horaris,
          preu,
          obj.moneda,
          obj.descripcio,
        );

      case "espai":
        return new Espai(
          id,
          obj.pais,
          obj.codi,
          obj.ciutat,
          obj.nom,
          obj.direccio,
          obj.tipus,
          obj.latitud,
          obj.longitud,
          puntuacio,
        );

      default:
        return new PuntInteres(
          id,
          obj.pais,
          obj.codi,
          obj.ciutat,
          obj.nom,
          obj.direccio,
          obj.tipus,
          obj.latitud,
          obj.longitud,
          puntuacio,
        );
    }
  });
}
