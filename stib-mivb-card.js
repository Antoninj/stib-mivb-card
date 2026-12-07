const tag = "stib-mivb-card";
const translations = {
  en: {
    title: "STIB-MIVB departures",
    empty: "No upcoming departures",
    unavailable: "Departure data unavailable",
    missing: "Sensor not found",
    unsupported: "Select a STIB-MIVB departure sensor",
    destination: "Destination unknown",
    now: "Now",
  },
  fr: {
    title: "Départs STIB-MIVB",
    empty: "Aucun départ prévu",
    unavailable: "Données de départ indisponibles",
    missing: "Capteur introuvable",
    unsupported: "Sélectionnez un capteur de départ STIB-MIVB",
    destination: "Destination inconnue",
    now: "Maintenant",
  },
  nl: {
    title: "MIVB-vertrekken",
    empty: "Geen komende vertrekken",
    unavailable: "Vertrekgegevens niet beschikbaar",
    missing: "Sensor niet gevonden",
    unsupported: "Selecteer een MIVB-vertreksensor",
    destination: "Bestemming onbekend",
    now: "Nu",
  },
};

class StibMivbCard extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `
      <style>
        ha-card { overflow: hidden; }
        header { padding: 18px 16px 12px; }
        h2 { margin: 0; font-size: 1.125rem; line-height: 1.3; }
        p { margin: 0; }
        .stop, .status, footer { color: var(--secondary-text-color); }
        .stop { margin-top: 4px; font-size: .875rem; }
        .status { padding: 8px 16px 16px; }
        ul { margin: 0; padding: 0 16px; list-style: none; }
        li {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr) auto;
          align-items: center;
          gap: 12px;
          min-height: 44px;
          padding: 4px 0;
          border-top: 1px solid var(--divider-color);
        }
        .line {
          min-width: 2ch;
          padding: 4px 8px;
          border-radius: 6px;
          background: var(--secondary-background-color, #eee);
          text-align: center;
          font-weight: 700;
        }
        .destination { overflow-wrap: anywhere; }
        .wait { font-variant-numeric: tabular-nums; font-weight: 600; }
        footer { padding: 10px 16px 12px; font-size: .75rem; }
      </style>
      <ha-card>
        <header><h2></h2><p class="stop" hidden></p></header>
        <p class="status" hidden></p>
        <ul role="list" hidden></ul>
        <footer hidden></footer>
      </ha-card>
    `;
    this.titleElement = root.querySelector("h2");
    this.stopElement = root.querySelector(".stop");
    this.statusElement = root.querySelector(".status");
    this.listElement = root.querySelector("ul");
    this.footerElement = root.querySelector("footer");
  }

  static getStubConfig(hass) {
    const entity = Object.keys(hass?.states ?? {}).find((id) =>
      id.startsWith("sensor.") && hass.states[id].attributes.integration === "stib_mivb"
    );
    return { entity: entity ?? "sensor.stib_mivb_departures" };
  }

  setConfig(config) {
    if (typeof config.entity !== "string" || !/^sensor\.[a-z0-9_]+$/.test(config.entity)) {
      throw new Error("Set entity to a STIB-MIVB departure sensor ID.");
    }
    if (config.title !== undefined && typeof config.title !== "string") {
      throw new Error("Title must be a string.");
    }
    if (config.max_departures !== undefined &&
        (!Number.isInteger(config.max_departures) || config.max_departures < 1)) {
      throw new Error("max_departures must be a positive integer.");
    }
    this.config = config;
    this.render();
  }

  set hass(hass) {
    const entity = this.config?.entity;
    const updated = !this.homeAssistant ||
      hass.language !== this.homeAssistant.language ||
      hass.states[entity] !== this.homeAssistant.states[entity];
    this.homeAssistant = hass;
    if (updated) this.render();
  }

  getCardSize() {
    return Math.ceil(this.shadowRoot.querySelector("ha-card").offsetHeight / 50) || 3;
  }

  render() {
    if (!this.config || !this.homeAssistant) return;

    const { states, language } = this.homeAssistant;
    const entity = states[this.config.entity];
    const attributes = entity?.attributes;
    const strings = translations[language?.split("-")[0]] ?? translations.en;
    const number = new Intl.NumberFormat(language || "en");
    this.titleElement.textContent = this.config.title?.trim() ||
      attributes?.friendly_name || strings.title;
    this.stopElement.textContent = attributes?.stop_name || "";
    this.stopElement.hidden = !this.stopElement.textContent ||
      this.stopElement.textContent === this.titleElement.textContent;
    this.footerElement.textContent = attributes?.attribution || "";
    this.footerElement.hidden = !this.footerElement.textContent;

    let status = "";
    let departures = [];
    if (!entity) {
      status = strings.missing;
    } else if (entity.state === "unavailable") {
      status = strings.unavailable;
    } else if (!Array.isArray(attributes.departures)) {
      status = strings.unsupported;
    } else {
      departures = attributes.departures.slice(0, this.config.max_departures);
      if (!departures.length) status = strings.empty;
    }
    this.statusElement.textContent = status;
    this.statusElement.hidden = !status;
    this.listElement.hidden = !departures.length;
    this.listElement.replaceChildren(...departures.map((departure) => {
      const row = document.createElement("li");
      const line = document.createElement("span");
      line.className = "line";
      line.textContent = departure.line_id ?? attributes.line_id ?? "–";
      const destination = document.createElement("span");
      destination.className = "destination";
      destination.textContent = departure.destination || strings.destination;
      const wait = document.createElement("span");
      wait.className = "wait";
      wait.textContent = Number.isFinite(departure.minutes)
        ? departure.minutes <= 0 ? strings.now : `${number.format(departure.minutes)} min`
        : "–";
      row.append(line, destination, wait);
      return row;
    }));
  }
}

if (!customElements.get(tag)) {
  customElements.define(tag, StibMivbCard);
  (window.customCards ??= []).push({
    type: tag,
    name: "STIB-MIVB Departures",
    description: "Upcoming departures from a STIB-MIVB monitor sensor.",
  });
}
