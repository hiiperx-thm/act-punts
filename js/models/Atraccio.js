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

  esApteTotPublic() {
    // Retorna false si l'edat és igual o superior a 18. En cas contrari, retorna true
    return this.edat < 18;
  }
}
