import { Mapa } from "../models/Mapa.js";
import { LlistaPuntsInteres } from "../models/LlistaPuntsInteres.js";
import { Components } from "./Components.js";
import { parseCSV } from "../services/LectorCSV.js";
import { obtenirHabitants, obtenirTemps } from "../services/ApiMeteo.js";

let mapa;
const gestorLlista = new LlistaPuntsInteres();
let marcadorsActuals = [];

// Elements del DOM
const files = document.querySelector("#fileInput");
const dropzone = document.querySelector(".file-dropzone");
const content = document.querySelector(".info-container");
const totalCounterSpan = document.querySelector(".total-counter span");
const selectTipus = document.querySelector("#tipus");
const selectOrdenacio = document.querySelector("#ordenacio");
const searchInput = document.querySelector("#searchInput");
const clearBtn = document.querySelector("#clearBtn");

// 1. Inicialització del mapa fent servir la classe Mapa
export function initMap() {
  mapa = new Mapa(41.3874, 2.1686);
  return mapa.mapInstance;
}

// 2. Carregar informació de la ciutat (Habitants, temps i bandera)
async function carregarInfoCiutat(primerPunt) {
  const ciutat = primerPunt.ciutat;
  const lat = parseFloat(primerPunt.latitud);
  const lng = parseFloat(primerPunt.longitud);
  const codi = primerPunt.codi;

  const [habitants, temps] = await Promise.all([
    ciutat ? obtenirHabitants(ciutat) : null,
    !isNaN(lat) && !isNaN(lng) ? obtenirTemps(lat, lng) : null,
  ]);

  renderInfoCiutat(ciutat, codi, habitants, temps);
}

function renderInfoCiutat(ciutat, codi, habitants, temps) {
  const existent = document.querySelector("#ciutatInfo");
  if (existent) existent.remove();

  const targetaCiutat = Components.crearTargetaCiutat(ciutat, codi, habitants, temps);
  content.parentNode.insertBefore(targetaCiutat, content);
}

// 3. Omplir menú desplegable Tipus mitjançant el Set de LlistaPuntsInteres
function carregarDesplegableTipus() {
  if (!selectTipus) return;

  const tipusSet = gestorLlista.obtenirTipusUnics();
  selectTipus.replaceChildren();

  selectTipus.appendChild(Components.crearOpcio("", "Tots els tipus"));

  tipusSet.forEach((tipus) => {
    selectTipus.appendChild(Components.crearOpcio(tipus, tipus));
  });
}

// 4. Actualitzar comptador total
export function updateTotalCount(total = gestorLlista.total) {
  if (totalCounterSpan) {
    totalCounterSpan.textContent = total;
  }
}

// 5. Eliminar un punt d'interès per ID
export function deletePuntoInteres(id) {
  const confirmat = confirm(
    "Estàs segur que vols eliminar el punt d’interès?",
  );
  if (!confirmat) return;

  const puntEliminat = gestorLlista.esborrarPerId(id);
  if (!puntEliminat) return;

  if (puntEliminat.marker) {
    puntEliminat.marker.remove();
    puntEliminat.marker = null;
  }

  // Refrescar desplegable si cal i reaplicar filtres
  carregarDesplegableTipus();
  aplicarFiltres();
}

// 6. Centrar el mapa i fer zoom en clicar sobre una targeta
function onCardClick(punto, targetaElement) {
  // Ressaltar la targeta activa
  document.querySelectorAll(".punto-interes").forEach((el) => {
    el.classList.remove("card-active");
  });
  targetaElement.classList.add("card-active");

  const lat = parseFloat(punto.latitud);
  const lng = parseFloat(punto.longitud);

  if (!isNaN(lat) && !isNaN(lng) && mapa) {
    mapa.establirVista(lat, lng, 16);
    if (punto.marker) {
      punto.marker.openPopup();
    }
  }
}

// Retorna l'emoji segons el tipus de punt
function obtenirIconaTipus(tipus = "") {
  const t = tipus.toLowerCase();
  if (t.includes("atraccio") || t.includes("atracció")) return "🎡";
  if (t.includes("museu")) return "🏛️";
  if (t.includes("espai") || t.includes("parc") || t.includes("jardi")) return "🌳";
  return "📍";
}

// 7. Aplicar filtres (Tipus, Nom) i ordenació mitjançant LlistaPuntsInteres
export function aplicarFiltres() {
  const tipusSeleccionat = selectTipus ? selectTipus.value : "";
  const ordre = selectOrdenacio ? selectOrdenacio.value : "asc";
  const cerca = searchInput ? searchInput.value : "";

  // Filtrar i ordenar mitjançant els mètodes de LlistaPuntsInteres
  const filtrats = gestorLlista.filtrar(tipusSeleccionat, cerca);
  const ordenats = gestorLlista.ordenar(filtrats, ordre);

  renderPuntos(ordenats);
}

