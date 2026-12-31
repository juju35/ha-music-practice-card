// 90 px illustrated banner scenes (day/night, 3 layouts) and SVG icon paths.

export const MP_ICONS = {
  note: "M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z",
  expand: "M10 4H4v6h2V6h4V4zm10 6V4h-6v2h4v4h2zm-6 10h6v-6h-2v4h-4v2zM4 14v6h6v-2H6v-4H4z",
  collapse: "M8 4v4H4v2h6V4H8zm8 0v6h6V8h-4V4h-2zm-6 10H4v2h4v4h2v-6zm8 0v6h2v-4h4v-2h-6z",
};

export const svgPath = (d, size = 18) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;

export function zoomButton(open, t) {
  const icon = open ? MP_ICONS.collapse : MP_ICONS.expand;
  const label = t(open ? "zoom_out" : "zoom_in");
  return `<button class="zoom" type="button" title="${label}" aria-label="${label}" aria-expanded="${open}">${svgPath(icon, 15)}</button>`;
}

export function musicScene({ layout, night, uid }) {
  const skyTop = night ? "#1e1638" : "#ede9fe";
  const skyBot = night ? "#312e81" : "#ddd6fe";
  const ground = night ? "#2e1065" : "#7c3aed";

  let motif = "";
  if (layout === "pieces") {
    motif = `
      <path d="M260 32 H490 M260 42 H490 M260 52 H490 M260 62 H490" stroke="#7c3aed" stroke-width="1.2" opacity="0.45"/>
      <circle cx="320" cy="42" r="5" fill="#6d28d9"/><rect x="324" y="20" width="2.5" height="22" fill="#6d28d9"/>
      <circle cx="375" cy="52" r="5" fill="#7c3aed"/><rect x="379" y="28" width="2.5" height="24" fill="#7c3aed"/>
      <circle cx="430" cy="37" r="5" fill="#8b5cf6"/><rect x="434" y="16" width="2.5" height="21" fill="#8b5cf6"/>`;
  } else if (layout === "weekly") {
    motif = [24, 38, 30, 48, 34, 52, 42]
      .map((h, i) => `<rect x="${300 + i * 24}" y="${74 - h}" width="14" height="${h}" rx="3" fill="#7c3aed" opacity="${night ? 0.8 : 0.65}"/>`)
      .join("");
  } else {
    motif = `
      <polygon points="365,74 385,24 397,24 417,74" fill="#6d28d9" opacity="0.85"/>
      <line x1="391" y1="68" x2="409" y2="30" stroke="#fef3c7" stroke-width="3" stroke-linecap="round"/>
      <circle cx="403" cy="42" r="4" fill="#fbbf24"/>`;
  }

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBot}"/></linearGradient></defs>
    <rect width="520" height="90" fill="url(#${uid}-sky)"/>
    <rect y="74" width="520" height="16" fill="${ground}" opacity="0.45"/>
    ${motif}
  </svg>`;
}
