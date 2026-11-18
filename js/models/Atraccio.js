import { PuntInteres } from "./PuntInteres.js";
import { IVA } from "../const/config.js";

export class Atraccio extends PuntInteres {
  constructor(
    id,
    pais,
    codi,
    ciutat,
    nom,
    direccio,
    tipus,
    latitud,
    longitud,
    puntuacio,
    horaris,
    preu,
    edat,
    moneda,
  ) {
    // Llamamos al constructor de PuntInteres con sus 10 parámetros
    super(
      id,
      pais,
      codi,
      ciutat,
      nom,
      direccio,
      tipus,
      latitud,
      longitud,
      puntuacio,
    );

    // Propiedades específicas de Atraccio
    this.horaris = horaris;
    this.preu = preu;
    this.edat = edat;
    this.moneda = moneda;
  }

  preuIva() {
    const preuNum = parseFloat(this.preu);
    if (!preuNum || preuNum === 0) {
      return "Entrada gratuïta";
    }

    const tipusIva = IVA[this.codi];
    if (tipusIva !== undefined) {
      const preuAmbIva = (preuNum * (1 + tipusIva)).toFixed(2).replace(".", ",");
      return `${preuAmbIva}${this.moneda} (IVA)`;
    } else {
      const preuSenseIva = preuNum.toFixed(2).replace(".", ",");
      return `${preuSenseIva}${this.moneda} (no IVA)`;
    }
  }

  esApteTotPublic() {
    // Retorna false si l'edat és igual o superior a 18. En cas contrari, retorna true
    return this.edat < 18;
  }
}
