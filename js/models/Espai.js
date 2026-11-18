import { PuntInteres } from "./PuntInteres.js";

// Model: Espai (hereda de PuntInteres segons l'enunciat de l'activitat)
export class Espai extends PuntInteres {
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
  }
}
