// Geolocalització de l'usuari – Leaflet 1.9.4 (window.L global)
export function initGeolocation(map) {
  const setDefaultMarker = (lat, lng, label) => {
    const L = window.L;
    if (L && map) {
      L.marker([lat, lng]).addTo(map).bindPopup(`<b>${label}</b>`).openPopup();
    }
  };

  if (!navigator.geolocation) {
    console.error("Geolocation is not supported by this browser.");
    setDefaultMarker(41.4022889, 2.1942954, "Ubicació per defecte");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      setDefaultMarker(
        position.coords.latitude,
        position.coords.longitude,
        "Estàs aquí",
      );
    },
    (error) => {
      console.error("Error getting geolocation:", error);
      setDefaultMarker(41.4022889, 2.1942954, "Ubicació per defecte");
    },
  );
}
