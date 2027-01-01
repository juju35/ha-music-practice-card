import { pickerDefine } from "../card-picker.js";
import { MusicPracticeCard } from "./card.js";
import { MusicPracticeCardEditor } from "./editor.js";
import { MusicPracticeMiniCard } from "./mini.js";

const MUSIC_PRACTICE_CARD_VERSION = "__VERSION__";

pickerDefine("music-practice-card-editor", MusicPracticeCardEditor);
for (const [type, Card] of [
  ["music-practice-card", MusicPracticeCard],
  ["music-practice-mini-card", MusicPracticeMiniCard],
]) {
  pickerDefine(type, Card);
  (window.customCards ??= []).push({
    type,
    version: MUSIC_PRACTICE_CARD_VERSION,
    name: type === "music-practice-card" ? "Music Practice" : "Music Practice Mini",
    preview: true,
    description: "Log practice sessions by instrument and piece towards a weekly goal",
    documentationURL: "https://github.com/juju35/ha-music-practice-card",
  });
}

console.info(`%c HA-MUSIC-PRACTICE-CARD %c v${MUSIC_PRACTICE_CARD_VERSION} `, "background:#7c3aed;color:#fff;font-weight:700", "");