// 8. Renderitzar llista i marcadors al mapa mitjançant Components i Mapa
export function renderPuntos(llista = gestorLlista.punts) {
  content.replaceChildren();

  // Netejar marcadors actuals del mapa
  marcadorsActuals.forEach((m) => m.remove());
  marcadorsActuals = [];

  if (llista.length === 0) {
    content.appendChild(Components.crearMissatgeBuit());
    updateTotalCount(0);
    return;
  }

  llista.forEach((punto) => {
    // --- Targeta al DOM amb interacció de clic per centrar i fer zoom ---
    const targeta = Components.crearTargetaPunt(
      punto,
      deletePuntoInteres,
      onCardClick,
    );
    content.appendChild(targeta);

    // --- Marcador al mapa mitjançant la classe Mapa ---
    const lat = parseFloat(punto.latitud);
    const lng = parseFloat(punto.longitud);

    if (!isNaN(lat) && !isNaN(lng) && mapa) {
      const direccio = punto.direcció || punto.direccio || "Sense adreça";
      const popupHtml = `<b>${punto.nom}</b><br>${direccio}<br>Puntuació: ${punto.puntuacio || "N/A"}`;
      const emoji = obtenirIconaTipus(punto.tipus);
      const marker = mapa.afegirMarcador(lat, lng, popupHtml, emoji);

      if (marker) {
        punto.marker = marker;
        marcadorsActuals.push(marker);

        // Hover targeta -> salta/bota el pin al mapa per ensenyar on està
        targeta.addEventListener("mouseenter", () => {
          const el = marker.getElement();
          if (el) {
            const pinInner = el.querySelector(".pin-inner");
            if (pinInner) pinInner.classList.add("pin-bounce");
          }
        });
        targeta.addEventListener("mouseleave", () => {
          const el = marker.getElement();
          if (el) {
            const pinInner = el.querySelector(".pin-inner");
            if (pinInner) pinInner.classList.remove("pin-bounce");
          }
        });

        // Hover pin al mapa -> ressalta la targeta a la llista
        marker.on("mouseover", () => {
          targeta.classList.add("card-hover-from-pin");
        });
        marker.on("mouseout", () => {
          targeta.classList.remove("card-hover-from-pin");
        });

        // Clic al pin -> activa targeta i fa scroll suau fins a ella
        marker.on("click", () => {
          document.querySelectorAll(".punto-interes").forEach((c) => {
            c.classList.remove("card-active");
          });
          targeta.classList.add("card-active");
          targeta.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      }
    }
  });

  // Ajustar zoom del mapa als marcadors visibles
  if (mapa && marcadorsActuals.length > 0) {
    mapa.ajustarZoom(marcadorsActuals);
  }

  updateTotalCount(llista.length);
}

// Funció auxiliar per mostrar avisos visuals (Toast)
function mostrarNotificacio(missatge, icona = "⚠️") {
  const existent = document.querySelector(".neo-toast");
  if (existent) existent.remove();

  const toast = Components.crearNotificacio(missatge, icona);
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("toast-out");
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// 8. Processar fitxer CSV
function processarFitxer(file) {
  if (!file.name.toLowerCase().endsWith(".csv") && file.type !== "text/csv") {
    mostrarNotificacio("El fitxer no és csv");
    return;
  }

  const reader = new FileReader();
  reader.onload = async (e) => {
    marcadorsActuals.forEach((m) => m.remove());
    marcadorsActuals = [];

    const puntsParsejats = parseCSV(e.target.result);
    gestorLlista.punts = puntsParsejats;

    carregarDesplegableTipus();
    aplicarFiltres();

    if (gestorLlista.total > 0) {
      await carregarInfoCiutat(gestorLlista.punts[0]);
    }
  };

  reader.readAsText(file);
}

// 9. Esdeveniments
if (files) {
  files.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) processarFitxer(file);
  });
}

if (dropzone) {
  dropzone.addEventListener("dragenter", (event) => {
    event.preventDefault();
    dropzone.classList.add("drag-active");
  });

  dropzone.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropzone.classList.add("drag-active");
  });

  dropzone.addEventListener("dragleave", (event) => {
    event.preventDefault();
    dropzone.classList.remove("drag-active");
  });

  dropzone.addEventListener("drop", (event) => {
    event.preventDefault();
    dropzone.classList.remove("drag-active");
    const file = event.dataTransfer.files[0];
    if (file) processarFitxer(file);
  });
}

if (selectTipus) {
  selectTipus.addEventListener("change", aplicarFiltres);
}

if (selectOrdenacio) {
  selectOrdenacio.addEventListener("change", aplicarFiltres);
}

if (searchInput) {
  searchInput.addEventListener("input", aplicarFiltres);
}

if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    marcadorsActuals.forEach((m) => m.remove());
    marcadorsActuals = [];
    gestorLlista.buidar();

    if (selectTipus) selectTipus.value = "";
    if (searchInput) searchInput.value = "";
    if (selectOrdenacio) selectOrdenacio.value = "asc";

    const ciutatBox = document.querySelector("#ciutatInfo");
    if (ciutatBox) ciutatBox.remove();

    carregarDesplegableTipus();
    aplicarFiltres();
  });
}
