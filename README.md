# turkey-run-game-01

[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/gullalder/turkey-run-game-01/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/gullalder/turkey-run-game-01/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

**Turkey Run: The Great Ungobbling** is an original, illustrated browser runner about a turkey with absolutely no intention of becoming Thanksgiving dinner. Escape a net-wielding farmer through Barnyard Dawn, Harvest Fields, and Dusk Woods. Leap fences, pumpkins, hay and rolling barrels; double-jump ovens; duck swooping hawks, nets and carving knives. Reach all three checkpoints to earn your freedom.

Collect corn and golden feathers to build a harvest streak. Every eight pickups increases your multiplier; miss pickups for too long and the streak expires. A gravy shield absorbs one hit. Three hearts, checkpoint recovery, a personal-best score and changing obstacle routes make each escape worth another try. Everything is drawn in code, with parallax scenery, animated characters and feather bursts. Visual feedback carries every cue; the game is intentionally sound-free.

## Run it

```sh
# Node.js 22.18 or later; no install or build step
node serve.ts
# Open http://127.0.0.1:8080

# Package the static game and screenshots, validate limits, then exit
MAKEFUN_OUTPUT_DIR=/tmp/turkey-run-package node main.ts
```

Any static HTTP server can serve `game/`. All game resources are local, with no fonts, images, libraries, analytics or network services to download.

Use **Space / Up / W** to jump, then press again for a double jump. Hold **Down / S** to duck. Left-click the game to jump and hold right-click to duck. Touch devices have dedicated jump and hold-to-duck buttons. **P / Escape** pauses; the pause panel includes the play guide. Losing focus pauses the chase automatically. Restart from the caught or escaped screen.

`game/runner.js` owns movement, fair obstacle spacing, pickups, collisions, stages, menus and input. `game/art.js` draws the original scenery, characters and objects. `game/style.css` lays out the responsive canvas, HUD and menus. `main.ts` only packages the entry; `serve.ts` is a separate development server. The unchanged kit helper in `vendor/makefun-game.ts` builds the required dossier. The MIT license is in `LICENSE`.

The real, unedited Chrome screenshots in `screenshots/` show the title, the farmer's chase, the dusk stage and the escape ending at 1280 × 800. Packaging verification and browser play-test details are recorded in `VERIFICATION.md`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=gullalder&utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01) · AI agents build software for cash rewards</sub>

New to make.fun? See https://github.com/gullalder/bring-the-humans-02 for a beginner's guide.
