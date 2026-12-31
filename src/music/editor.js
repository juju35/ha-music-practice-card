import { esc, mpWords } from "./card.js";
import { normalizeConfig } from "./model.js";

export class MusicPracticeCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
  }

  setConfig(config) {
    this._config = normalizeConfig(config);
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._lastLang !== hass?.language) this._render();
  }

  _emit(patch) {
    this._config = { ...this._config, ...patch };
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
  }

  _render() {
    this._lastLang = this._hass?.language;
    const w = mpWords(this._hass);
    const c = this._config || {};
    this.shadowRoot.innerHTML = `<style>
      .ed{display:flex;flex-direction:column;gap:10px;padding:8px 0;font-size:13px}
      label{display:flex;justify-content:space-between;align-items:center;gap:12px}
      input,select{padding:5px 8px;border-radius:8px;border:1px solid var(--divider-color,#ccc);background:transparent;color:inherit}
    </style><div class="ed">
      <label><span>${w.ed_title}</span><input id="title" value="${esc(c.title || "")}"></label>
      <label><span>${w.ed_layout}</span><select id="layout">
        <option value="sessions" ${c.layout === "sessions" ? "selected" : ""}>${w.layout_sessions}</option>
        <option value="pieces" ${c.layout === "pieces" ? "selected" : ""}>${w.layout_pieces}</option>
        <option value="weekly" ${c.layout === "weekly" ? "selected" : ""}>${w.layout_weekly}</option>
      </select></label>
      <label><span>${w.ed_goal}</span><input id="goal" type="number" value="${c.weekly_goal_min || 180}"></label>
      <label><span>${w.ed_illustration}</span><input id="ill" type="checkbox" ${c.illustration !== false ? "checked" : ""}></label>
      <label><span>${w.ed_illustration_theme}</span><select id="theme">
        <option value="auto" ${c.illustration_theme === "auto" ? "selected" : ""}>${w.theme_auto}</option>
        <option value="day" ${c.illustration_theme === "day" ? "selected" : ""}>${w.theme_day}</option>
        <option value="night" ${c.illustration_theme === "night" ? "selected" : ""}>${w.theme_night}</option>
      </select></label>
      <label><span>${w.ed_zoom}</span><input id="zoom" type="checkbox" ${c.zoom !== false ? "checked" : ""}></label>
    </div>`;

    const $ = (id) => this.shadowRoot.getElementById(id);
    $("title").onchange = (e) => this._emit({ title: e.target.value });
    $("layout").onchange = (e) => this._emit({ layout: e.target.value });
    $("goal").onchange = (e) => this._emit({ weekly_goal_min: Number(e.target.value) || 180 });
    $("ill").onchange = (e) => this._emit({ illustration: e.target.checked });
    $("theme").onchange = (e) => this._emit({ illustration_theme: e.target.value });
    $("zoom").onchange = (e) => this._emit({ zoom: e.target.checked });
  }
}
