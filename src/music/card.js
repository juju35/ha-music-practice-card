import { CardBase, esc } from "./base.js";
import { MP_ICONS, musicScene, svgPath, zoomButton } from "./scene.js";
import { MP_CSS } from "./styles.js";
import { DAYS, normalizeConfig, practiceSummary, weeklyBuckets } from "./model.js";

export class MusicPracticeCard extends CardBase {
  static prefix = "mp";
  static css = MP_CSS;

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

  _normalize(config) {
    return normalizeConfig(config);
  }

  _watched() {
    return [this._config.minutes_entity].filter(Boolean);
  }

  // The minutes added from the card are kept in a number helper: without one, there is nothing to add to.
  get _added() {
    const n = Number(this._hass?.states?.[this._config.minutes_entity]?.state);
    return Number.isFinite(n) && n >= 0 ? n : null;
  }

  _act(target) {
    const more = Number(target.closest("[data-add]")?.dataset.add);
    const entity = this._config.minutes_entity;
    if (more && this._added != null) this._hass.callService(entity.split(".")[0], "set_value", { value: this._added + more }, { entity_id: entity });
  }

  _dayName(day) {
    const at = DAYS.indexOf(day);
    // 1 January 2024 was a Monday.
    return at < 0 ? day || "" : new Date(2024, 0, 1 + at).toLocaleDateString(this._hass?.language || "en", { weekday: "short" });
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  _sessionsBody(summary) {
    const goalTile = `<div class="tile tone-${summary.tone}">
      <div class="kv"><strong>${esc(this._t("weekly_goal"))}</strong><span>${summary.total} / ${summary.goal} min</span></div>
      <div class="bar"><span style="width:${summary.pct}%"></span></div>
      ${this._added == null ? "" : `<div class="actions" style="margin-top:8px">${[15, 30].map((n) => `<button type="button" data-add="${n}">+${n} min</button>`).join("")}</div>`}
    </div>`;
    const list = summary.sessions
      .map(
        (s) => `<div class="tile">
          <div class="kv"><strong>${esc(s.piece || s.instrument)}</strong><span class="sbadge">${Number(s.minutes) || 0} min</span></div>
          <div class="kv" style="margin-top:3px"><span>${esc(s.instrument || "")}</span><span>${esc(this._dayName(s.day))}</span></div>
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
    const buckets = [...weeklyBuckets(sessions).map((b) => ({ ...b, day: this._dayName(b.day) })), ...(this._added ? [{ day: this._t("ed_minutes_entity"), minutes: this._added }] : [])];
    const maxMin = Math.max(30, ...buckets.map((b) => b.minutes));
    return `<div class="list">${buckets
      .map(
        (b) => `<div class="tile">
          <div class="kv"><strong>${esc(b.day)}</strong><span>${b.minutes} min</span></div>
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
    const summary = practiceSummary(cfg, this._added ?? 0);

    const title = cfg.title || this._t("card_title");
    const sub = `${summary.total} / ${summary.goal} min · ${summary.sessions.length} ${this._t("sessions_short")}`;
    const pillTxt = `${summary.pct}%`;

    const look = `banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"} tone-${summary.tone}`;
    const art = cfg.illustration ? `${musicScene({ night, uid: this._uid, playing: summary.total < summary.goal })}<div class="scrim"></div>` : "";
    const head = `<div class="head">
        <div class="badge">${svgPath(MP_ICONS.note)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}`;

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

    this._fill(`${dark ? "dark" : ""} tone-${summary.tone}`.trim(), { look, art, head, body });
  }
}
