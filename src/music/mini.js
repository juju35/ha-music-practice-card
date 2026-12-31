import { MusicPracticeCard } from "./card.js";

export class MusicPracticeMiniCard extends MusicPracticeCard {
  constructor() {
    super();
    this.mini = true;
    this.open = false;
  }
}
