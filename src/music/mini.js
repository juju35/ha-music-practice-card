import { MusicPracticeCard } from "./card.js";

export class MusicPracticeMiniCard extends MusicPracticeCard {
  mini = true;

  static getConfigElement() {
    const editor = MusicPracticeCard.getConfigElement();
    editor.mini = true;
    return editor;
  }

  getGridOptions() {
    return this.open ? { columns: 12, min_columns: 6 } : { columns: 6, min_columns: 6 };
  }
}
