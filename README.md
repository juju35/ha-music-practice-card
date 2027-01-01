# ha-music-practice-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-music-practice-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-music-practice-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-music-practice-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-music-practice-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-music-practice-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-music-practice-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-music-practice-card)](https://github.com/juju35/ha-music-practice-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-music-practice-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-music-practice-card/main/images/icon.svg" alt="Music Practice Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-music-practice-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Log practice sessions by instrument and piece and follow progress towards a weekly goal.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-music-practice-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| Music Practice | `custom:music-practice-card` | The illustrated header, then one of three layouts: `sessions`, `pieces`, `weekly` |
| Music Practice Mini | `custom:music-practice-mini-card` | The header alone; a button unfolds the full card |

## Features

- **+15 and +30 minutes in one tap**, added to a number helper of Home Assistant
- **Green once the goal is reached**, amber from half of it
- The illustrated header shows an upright piano, lit by its lamp at night
- Visual editor for both cards
- Light and dark themes
- 22 languages, those of Home Assistant; English is used for the others
- No external dependency: the scenes and the icons are drawn in SVG

### Music Practice

- **Sessions (`sessions`)**: The weekly goal and its progress, then the sessions of the week.
- **Pieces (`pieces`)**: Each piece with its mastery and its tempo.
- **Week (`weekly`)**: The minutes of each day.

### Music Practice Mini

- The same header, alone, 90 px high
- A detail button that unfolds the full card, and folds it back, as does a click anywhere else

## Supported integrations

| Integration | What the cards read |
|---|---|
| [Number helper](https://www.home-assistant.io/integrations/input_number/) (`input_number`) or `number` | Minutes practised this week, added to the written sessions; written by the **+15** and **+30** buttons |

## Prerequisites

- Home Assistant 2024.8.0 or newer.
- Nothing else is required: sessions and pieces are written in the options. A number helper (maximum high enough for a week, such as 1200) is needed only for the **+15** and **+30** buttons.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-music-practice-card&category=plugin)

Then click **Install** and restart Home Assistant.

Or manually:

1. Go to **Settings → Marketplace → Add from link**
2. Paste `https://github.com/juju35/ha-music-practice-card`
3. Select **Dashboard** and click **Add**
4. Click **Install** (resource URL: `/local/community/ha-music-practice-card/music-practice-card.js`)

### Manual

1. Download `music-practice-card.js` and the `music-practice-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-music-practice-card/releases/latest)
2. Copy them all to `/config/www/`
3. Go to **Settings → Dashboards → ⋮ → Resources** → Add `/local/music-practice-card.js` as **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Both cards have a visual editor. The options marked **YAML only** below are written in the code editor.

### Minimal

```yaml
type: custom:music-practice-card
```

### Full example

```yaml
type: custom:music-practice-card
layout: sessions
weekly_goal_min: 180
minutes_entity: input_number.practice_minutes
sessions:
  - instrument: Violin
    piece: Partita No. 2
    minutes: 45
    day: Tue
  - instrument: Cello
    piece: Suite No. 1
    minutes: 35
    day: Thu
pieces:
  - name: Partita No. 2
    instrument: Violin
    mastery: 84
    bpm: 76
  - name: Suite No. 1
    instrument: Cello
    mastery: 62
    bpm: 88
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `title` | both | `Music Practice` | Title of the card |
| `layout` | both | `sessions` | `sessions`, `pieces` or `weekly` |
| `weekly_goal_min` | both | `180` | Weekly goal, in minutes |
| `minutes_entity` | both | — | The number helper that counts the minutes of the week. Without it, no buttons |
| `sessions` | both | — | **YAML only.** The sessions of the week (see below) |
| `pieces` | both | — | **YAML only.** The pieces under way (see below) |
| `illustration` | both | `true` | The illustrated header; `false` for a classic header with a round icon |
| `animations` | both | `true` | The metronome beats and notes rise from the score until the goal of the week is reached. `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | `auto` (night with a dark theme, day with a light theme), `day` or `night` |
| `zoom` | mini | `true` | Detail button at the top right: unfolds the full card and back (`false` removes it) |

### Keys of a session (`sessions`)

| Key | Default | Description |
|---|---|---|
| `instrument`, `piece` | — | What was played |
| `minutes` | `0` | Length |
| `day` | — | `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat` or `Sun`; shown in your language |

### Keys of a piece (`pieces`)

| Key | Default | Description |
|---|---|---|
| `name` | — | Title |
| `instrument` | — | Instrument |
| `mastery` | `0` | Percentage |
| `bpm` | — | Tempo |

## Screenshots

### Animations

The metronome beats and notes rise until the goal of the week is reached:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-music-practice-card/main/screenshots/metronome.gif" alt="the metronome beats and notes rise until the goal of the week is reached, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-music-practice-card/main/screenshots/metronome-dark.gif" alt="the metronome beats and notes rise until the goal of the week is reached, dark" width="380"> |

### Music Practice

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-music-practice-card/main/screenshots/sessions.png" alt="Music Practice, sessions, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-music-practice-card/main/screenshots/sessions-dark.png" alt="Music Practice, sessions, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-music-practice-card/main/screenshots/pieces.png" alt="Music Practice, pieces, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-music-practice-card/main/screenshots/pieces-dark.png" alt="Music Practice, pieces, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-music-practice-card/main/screenshots/weekly.png" alt="Music Practice, week, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-music-practice-card/main/screenshots/weekly-dark.png" alt="Music Practice, week, dark" width="380"> |

### Music Practice Mini

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-music-practice-card/main/screenshots/mini.png" alt="Music Practice Mini, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-music-practice-card/main/screenshots/mini-dark.png" alt="Music Practice Mini, dark" width="380"> |

## How it works

The helper is not reset by the card. An automation does it every Monday:

```yaml
triggers:
  - trigger: time
    at: "00:00:00"
conditions:
  - condition: time
    weekday: [mon]
actions:
  - action: input_number.set_value
    target:
      entity_id: input_number.practice_minutes
    data:
      value: 0
```

The card is redrawn only when something it shows has changed: the other updates of Home Assistant cost nothing, and the page never scrolls by itself.

## Development

```bash
npm ci
npm run build
npm run check
npm test
```

The screenshots are rendered by the **Screenshots** workflow (`npm run screenshots`): do not commit them by hand.

### Releasing

1. Bump `version` in `package.json` and run `npm install` for `package-lock.json`
2. Add a `## <version> - <date>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-music-practice-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`)

## Translations

The cards follow the language of Home Assistant. Currently supported:

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Српски (Serbian, Cyrillic) | `sr` |
| Srpski (Serbian, Latin) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-music-practice-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
