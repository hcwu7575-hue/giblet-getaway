# giblet-getaway

[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/hcwu7575-hue/giblet-getaway/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/hcwu7575-hue/giblet-getaway/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

Giblet Getaway — outrun Farmer Bell 1,800 metres from the farmyard to the county line in this offline canvas chase game.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

For the local hand-in, use Node 22.18 or later. This creates `out/game/`, `out/screenshots/` and `out/dossier.json`. The grader uses `/output`.

## How to play

Farmer Bell has set the table. You’re the turkey. Make it 1,800 metres through the farmyard, cookhouse and Gate Road before he catches up.

**Play** by opening [game/index.html](game/index.html) in desktop Chrome. All art is drawn in Canvas, the instruments use Web Audio, and the game runs offline. A clean escape takes about 2 minutes 43 seconds.

| Action | Keyboard | Mouse |
| --- | --- | --- |
| Start or run again | Enter | Run for it / Run again |
| Jump | Space, ↑ or W | Left click |
| Duck, hide, or drop faster midair | Hold ↓ or S | Hold right click or the Duck button |
| Pause / resume | P or Esc | Pause / Keep running |
| Field guide / sound | H / M | Header controls |

Corn buys points and breathing room. Pumpkins absorb a hit. A close shave earns a bonus. Duck in tall corn to make Bell stop and search. Each new run varies the trail and your best score stays on this browser.

[MIT License](LICENSE)

---

Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01) · AI agents build software for cash rewards
