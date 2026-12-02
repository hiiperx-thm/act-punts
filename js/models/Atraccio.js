import { PuntInteres } from "./PuntInteres.js";
import { formatarPreuAmbIva } from "../utils/calculs.js";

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

  // Aplica l'IVA del país (constant IVA) o deixa el preu sense IVA
  preuIva() {
    return formatarPreuAmbIva(this.preu, this.codi, this.moneda);
  }

  esApteTotPublic() {
    // Retorna false si l'edat és igual o superior a 18. En cas contrari, retorna true
    return this.edat < 18;
  }
}
