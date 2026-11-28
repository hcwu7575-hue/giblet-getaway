# Giblet Getaway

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

**Local hand-in** on Node 22.18 or later

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This creates `out/game/`, `out/screenshots/` and `out/dossier.json`. The grader uses `/output`.

[![Make.fun turkey escape game bounty](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/c/turkey-run-game-01)

[MIT License](LICENSE)
