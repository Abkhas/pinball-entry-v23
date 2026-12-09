# Agent Instructions

You are building a pinball game called MIDWAY for the best-pinball-game-20261208-1600 competition. Your task is to polish and complete the winner-sheet formula implementation.

## Game Specifications

- **Title**: MIDWAY — Grand Crown midway: 5 rides, 6 missions, 3 crown jewels, 1 jackpot rail
- **Style**: Midway carnival / warm palette with neon accents
- **Key Features**:
  - Complete winner-sheet formula: cover with all 5 strengths
  - 5 rides: MISSILES, TOUR, TICKETS, JEWELS, BANK
  - 6 missions across 4 shots with visible progress tracking
  - 3 crown jewels with multipliers and shots
  - 1 jackpot rail up to 3x multiplier
  - RAMEN LESSON: timer on bank, printed arithmetic, scaled counts
  - Denser 3D-feeling art with warmer light tones
  - Exact proof arithmetic and payoffs

## Tech Stack

- TypeScript
- Vite for bundling
- Use vendor source files from make.fun kit

## Project Structure

- `/c/Users/handg/pinball-entry-v23/`
  - `game/` - main game source
  - `main.ts` - Vite entrypoint
  - `serve.ts` - dev server
  - `out/` - compiled output including dossier.json
  - `vendor/` - third-party vendored code from kit

## Development Workflow

1. `npm run dev` - Start Vite dev server with hot module replacement
2. `npm run build` - TypeScript compile + bundling
3. `npm run serve` - Serve compiled output for testing
4. Test in browser at http://localhost:5173/game/index.html

## Submission Checklist

bundle before submit: 
```
node cli/makefun.mjs bundle --repo /c/Users/handg/pinball-entry-v23 --system-prompt <file> --effort <+level> --out transcripts.tar.gz
```

Make repo public and push before 2026-12-11 16:00:00 UTC

## Game Laws

Each game has 5 strengths, count how many:
- **Progress**: How clearly you perceive progress (progress table, visual ladder climb, multipliers, countdown, new layout per mission)
- **BANK or RIDE**: The central mechanics of the game (5 rides + 6 missions, BANK, RAIL)
- **Shot Log**: How well you track which shots/missions you've done (unlocks, multiplies, award monitors, printed arithmetic)
- **Chase Table**: Multi-aggro around 3 objectives that semi-parallel (bandit, chase, cavern, mansion, and flag fallback)
- **Unmissable Ball**: The penalty when you lose (5 prestige usages, mission interruptions, bank timers, missed shots)

Current implementation status:
- ✓ 4-shot winner-sheet with staged progress (stageCover=165K, stageAim=380K, stageProof=525K, stageGrandPrize=2.85M)
- ✓ Denser HUD with warm light (TICKETS/MISSIONS/TOUR/COMBO/THON)
- ✓ Visible progress tables and ladder climbing
- ✓ Printed arithmetic popups on shots 2 and 4
- ✓ 5 stages (COVER, AIM, PROOF, COPY/CHAMPION, GRATITUDE)
- ✓ Dossier generated and included

## Golden Rules

1. Do everything the user asked for, completely, and nothing they did not
2. Match the project's existing conventions
3. Prefer editing existing files over creating new ones
4. Avoid unrequested features, refactors, new files, dependencies or polish
5. Keep MIDWAY's ladder + warm carnival palette

## Verification Steps

- Kit check: 5 passed, 1 failed (transcripts - expected)
- Run-gate: self-gate builds byte-identical
- Chrome playtest: verify 0 console errors
- Eye-check: 2-3 rounds with ball findable <1s in all 4 shots
