import { MP_ICONS, musicScene, svgPath, zoomButton } from "./scene.js";
import { MP_CSS } from "./styles.js";
import { normalizeConfig, practiceSummary, weeklyBuckets } from "./model.js";
import { STRINGS } from "./i18n/strings.js";

export const mpWords = (h) => STRINGS[h?.language] || STRINGS[h?.language?.split("-")[0]] || STRINGS.en;

export const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

let uidSeq = 0;

export class MusicPracticeCard extends HTMLElement {
  static getStubConfig() {
    return {
      layout: "sessions",
      weekly_goal_min: 180,
      sessions: [
        { instrument: "Piano", piece: "Claire de Lune", minutes: 35, day: "Mon" },
        { instrument: "Guitar", piece: "Blackbird", minutes: 25, day: "Wed" },
      ],
      pieces: [
        { name: "Claire de Lune", instrument: "Piano", mastery: 72, bpm: 68 },
        { name: "Blackbird", instrument: "Guitar", mastery: 55, bpm: 94 },
      ],
    };
  }

  static getConfigElement() {
    return document.createElement("music-practice-card-editor");
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._uid = `mp${++uidSeq}`;
    this._content = null;
    this._hassSig = null;
    this._extraMin = 0;
    this.open = false;
  }

  setConfig(config) {
    this._config = normalizeConfig(config);
    this._content = null;
    if (this._config.zoom === false) this.open = false;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const ids = [];
    const sig = [hass?.language, Boolean(hass?.themes?.darkMode), ...ids.map((id) => hass?.states?.[id])];
    if (this._hassSig && sig.length === this._hassSig.length && sig.every((v, i) => v === this._hassSig[i])) return;
    this._hassSig = sig;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  connectedCallback() {
    this._render();
  }

  disconnectedCallback() {
  }

  _fill(className, html) {
    const content = `${className}\n${html}`;
    if (content === this._content) return false;
    this._content = content;
    let card = this.shadowRoot.querySelector("ha-card");
    if (!card) {
      this.shadowRoot.innerHTML = `<style>${MP_CSS}</style><ha-card class="${className}">${html}</ha-card>`;
      card = this.shadowRoot.querySelector("ha-card");
      card.addEventListener("click", (ev) => {
        const zoom = ev.target.closest(".zoom");
        if (zoom) {
          ev.stopPropagation();
          this.open = !this.open;
          this._render();
          if (ev.detail === 0) this.shadowRoot.querySelector(".zoom")?.focus({ preventScroll: true });
          return;
        }
        const addBtn = ev.target.closest("button[data-add]");
        if (addBtn) {
          this._extraMin += Number(addBtn.dataset.add) || 0;
          this._render();
        }
      });
      return true;
    }
    card.className = className;
    card.innerHTML = html;
    return true;
  }

  _t(key) {
    return mpWords(this._hass)[key] ?? STRINGS.en[key] ?? key;
  }

  _sessionsBody(summary) {
    const goalTile = `<div class="tile tone-${summary.tone}">
      <div class="kv"><strong>${esc(this._t("weekly_goal"))}</strong><span>${summary.total} / ${summary.goal} min</span></div>
      <div class="bar"><span style="width:${summary.pct}%"></span></div>
      <div class="actions" style="margin-top:8px">
        <button type="button" data-add="15">+15m</button>
        <button type="button" data-add="30">+30m</button>
      </div>
    </div>`;
    const list = summary.sessions
      .map(
        (s) => `<div class="tile">
          <div class="kv"><strong>${esc(s.piece || s.instrument)}</strong><span class="sbadge">${Number(s.minutes) || 0} min</span></div>
          <div class="kv" style="margin-top:3px"><span>${esc(s.instrument || "")}</span><span>${esc(s.day || "")}</span></div>
        </div>`,
      )
      .join("");
    return `<div class="list">${goalTile}${list}</div>`;
  }

  _piecesBody(pieces) {
    if (!pieces.length) return `<div class="empty">${esc(this._t("empty_pieces"))}</div>`;
    return `<div class="list">${pieces
      .map(
        (p) => `<div class="tile">
          <div class="kv"><strong>${esc(p.name)}</strong><span class="sbadge">${Number(p.mastery) || 0}%</span></div>
          <div class="kv" style="margin-top:3px"><span>${esc(p.instrument || "")}</span><span>${p.bpm ? `${p.bpm} BPM` : ""}</span></div>
          <div class="bar"><span style="width:${Math.min(100, Number(p.mastery) || 0)}%"></span></div>
        </div>`,
      )
      .join("")}</div>`;
  }

  _weeklyBody(sessions) {
    const buckets = weeklyBuckets(sessions, this._extraMin);
    const maxMin = Math.max(30, ...buckets.map((b) => b.minutes));
    return `<div class="list">${buckets
      .map(
        (b) => `<div class="tile">
          <div class="kv"><strong>${b.day}</strong><span>${b.minutes} min</span></div>
          <div class="bar"><span style="width:${Math.round((b.minutes / maxMin) * 100)}%"></span></div>
        </div>`,
      )
      .join("")}</div>`;
  }

  _render() {
    if (!this._config) return;
    const cfg = this._config;
    const hass = this._hass || { language: "en", states: {}, themes: { darkMode: false } };
    const dark = Boolean(hass.themes?.darkMode);
    const night = cfg.illustration_theme === "auto" ? dark : cfg.illustration_theme === "night";
    const summary = practiceSummary(cfg, this._extraMin);

    const title = cfg.title || this._t("card_title");
    const sub = `${summary.total} / ${summary.goal} min · ${summary.sessions.length} ${this._t("sessions_short")}`;
    const pillTxt = `${summary.pct}%`;

    const header = `<header class="banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"} tone-${summary.tone}">
      ${cfg.illustration ? `${musicScene({ layout: cfg.layout, night, uid: this._uid })}<div class="scrim"></div>` : ""}
      <div class="head">
        <div class="badge">${svgPath(MP_ICONS.note)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}
    </header>`;

    let body = "";
    if (!this.mini || this.open) {
      const inner =
        cfg.layout === "pieces"
          ? this._piecesBody(cfg.pieces)
          : cfg.layout === "weekly"
            ? this._weeklyBody(summary.sessions)
            : this._sessionsBody(summary);
      body = `<div class="body">${inner}</div>`;
    }

    this._fill(`${dark ? "dark" : ""} tone-${summary.tone}`.trim(), `${header}${body}`);
  }
}
