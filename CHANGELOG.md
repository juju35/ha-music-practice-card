# Changelog

## 1.1.1 - 2027-01-02

### Fixes
- A duration that is negative or not a number no longer changes the total nor the chart

## 1.1.0 - 2027-01-01

### Features
- **The header moves**: the metronome beats and notes rise from the score until the goal of the week is reached.
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

## 1.0.0 - 2026-12-31

### Features
- **Music Practice card (`custom:music-practice-card`)** with three layouts: sessions (`sessions`), pieces (`pieces`), week (`weekly`).
- **Music Practice Mini card (`custom:music-practice-mini-card`)**: the illustrated header alone, and a button that unfolds the full card; a click anywhere else folds it back.
- **+15 and +30 minutes in one tap**, added to a number helper of Home Assistant.
- **Green once the goal is reached**, amber from half of it.
- The illustrated header shows an upright piano, lit by its lamp at night.
- **Visual editor** for both cards, light and dark themes, 22 languages.
