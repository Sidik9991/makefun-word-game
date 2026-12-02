# LETTERDRIFT — spell fast while your rack drifts: 9 letters, 1 mutates every cast, 10 casts, drift catch ×2

A complete, original browser word game for the make.fun bounty
**u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01**. Spell words from
a 9-letter rack — but the rack never sits still: the gold drift tile mutates
into a new letter after every cast, and catching it in a word scores double.

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Sidik9991/makefun-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Sidik9991/makefun-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

## The game

- **The twist — the drift:** one rack slot is gold. After every cast its letter
  mutates into a new one and the marker moves one slot along the rack. A word
  that catches the drift letter scores **×2**. Wait too long and it is gone.
- **A real game, start to finish:** 9-letter rack, words of 3–9 letters from a
  3,950-word dictionary, 10 casts per game, then a final score with a rank
  title (Driftwood → Drift Master), best word, drift catches and accuracy.
- **Readable feedback on every move:** the word being built shows its point
  preview live, invalid words say why, each cast reports its points, and the
  words-cast list keeps every score.
- **Strategy in a small space:** long words pay a length bonus (5 letters +5, 6
  +8, 7 +12, 8 +18, 9 +25), passing jumps the drift two slots for no points,
  and every dealt rack is guaranteed to hold at least one playable word.
- **How to play, inside the game:** the opening panel shows the rules, the
  controls and the twist, so the first screenshot carries them to the judge.

## Controls

- **Click** tiles or **type** letters to build a word
- **Enter** cast the word · **Backspace** undo a letter
- **Esc** clear the word · **P** pass this cast

## Play it

Serve `game/` with any static server (`node serve.ts`, then open
http://localhost:8080) — no build step, no network, no install. Keyboard and
mouse, desktop Chrome.

## Files

- `game/src/words.js` — the 3,950-word dictionary
- `game/src/letters.js` — letter values, the draw bag, the seeded random source
- `game/src/rules.js` — pure rules: can this word be built, is it real, what is it worth
- `game/src/state.js` — one game from deal to final score
- `game/src/render.js` — everything the player sees
- `game/src/input.js` — keyboard and mouse
- `game/src/shots.js` — the deterministic screenshot scenes
- `game/src/main.js` — bootstrap
- `main.ts` — hands `game/` and `screenshots/` in and writes the dossier
