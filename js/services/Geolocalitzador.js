// Coordenades per defecte (Barcelona) si el navegador no dóna la ubicació
const LAT_DEFECTE = 41.4022889;
const LNG_DEFECTE = 2.1942954;

// Geolocalització: centra el mapa i obre el popup "Estàs aquí"
export function initGeolocation(mapa) {
  const marcarUbicacio = (lat, lng) => {
    mapa.latInit = lat;
    mapa.longInit = lng;
    mapa.establirVista(lat, lng);
    mapa.afegirMarcador(lat, lng, "Estàs aquí", true);
  };

  if (!navigator.geolocation) {
    console.error("Geolocalització no disponible. Es carrega la ubicació per defecte.");
    marcarUbicacio(LAT_DEFECTE, LNG_DEFECTE);
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      marcarUbicacio(position.coords.latitude, position.coords.longitude);
    },
    (error) => {
      // Denegada o error: mateixa marca, sobre les coordenades per defecte
      console.error("Error al consultar la geolocalització:", error);
      marcarUbicacio(LAT_DEFECTE, LNG_DEFECTE);
    },
  );
}
