import { PuntInteres } from "./PuntInteres.js";
import { formatarPreuAmbIva } from "../utils/calculs.js";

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

  // Mateix càlcul que Atraccio: l'IVA depèn del codi de país
  preuIva() {
    return formatarPreuAmbIva(this.preu, this.codi, this.moneda);
  }
}
