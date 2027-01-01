// 90 px illustrated banner scenes (day/night, 3 layouts) and SVG icon paths.

export const MP_ICONS = {
  note: "M12 3V13.55C11.41 13.21 10.73 13 10 13C7.79 13 6 14.79 6 17S7.79 21 10 21 14 19.21 14 17V7H18V3H12Z",
  expand: "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",
  collapse: "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",
};

export const svgPath = (d, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

export function zoomButton(open, t) {
  const label = t(open ? "zoom_out" : "zoom_in");
  return `<button class="zoom" type="button" title="${label}" aria-label="${label}" aria-expanded="${open}">${svgPath(open ? MP_ICONS.collapse : MP_ICONS.expand)}</button>`;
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

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <defs><linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBot}"/></linearGradient></defs>
    <rect width="520" height="90" fill="url(#${uid}-sky)"/>
    <g transform="translate(0,8)">${motif}</g>
    <rect y="82" width="520" height="8" fill="${ground}"/>
    <path d="M0 85.5 H520 M40 82 V85.5 M130 82 V85.5 M220 82 V85.5 M310 82 V85.5 M400 82 V85.5 M490 82 V85.5 M85 85.5 V90 M175 85.5 V90 M265 85.5 V90 M355 85.5 V90 M445 85.5 V90" stroke="rgba(0,0,0,0.18)" stroke-width=".7" fill="none"/>
    <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.22)"/>
  </svg>`;
}
