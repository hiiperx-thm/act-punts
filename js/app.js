import { initMap, updateTotalCount } from "./ui/VistaPuntsInteres.js";
import { initGeolocation } from "./services/Geolocalitzador.js";

// Arrancar aplicación
const map = initMap();
initGeolocation(map);
updateTotalCount();
