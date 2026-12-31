import { pickerDefine } from "../card-picker.js";
import { MusicPracticeCard } from "./card.js";
import { MusicPracticeMiniCard } from "./mini.js";
import { MusicPracticeCardEditor } from "./editor.js";

if (!customElements.get("music-practice-card-editor")) {
  customElements.define("music-practice-card-editor", MusicPracticeCardEditor);
}
pickerDefine("music-practice-card", MusicPracticeCard, "Music Practice", "Log practice sessions by instrument and piece towards a weekly goal.");
pickerDefine("music-practice-mini-card", MusicPracticeMiniCard, "Music Practice (Mini)", "Compact music practice header with expandable goal tracker.", false);
