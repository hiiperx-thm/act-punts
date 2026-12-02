// Model / Classe LlistaPuntsInteres (Millora)
// Gestiona la col·lecció de punts d'interès i el seu comportament

export class LlistaPuntsInteres {
  #punts;

  constructor(punts = []) {
    this.#punts = punts;
  }

  get punts() {
    return this.#punts;
  }

  set punts(nousPunts) {
    this.#punts = nousPunts;
  }

  get total() {
    return this.#punts.length;
  }

  afegir(punt) {
    this.#punts.push(punt);
  }

  esborrarPerId(id) {
    const index = this.#punts.findIndex((p) => p.id === id);
    if (index !== -1) {
      return this.#punts.splice(index, 1)[0];
    }
    return null;
  }

  filtrar(tipus = "", cerca = "") {
    const tipusNorm = tipus.trim().toLowerCase();
    const cercaNorm = cerca.trim().toLowerCase();

    return this.#punts.filter((punto) => {
      const compleixTipus =
        !tipusNorm || (punto.tipus && punto.tipus.toLowerCase() === tipusNorm);
      const nom = (punto.nom || "").toLowerCase();
      const compleixNom = !cercaNorm || nom.includes(cercaNorm);

      return compleixTipus && compleixNom;
    });
  }

  ordenar(llista, ordre = "asc") {
    return [...llista].sort((a, b) => {
      const nomA = a.nom || "";
      const nomB = b.nom || "";
      return ordre === "desc"
        ? nomB.localeCompare(nomA, "ca")
        : nomA.localeCompare(nomB, "ca");
    });
  }

  // Retorna un conjunt amb els tipus únics de punts d'interès presents a la llista
  obtenirTipusUnics() {
    return new Set(this.#punts.map((p) => p.tipus).filter(Boolean));
  }

  buidar() {
    this.#punts = [];
  }
}
