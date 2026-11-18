import { Map as LeafletMap, TileLayer, Marker, FeatureGroup } from "leaflet";

export class Mapa {
  #map;
  #latInit;
  #longInit;

  constructor(latInit = 41.3874, longInit = 2.1686) {
    this.#latInit = latInit;
    this.#longInit = longInit;
    this.#map = null;

    this.#inicialitzarMapa();
  }

  // Mètode privat per arrencar el mapa
  #inicialitzarMapa() {
    const placeholder = document.querySelector(".map-placeholder");
    if (placeholder) placeholder.style.display = "none";

    this.#map = new LeafletMap("map").setView([this.#latInit, this.#longInit], 13);

    new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.#map);
  }

  get latInit() {
    return this.#latInit;
  }

  set latInit(value) {
    this.#latInit = value;
  }

  get longInit() {
    return this.#longInit;
  }

  set longInit(value) {
    this.#longInit = value;
  }

  get mapInstance() {
    return this.#map;
  }

  afegirMarcador(lat, lng, popupHtml = "", obrirPopup = false) {
    if (!this.#map) return null;
    const marker = new Marker([lat, lng]).addTo(this.#map);
    if (popupHtml) {
      marker.bindPopup(popupHtml);
      if (obrirPopup) marker.openPopup();
    }
    return marker;
  }

  ajustarZoom(markers) {
    if (!this.#map || !markers || markers.length === 0) return;
    const group = new FeatureGroup(markers);
    this.#map.fitBounds(group.getBounds(), { padding: [30, 30] });
  }

  establirVista(lat, lng, zoom = 13) {
    if (this.#map) {
      this.#map.setView([lat, lng], zoom);
    }
  }
}
