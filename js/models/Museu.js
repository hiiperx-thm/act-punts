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
    // Si el preu és 0 o buit, retorna entrada gratuïta
    if (!preuNum || preuNum === 0) {
      return "Entrada gratuïta";
    }

    const preuFormatat = preuNum.toFixed(2).replace(".", ",");

    // Si el país té IVA definit al config, mostrem (IVA); si no, (no IVA)
    // En cap cas es multiplica el preu: es mostra el preu original del CSV
    if (IVA[this.codi] !== undefined) {
      return `${preuFormatat}${this.moneda} (IVA)`;
    } else {
      return `${preuFormatat}${this.moneda} (no IVA)`;
    }
  }
}
