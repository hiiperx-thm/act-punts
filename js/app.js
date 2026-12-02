import { initMap, updateTotalCount } from "./ui/VistaPuntsInteres.js";
import { initGeolocation } from "./services/Geolocalitzador.js";

// Arrenca el mapa i, si la ubicació falla, el mateix popup sobre les coordenades per defecte
const mapa = initMap();
initGeolocation(mapa);
updateTotalCount();
