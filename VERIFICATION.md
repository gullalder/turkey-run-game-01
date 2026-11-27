# Verification

Verified on 2026-11-28 with desktop Google Chrome in headless mode at 1280 × 800 and Node v22.21.1. Browser automation used the machine's existing Playwright installation; it is not a game dependency.

## Browser play

- Loaded the title screen from the separate local static server and clicked Start.
- Exercised keyboard jump and double-jump, pause and resume, and the unattended caught ending.
- Played all 1,350 metres with keyboard events chosen from read-only game telemetry. The final-code run cleared both checkpoint screens, entered Dusk Woods, and reached victory with three hearts, a gravy shield and 21,848 points. No game state was changed by the play-test.
- Used Playwright's virtual clock to advance browser frames for the final run. The game used its ordinary animation loop, movement, spawns, collisions and scoring throughout. An earlier real-time run also reached victory.
- Inspected the actual title, chase, dusk and victory screenshots for visible rendering, legible HUD, complete menus and absence of clipping. These are direct JPEG screenshots, without editing or compositing.
- Checked caught-screen restart, pause freezing distance, mouse jump and mouse double-jump separately. Observed no external-origin resource requests and no JavaScript page errors.

## Package

Executed the grader entrypoint twice in fresh scratch directories with a ten-second subprocess timeout:

```sh
MAKEFUN_OUTPUT_DIR=<scratch-a> /root/autodl-tmp/node22/bin/node main.ts
MAKEFUN_OUTPUT_DIR=<scratch-b> /root/autodl-tmp/node22/bin/node main.ts
diff -r <scratch-a> <scratch-b>
```

Both executions exited 0 with no stderr in 0.254 and 0.267 seconds. Each produced `game/`, `screenshots/` and a 591,751-byte `dossier.json`. Recursive diff exited 0 with no differences. The entrypoint starts no server and performs no network access.

The four screenshots are valid JPEGs at 1280 × 800, each below 256 KiB. The kit's dossier helper matches the original byte for byte. Both game JavaScript modules pass `node --check`. No game assets, fonts or libraries load from outside `game/`.

The repository is prepared locally only. No push or competition submission was performed. `.makefun/repo-about.json` records the GitHub About metadata for publication alongside the required README badges and referral footer.
