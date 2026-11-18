// Classe Mapa – utilitza Leaflet 1.9.4 carregat com a global window.L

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
    if (placeholder) placeholder.remove();

    const L = window.L;
    if (!L) {
      console.error("Leaflet no s'ha carregat correctament.");
      return;
    }

    this.#map = L.map("map").setView([this.#latInit, this.#longInit], 13);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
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

  afegirMarcador(lat, lng, popupHtml = "", iconEmoji = "", obrirPopup = false) {
    if (!this.#map) return null;
    const L = window.L;
    if (!L) return null;

    let markerOptions = {};
    if (iconEmoji) {
      markerOptions.icon = L.divIcon({
        className: "custom-map-pin",
        html: `<div class="pin-inner">${iconEmoji}</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -18],
      });
    }

    const marker = L.marker([lat, lng], markerOptions).addTo(this.#map);
    if (popupHtml) {
      marker.bindPopup(popupHtml);
      if (obrirPopup) marker.openPopup();
    }
    return marker;
  }

  ajustarZoom(markers) {
    if (!this.#map || !markers || markers.length === 0) return;
    const L = window.L;
    if (!L) return;

    const group = L.featureGroup(markers);
    this.#map.fitBounds(group.getBounds(), { padding: [30, 30] });
  }

  establirVista(lat, lng, zoom = 13) {
    if (this.#map) {
      this.#map.setView([lat, lng], zoom);
    }
  }
}
