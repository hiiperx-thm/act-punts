export class PuntInteres {
  // Declaración de propiedades privadas
  #id;
  #pais;
  #codi;
  #ciutat;

  static totalPuntsInteres = 0;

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
    // Asignamos a las propiedades privadas usando #
    this.#id = id;
    this.#pais = pais;
    this.#codi = codi;
    this.#ciutat = ciutat;

    // Propiedades públicas
    this.nom = nom;
    this.direccio = direccio;
    this.tipus = tipus;
    this.latitud = latitud;
    this.longitud = longitud;
    this.puntuacio = puntuacio;

    // Cada instància nova compta com un element carregat
    PuntInteres.totalPuntsInteres++;
  }

  get id() {
    return this.#id;
  }

  set id(value) {
    this.#id = value;
  }

  get pais() {
    return this.#pais;
  }

  set pais(value) {
    this.#pais = value;
  }

  get codi() {
    return this.#codi;
  }

  set codi(value) {
    this.#codi = value;
  }

  get ciutat() {
    return this.#ciutat;
  }

  set ciutat(value) {
    this.#ciutat = value;
  }

  static obtenirTotalElements() {
    return this.totalPuntsInteres;
  }

  // Abans d'un CSV nou o en netejar: el total anterior ja no és vàlid
  static reiniciarTotal() {
    this.totalPuntsInteres = 0;
  }

  // L'esborrat treu un element de la llista carregada
  static registrarBaixa() {
    if (this.totalPuntsInteres > 0) this.totalPuntsInteres--;
  }
}
