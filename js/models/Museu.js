import { PuntInteres } from "./PuntInteres.js";
import { IVA } from "../const/config.js";

export class Museu extends PuntInteres {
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
    moneda,
    descripcio,
  ) {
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

    this.horaris = horaris;
    this.preu = preu;
    this.moneda = moneda;
    this.descripcio = descripcio;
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
}
