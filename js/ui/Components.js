import { Atraccio } from "../models/Atraccio.js";
import { Museu } from "../models/Museu.js";
import { Espai } from "../models/Espai.js";
import { animarComptador } from "../utils/calculs.js";
import { interpretarTemps } from "../services/ApiMeteo.js";

// Classe Components (Millora)
// Gestiona la creació dels elements visuals del DOM mitjançant createElement

export class Components {
  /**
   * Crea la targeta d'un punt d'interès per a la llista
   */
  static crearTargetaPunt(punto, onDelete, onCardClick = null) {
    const puntoDiv = document.createElement("div");
    puntoDiv.classList.add("punto-interes");
    puntoDiv.dataset.id = punto.id;

    // Event de clic a la targeta per interactuar i fer zoom al mapa
    if (onCardClick) {
      puntoDiv.addEventListener("click", () => onCardClick(punto, puntoDiv));
    }

    const tipusClass = punto.tipus ? punto.tipus.toLowerCase() : "default";
    puntoDiv.classList.add(tipusClass);

    const cardHeader = document.createElement("div");
    cardHeader.classList.add("card-header");

    const nom = document.createElement("h3");
    nom.textContent = punto.nom || "Sense nom";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "delete";
    deleteBtn.type = "button";
    deleteBtn.classList.add("neo-btn", "btn-delete");
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // Evita fer zoom en clicar el botó eliminar
      onDelete(punto.id);
    });

    cardHeader.append(nom, deleteBtn);

    const info = document.createElement("p");
    if (punto instanceof Atraccio) {
      const publicText = punto.esApteTotPublic()
        ? "Per a tots els públics"
        : "Adults";
      info.textContent = `${punto.tipus} | ${punto.horaris || "Sense horaris"} | ${punto.preuIva()} | ${publicText}`;
    } else if (punto instanceof Museu) {
      info.textContent = `${punto.tipus} | ${punto.horaris || "Sense horaris"} | ${punto.preuIva()} | ${punto.descripcio || "Sense descripció"}`;
    } else if (punto instanceof Espai || punto.tipus === "Espai") {
      info.textContent = `Tipus: ${punto.tipus || "Espai"}`;
    } else {
      info.textContent = `Tipus: ${punto.tipus || "Sense tipus"}`;
    }

    puntoDiv.append(cardHeader, info);
    return puntoDiv;
  }

  /**
   * Crea la targeta informativa de la ciutat (Habitants, temps i bandera)
   */
  static crearTargetaCiutat(ciutat, codi, habitants, temps) {
    const ciutatBox = document.createElement("div");
    ciutatBox.id = "ciutatInfo";
    ciutatBox.classList.add("ciutat-card");

    const bandera = codi === "ESP" ? "🇪🇸" : codi === "GB" ? "🇬🇧" : "🌐";

    // Header amb el nom de la ciutat i bandera
    const header = document.createElement("div");
    header.classList.add("ciutat-header");

    const nom = document.createElement("h2");
    nom.classList.add("ciutat-nom");
    nom.textContent = `${bandera} ${ciutat || "Sense ciutat"}`;
    header.appendChild(nom);

    // Grid d'estadístiques
    const grid = document.createElement("div");
    grid.classList.add("ciutat-grid");

    // Habitants
    const statHab = document.createElement("div");
    statHab.classList.add("ciutat-stat");
    const lblHab = document.createElement("span");
    lblHab.classList.add("ciutat-stat-lbl");
    lblHab.textContent = "👥 Habitants";
    const valHab = document.createElement("span");
    valHab.classList.add("ciutat-stat-val");
    if (habitants && habitants.error !== undefined) {
      valHab.textContent = `Error ${habitants.error}`;
    } else if (typeof habitants === "number") {
      valHab.textContent = "0";
      animarComptador(valHab, habitants, 900, true);
    } else {
      valHab.textContent = habitants || "Sense dades";
    }
    statHab.append(lblHab, valHab);
    grid.appendChild(statHab);

    // Temps (amb descripció)
    let tempText = "Sense dades";
    let descTemps = "";
    if (temps && temps.error !== undefined) {
      tempText = `Error ${temps.error}`;
    } else if (temps && temps.temperature !== undefined) {
      const infoW = interpretarTemps(temps.weathercode);
      tempText = `${infoW.icon} ${temps.temperature}°C`;
      descTemps = infoW.text;
    }

    const statTemps = document.createElement("div");
    statTemps.classList.add("ciutat-stat");
    const lblTemps = document.createElement("span");
    lblTemps.classList.add("ciutat-stat-lbl");
    lblTemps.textContent = `🌡️ Temps ${descTemps ? `(${descTemps})` : ""}`;
    const valTemps = document.createElement("span");
    valTemps.classList.add("ciutat-stat-val");
    valTemps.textContent = tempText;
    statTemps.append(lblTemps, valTemps);
    grid.appendChild(statTemps);

    // Vent
    if (temps && temps.windspeed !== undefined) {
      const statVent = document.createElement("div");
      statVent.classList.add("ciutat-stat", "stat-full");
      const lblVent = document.createElement("span");
      lblVent.classList.add("ciutat-stat-lbl");
      lblVent.textContent = "💨 Velocitat del vent";
      const valVent = document.createElement("span");
      valVent.classList.add("ciutat-stat-val");
      valVent.textContent = `${temps.windspeed} km/h`;
      statVent.append(lblVent, valVent);
      grid.appendChild(statVent);
    }

    ciutatBox.append(header, grid);
    return ciutatBox;
  }

  /**
   * Crea una opció per al menú desplegable
   */
  static crearOpcio(valor, text) {
    const opt = document.createElement("option");
    opt.value = valor;
    opt.textContent = text;
    return opt;
  }

  /**
   * Crea el missatge de llista buida
   */
  static crearMissatgeBuit(text = "No hi ha informació a mostrar") {
    const p = document.createElement("p");
    p.classList.add("empty-msg");
    p.textContent = text;
    return p;
  }

  /**
   * Crea un avís/notificació visual neobrutalista (toast)
   */
  static crearNotificacio(missatge, icona = "⚠️") {
    const toast = document.createElement("div");
    toast.classList.add("neo-toast");

    const spanIcon = document.createElement("span");
    spanIcon.textContent = icona;

    const spanText = document.createElement("span");
    spanText.textContent = missatge;

    toast.append(spanIcon, spanText);
    return toast;
  }
}
