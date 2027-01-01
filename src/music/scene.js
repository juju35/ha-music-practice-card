// The illustrated header (90 px, by day and by night) and the icons.
import { disc, line, oval, parquet, place, rect, sceneSvg, shadow, shape, srand, times } from "./scene-kit.js";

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

// An upright piano in the sitting room, lit by its floor lamp at night.
const drawMusic = ({ night, playing }) => {
  srand(61);
  const note = (x, y, s = 1, c = "#2b2f36") => place(x, y, oval(0, 0, 1.5, 1.1, c, 'transform="rotate(-18)"') +
    line("M1.3-.4V-6", c, 0.6), s);
  const room = (a, b, w) => rect(0, 0, 520, 90, a) + times(27, (i) => times(4, (j) => shape(`M${i * 20 + (j % 2) * 10} ${j * 15 + 5}q2.4 3 0 6q-2.4-3 0-6`, b))) +
    rect(0, 60, 520, 22, w) + rect(0, 59, 520, 2, "#ffffff", 0, 'opacity=".6"');
  const metronome = (s = 1) => place(0, 0, shadow(0, 0, 11) + shape("M-10 0L-5.6-25H5.6L10 0Z", "#8a4b25") + shape("M5.6-25L10 0H6L3-25Z", "#6a3718") +
    shape("M-6.4-3L-3.6-21.6H3.6L6.4-3Z", "#ecd9ae") + line(times(6, (i) => `M${-1.6 - i * 0.24} ${-19 + i * 2.6}h${3.2 + i * 0.48}`), "#8a6a3a", 0.4) +
    `<g class="${playing ? "beat" : ""}">${line("M0-3.6L5.6-24", "#4b525a", 0.9) + shape("M1.6-15.4L5.6-14.2L4.6-10.6L.8-11.8Z", "#d8a23c")}</g>` + rect(-11, -2.4, 22, 2.6, "#6a3718", 0.8) +
    shape("M-5-25L0-28.4L5-25Z", "#a5622f"), s);
  const piano = (() => {
  const white = times(26, (i) => rect(-74 + i * 5.7, -31.4, 5.3, 5.4, "#fffdf5", 0.5)), black = times(26, (i) => ([0, 1, 3, 4, 5].includes(i % 7) ? rect(-70.5 +
    i * 5.7, -31.4, 3, 3.2, "#1d1a1c") : ""));
  return shadow(0, 0, 80, 0.3) + rect(-80, -66, 160, 66, "#6b2f2a", 2) + rect(-82, -69, 164, 5, "#85403a", 1.5) +
    rect(-82, -69, 164, 1.2, "#b9736a", 0.6) + rect(-72, -60, 44, 24, "#5a2521", 1) + rect(28, -60, 44, 24, "#5a2521", 1) +
    rect(-24, -61, 48, 25, "#5a2521", 1) + line("M-70-58H-30M30-58H70", "#9c564d", 0.5) + [-50, 50].map((x) => line(`M${x - 10} -48q5-7 10 0t10 0`, "#c99a4a", 0.9)).join("") +
    shape("M-82-33H82L80-26H-80Z", "#85403a") + rect(-76, -32, 152, 6.4, "#2a1513") + white + black + rect(-80, -26, 160, 2.4, "#4b1d1a") +
    shape("M-78-24H-70L-73 0H-78ZM78-24H70L73 0H78Z", "#85403a") + rect(-60, -19, 120, 15, "#5a2521", 1) + line("M-58-17H58", "#9c564d", 0.5) +
    [-6, 0, 6].map((x) => rect(x - 1.4, -4, 2.8, 3.4, "#d8a23c", 1)).join("");
})();
  const score = shape("M-22 0L-21-23L-1-21V0Z", "#fffdf5") + shape("M1 0V-21L21-23L22 0Z", "#f5efdd") + line(times(3, (r) => times(3, (k) => `M-19 ${-18 + r * 6 + k * 1.5}H-3M3 ${-18 + r * 6 + k * 1.5}H19`)), "#9aa0a6", 0.3) +
    times(3, (r) => times(4, (i) => note(-16.5 + i * 3.9, -15 + r * 6 + ((i * 7 + r) % 3), 0.6) + note(6 + i * 3.9, -15 +
    r * 6 + ((i * 5 + r) % 3), 0.6)));
  const stool = shadow(0, 0, 18) + line("M-14 0V-15M14 0V-15", "#85403a", 2.6) + rect(-18, -21, 36, 6.4, "#39414c", 2.6) +
    line("M-15-20H15", "#707c8a", 0.8) + times(4, (i) => disc(-11 + i * 7.4, -17.6, 0.6, "#98a3af")) + rect(-16, -15, 32, 2, "#6b2f2a");
  const notes = playing ? [[398, 26], [410, 24], [421, 27]].map(([x, y], i) => `<g class="note n${i}">${note(x, y, 1.9, night ? "#ffe2a0" : "#5b21b6")}</g>`).join("") : "";
  return {
    sky: ["#dbe7e4", "#dbe7e4"],
    back: room("#dce8e3", "#c6d8d1", "#b9ccc4") + line(times(24, (i) => `M${i * 22 + 3} 64h16v14h-16z`), "#9fb8ae", 0.7),
    front: `<g class="wide">${rect(282, 12, 26, 32, "#b98a58", 1) + rect(285, 15, 20, 26, "#f4ead0") + shape("M285 41V33Q291 27 296 32T305 30V41Z", "#7fa8bb") + disc(299, 22, 2.6, "#e0862a") + place(302, 82, shadow(0, 0, 9) + shape("M-8 0L-10-15H10L8 0Z", "#d9733e") + rect(-11, -17, 22, 3.4, "#e88d5b", 1) + times(7, (i) => shape(`M0-16Q${-16 + i * 5.3} ${-26 - (i % 2) * 5} ${-18 + i * 6} ${-31 + Math.abs(i - 3) * 4}Q${-9 + i * 3} ${-24} 0-16Z`, i % 2 ? "#4f8741" : "#6da352")))}</g>` +
      place(408, 82, piano) + place(408, 46, score) + rect(384, 46, 48, 1.6, "#85403a") + place(462, 13, metronome(0.44)) +
      place(408, 82, stool) + place(503, 82, shadow(0, 0, 10) + rect(-9, -2, 18, 2, "#c9952f", 1) + line("M0-2V-56", "#c9952f", 1.8) +
      shape("M-13-52L-8-70H8L13-52Z", "#f0e2bd") + line("M-8.6-52L-5-70M-3-52L-1.6-70M3-52L1.6-70M8.6-52L5-70", "#d3bf8c", 0.6) +
      rect(-13.4, -53, 26.8, 1.6, "#c9952f", 0.6)),
    ground: parquet("#a9784c", "#98693f", "#6f4b2b"),
    glow: notes + (night ? shape("M490 30L472 82H520V82L516 30Z", "#ffe6a0", 'opacity=".16"') + shape("M490 30L495 12H511L516 30Z", "#ffe2a0") +
      line("M494.4 30L498 12M500 30L501.4 12M506 30L504.6 12M511.6 30L508 12", "#d9ae5a", 0.6) : ""),
    indoors: true,
  };
};

export const musicScene = (state) => sceneSvg(drawMusic, state);
