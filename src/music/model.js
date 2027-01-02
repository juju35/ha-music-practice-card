// Data model for ha-music-practice-card: weekly goal tracking, pieces, and 7-day breakdown.

const LAYOUTS = new Set(["sessions", "pieces", "weekly"]);
export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const rows = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : []);

const minutes = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export function practiceSummary(config = {}, extraMinutes = 0) {
  const goal = Math.max(15, Number(config.weekly_goal_min) || 180);
  const sessions = rows(config.sessions).map((s) => ({ ...s, minutes: minutes(s.minutes) }));
  const total = sessions.reduce((s, x) => s + x.minutes, 0) + minutes(extraMinutes);
  const pct = Math.min(100, Math.round((total / goal) * 100));
  const tone = total >= goal ? "ok" : total >= goal * 0.5 ? "amber" : "idle";
  return { goal, total, pct, tone, sessions };
}

export function weeklyBuckets(sessions = []) {
  const map = new Map(DAYS.map((d) => [d, 0]));
  for (const s of rows(sessions)) {
    // A session without its day counts in the total only.
    if (map.has(s.day)) map.set(s.day, map.get(s.day) + minutes(s.minutes));
  }
  return DAYS.map((day) => ({ day, minutes: map.get(day) || 0 }));
}

export function normalizeConfig(config = {}) {
  const layout = LAYOUTS.has(config.layout) ? config.layout : "sessions";
  const theme = ["auto", "day", "night"].includes(config.illustration_theme) ? config.illustration_theme : "auto";
  return {
    ...config,
    layout,
    weekly_goal_min: Number(config.weekly_goal_min) || 180,
    illustration: config.illustration !== false,
    illustration_theme: theme,
    zoom: config.zoom !== false,
    sessions: rows(config.sessions),
    pieces: rows(config.pieces),
  };
}
