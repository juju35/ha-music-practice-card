// Data model for ha-music-practice-card: weekly goal tracking, pieces, and 7-day breakdown.

const LAYOUTS = new Set(["sessions", "pieces", "weekly"]);
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function practiceSummary(config = {}, extraMinutes = 0) {
  const goal = Math.max(15, Number(config.weekly_goal_min) || 180);
  const sessions = Array.isArray(config.sessions) ? config.sessions : [];
  const total = sessions.reduce((s, x) => s + (Number(x.minutes) || 0), 0) + Math.max(0, Number(extraMinutes) || 0);
  const pct = Math.min(100, Math.round((total / goal) * 100));
  const tone = total >= goal ? "ok" : total >= goal * 0.5 ? "amber" : "idle";
  return { goal, total, pct, tone, sessions };
}

export function weeklyBuckets(sessions = [], extraMinutes = 0) {
  const map = new Map(DAYS.map((d) => [d, 0]));
  for (const s of sessions) {
    const day = DAYS.includes(s.day) ? s.day : "Mon";
    map.set(day, (map.get(day) || 0) + (Number(s.minutes) || 0));
  }
  if (extraMinutes > 0) map.set("Sun", (map.get("Sun") || 0) + extraMinutes);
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
    sessions: Array.isArray(config.sessions) ? config.sessions : [],
    pieces: Array.isArray(config.pieces) ? config.pieces : [],
  };
}
