import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { bundle } from "../scripts/bundle.mjs";

export const source = bundle("src/index.js");
export const distCode = readFileSync(new URL("../dist/music-practice-card.js", import.meta.url), "utf8");

const file = new URL(`../report/assembled-${process.pid}.mjs`, import.meta.url);
mkdirSync(new URL(".", file), { recursive: true });
writeFileSync(
  file,
  `
const HTMLElement = class {};
const customElements = { get() {}, define() {} };
const window = {};
const document = { addEventListener() {}, removeEventListener() {} };
${source}
export {
  practiceSummary,
  weeklyBuckets,
  normalizeConfig,
  musicScene,
  MP_CSS,
  STRINGS,
  MusicPracticeCard,
  MusicPracticeMiniCard,
  MusicPracticeCardEditor,
};
`,
);
export const mod = await import(file.href);
