import { Atraccio } from "../models/Atraccio.js";
import { Museu } from "../models/Museu.js";
import { Espai } from "../models/Espai.js";
import { formatarNumero } from "../utils/calculs.js";

// Classe Components (Millora)
// Gestiona la creació dels elements visuals del DOM mitjançant createElement

export class Components {
  /**
   * Crea la targeta d'un punt d'interès per a la llista
   */
  static crearTargetaPunt(punto, onDelete) {
    const puntoDiv = document.createElement("div");
    puntoDiv.classList.add("punto-interes");
    puntoDiv.dataset.id = punto.id;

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
    deleteBtn.addEventListener("click", () => onDelete(punto.id));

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
    ciutatBox.classList.add("info-card");

    const bandera = codi === "ESP" ? "🇪🇸" : codi === "GB" ? "🇬🇧" : "🌐";
    const tempText =
      temps && temps.temperature !== undefined
        ? `${temps.temperature}°C`
        : "Sense dades";
    const habText = formatarNumero(habitants);

    const filaCiutat = document.createElement("div");
    filaCiutat.classList.add("card-fila");
    const lblCiutat = document.createElement("span");
    lblCiutat.classList.add("card-label");
    lblCiutat.textContent = "Ciutat";
    const valCiutat = document.createElement("span");
    valCiutat.classList.add("card-value");
    valCiutat.textContent = `${bandera} ${ciutat || "Sense ciutat"}`;
    filaCiutat.append(lblCiutat, valCiutat);

    const filaHab = document.createElement("div");
    filaHab.classList.add("card-fila");
    const lblHab = document.createElement("span");
    lblHab.classList.add("card-label");
    lblHab.textContent = "Habitants";
    const valHab = document.createElement("span");
    valHab.classList.add("card-value");
    valHab.textContent = habText;
    filaHab.append(lblHab, valHab);

    const filaTemps = document.createElement("div");
    filaTemps.classList.add("card-fila");
    const lblTemps = document.createElement("span");
    lblTemps.classList.add("card-label");
    lblTemps.textContent = "Temps";
    const valTemps = document.createElement("span");
    valTemps.classList.add("card-value");
    valTemps.textContent = tempText;
    filaTemps.append(lblTemps, valTemps);

    ciutatBox.append(filaCiutat, filaHab, filaTemps);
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
  static crearMissatgeBuit(text = "No hi ha informació per mostrar") {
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
