import { URL_API_GEOCODING, URL_API_FORECAST } from "../const/config.js";

export const obtenirHabitants = async (ciutat) => {
  try {
    // Afegim language=es perquè reconegui noms de ciutats internacionals com "Londres" -> London UK
    const url = `${URL_API_GEOCODING}?name=${encodeURIComponent(ciutat)}&count=1&language=es`;
    const response = await fetch(url);

    // Si la petició no ha anat bé, es mostra el codi HTTP
    if (!response.ok) {
      const err = new Error(`Error en la petició: ${response.status}`);
      err.codi = response.status;
      throw err;
    }

    const data = await response.json();

    // Buscar la dada (population)
    if (data.results && data.results.length > 0) {
      return data.results[0].population;
    }
    return "Sense dades";
  } catch (error) {
    console.error("Error consultant habitants:", error);
    return { error: error.codi ?? error.message };
  }
};

export const obtenirTemps = async (latitude, longitude) => {
  try {
    const url = `${URL_API_FORECAST}?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const response = await fetch(url);

    // Si la petició no ha anat bé, es mostra el codi HTTP
    if (!response.ok) {
      const err = new Error(`Error en la petició: ${response.status}`);
      err.codi = response.status;
      throw err;
    }

    const data = await response.json();

    // A la API de forecast la propietat és directa: data.current_weather
    if (data.current_weather) {
      return data.current_weather;
    }
    return "Sense dades";
  } catch (error) {
    console.error("Error consultant el temps:", error);
    return { error: error.codi ?? error.message };
  }
};

/**
 * Tradueix el weathercode d'Open-Meteo a text en català i emoji
 */
export function interpretarTemps(code) {
  if (code === 0) return { text: "Assolellat", icon: "☀️" };
  if (code >= 1 && code <= 3) return { text: "Ennuvolat", icon: "⛅" };
  if (code === 45 || code === 48) return { text: "Boira", icon: "🌫️" };
  if (code >= 51 && code <= 67) return { text: "Pluja", icon: "🌧️" };
  if (code >= 71 && code <= 77) return { text: "Neu", icon: "❄️" };
  if (code >= 80 && code <= 82) return { text: "Xàfecs", icon: "🌦️" };
  if (code >= 95) return { text: "Tempesta", icon: "⛈️" };
  return { text: "Clar", icon: "🌤️" };
}
