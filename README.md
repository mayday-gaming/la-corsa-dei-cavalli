<div align="center">

<a href="https://mayday-gaming.github.io/la-corsa-dei-cavalli/"><img src="docs/cover.jpg" alt="The horse race board: four horses on a grass track at a fairground, with face-down track cards" width="860"></a>

# La corsa dei cavalli

**The classic horse race played with Italian cards, against computer opponents.**

[![Play in your browser](https://img.shields.io/badge/▶_play-in_your_browser-b03a2e?style=for-the-badge)](https://mayday-gaming.github.io/la-corsa-dei-cavalli/)

![version: 0.1.0](https://img.shields.io/badge/version-0.1.0-3f8f88) ![platform: phone + desktop](https://img.shields.io/badge/platform-phone_+_desktop-555) ![language: Italian](https://img.shields.io/badge/language-Italian-555)

</div>

A family game from Italian Christmas tables: four horses, one per suit, and a deck of Italian cards that decides who moves. Bet on a horse and hope the cards are on your side.

## Features

- Illustrated deck, horse sprites and track
- Animated horses, particles, generated sound and music
- Rival AI that bets with its own logic
- A two-column desktop layout with larger cards and track

## How to play

1. **Stake.** Every race, everyone puts 20 chips into the pot.
2. **Bets.** Bet on one or more horses. The fewer bets a horse has, the more it pays.
3. **Draw.** Every card moves the horse of that suit one step. The first to seven steps wins.
4. **Track cards.** When all four horses reach one of the six face-down cards, it is turned: that suit goes back one step.
5. **Raise.** When a horse reaches the fourth step, betting reopens, once.
6. **Payout.** Whoever bet on the winner shares the pot in proportion. If nobody did, it rolls over to the next race.

After five races, whoever has the most chips wins.

## Run it locally

It is plain HTML, CSS and JavaScript: no dependencies and no build step.

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Built with

- HTML, CSS and JavaScript, no dependencies
- Canvas for the horses, Web Audio for the sound

## Project layout

| File | Contents |
| --- | --- |
| `rules.js` | Rules and AI, with no access to the page |
| `horses.js` | Animated horses on canvas |
| `fx.js` | Particles, sounds and generated music |
| `app.js` | Interface and game phases |
| `tools/art.py`, `tools/paint.py` | Generate the cards, horses and track in `art/` |
| `tools/playtest.py` | Plays a whole day in Chromium |

The scripts in `tools/` need `playwright`, `opencv-python-headless` and `numpy`. The background, the card back
and the portraits come from the sister game [Mercante in fiera](https://github.com/mayday-gaming/mercante-in-fiera).

## Changelog and authors

- What changed in each version: [CHANGELOG.md](CHANGELOG.md)
- Who made what, and the work by others it uses: [AUTHORS.md](AUTHORS.md)

---

<div align="center">

<sub>Part of <a href="https://mayday-gaming.github.io/"><b>Mayday Gaming</b></a>, hand-made games that run in the browser · made by <a href="https://github.com/its-me-mayday">Luca Maggio</a></sub>

</div>
