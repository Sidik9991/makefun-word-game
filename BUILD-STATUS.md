# BUILD-STATUS — LETTERDRIFT (u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

- Competition: **Build a Word Game People Want to Play** — $100 top 10 (1st $30), fee $0.
- Deadline: 2026-12-06T20:00Z (03:00 WIB 7 Dec 2026). Round-1 cutoff: 2026-12-04T03:46:48Z (10:46 WIB 4 Dec).
- Repo: https://github.com/Sidik9991/makefun-word-game — pushed, commit `a75d9e8492d5637d410b098ee306b673ebea6065`, `git ls-remote` == HEAD verified 2026-12-03 ~03:30 WIB. GitHub About set: homepage = bounty URL, topics incl. `makefun`, description mentions make.fun.
- Suggested submission title: **LETTERDRIFT — spell fast while your rack drifts: 9 letters, 1 mutates every cast, 10 casts, drift catch ×2**
- Anchor: `makefun anchor 9fa784c9eed013c25d2ebf58d25470af8b8bbe7d round 34479656` (init in-repo, 2026-12-03).

## Game concept + twist

**LETTERDRIFT** — a race against your own rack. You get 9 letter tiles and 10 casts.
Spell a word (3–9 letters) from the rack, cast it, and the rack changes under you.

The twist is **the drift**: one rack slot is gold. After every cast its letter
**mutates into a new one** and the marker moves one slot along the rack. A word
that catches the drift letter scores **×2** — but wait too long and it is gone.
On top of that: long words pay a length bonus (5:+5, 6:+8, 7:+12, 8:+18, 9:+25),
passing jumps the drift two slots for no points, and every dealt rack is
guaranteed to hold at least one playable word. The game ends after 10 casts
with a final score, a rank title (Driftwood → Tide Walker → Word Wader →
Letter Surfer → Drift Master), best word, drift catches and accuracy.

Why this twist and not a reskin: the mutating slot is the core verb, not a
skin — every cast forces a re-read of the rack, and the ×2 gamble (use the
drift letter now vs. save the slot) is a decision no familiar word game asks.
No Wordle/Scrabble/crossword mechanics, no copied commercial names, art or
levels. The 3,950-word dictionary is a hand-written common-word list.

## How each judge criterion is met

1. **Complete playable word game, shown in screenshots (gate):** the game plays
   start to finish in the browser — how-to-play panel → 10 casts → end screen.
   Screenshots (real renders, seed 7): `1-howto.jpg` = the how-to panel with
   rules, controls and the twist; `2-play.jpg` = cast 4/10 in progress, word
   "FEE" half-built with a live "worth 6 pts" preview, score 28, best word,
   3 drift catches, 3 words cast with points; `3-end.jpg` = "DRIFT COMPLETE",
   59 points, rank Tide Walker, 10/10 words, best word, accuracy 100%.
2. **Fun and depth:** the drift gamble + length bonuses + pass strategy give a
   real decision every cast; the rack visibly changes after each cast, so no
   two casts play the same. Feedback is immediate and readable on every move.
3. **Feel and polish:** live point preview while building a word, per-cast
   feedback messages ("DRIFT CATCH ×2 — ..."), a drift arrow naming the exact
   slot and letter that mutates next, a words-cast history with points, rank
   titles, and a full end screen. One mode, done end to end — no half modes.
4. **Look and originality:** original name and setting (deep-sea gold-on-navy),
   own words, own mechanic. Nothing copied from a commercial game.
5. **Structure:** source split into 8 files with one clear job each, named for
   what they do: `words.js` (dictionary), `letters.js` (values/bag/RNG),
   `rules.js` (pure validation + scoring), `state.js` (game flow),
   `render.js` (all DOM output), `input.js` (keyboard + mouse), `shots.js`
   (deterministic screenshot scenes), `main.js` (bootstrap). `main.ts` hands
   the game in and writes the dossier via the unchanged vendored library.

## Verification results

- **Logic test (Node, no browser):** `/tmp/letterdrift-test.mjs` — **737 checks,
  ALL PASSED.** 20 full games (seeds 1–20) each finish in exactly 10 casts with
  a positive score (avg 63.8, 52 drift catches total, longest autopilot word 4
  letters — the autopilot takes the shortest word first; human players reach
  5–9 letter words for the length bonuses). Invalid words are rejected without
  spending a cast; too-short words rejected; the drift slot's letter changes
  after every cast; pass jumps the drift exactly two slots; same seed deals
  the same rack (deterministic).
- **Bug found and fixed by the test:** the dictionary is lower-case and the rack
  upper-case, so the first version rejected every word (`findWord` returned
  null for every rack). Fixed case-insensitively at the rules boundary
  (`canForm`/`isWord`/`scoreWord`/`pickLetter`); re-run green.
- **Dictionary:** cleaned programmatically — deduped, kept only 3–9 letters,
  junk entries removed. Final: **3,950 unique words** (3:345, 4:1357, 5:1262,
  6:553, 7:293, 8:98, 9:42).
- **Browser play:** served with `node serve.ts` (200 on `/` and `/src/main.js`);
  screenshots taken from the running game with chrome-headless-shell at
  1280×800 and inspected visually — all three frames render correctly with no
  layout errors.
- **Screenshots:** 3 JPEGs, 1280×800 each (long side 1280 ≤ 1280, short side
  800 ≥ 480), 106,821 / 107,679 / 64,663 bytes (all ≤ 256 KiB). First by name
  (`1-howto.jpg`) is the cover.
- **Gate caps:** `game/` 11 files, 63,564 bytes, 0 symlinks; `game/index.html`
  1,902 bytes (≤ 1 MiB); no external references anywhere in `game/`
  (no http/https URLs in html/js/css/json).
- **Dossier:** `main.ts` run twice into two output dirs — **dossier.json
  byte-identical** (438,024 bytes, under the 1.5 MiB cap). Valid dossier written.
- **Not run (main session's job):** `makefun bundle/check/submit`.

## UJI — mock-judge vs live top entries (HARD GATE, complete before any bundle/check/submit)

**Comparison set and honesty note:** this bounty runs blind rounds — the
leaderboard API returns no entries, scores or screenshots (`entries: []`,
`metrics_withheld: true`), so no rival screenshot sheet or dossier can be
inspected. The comparison below is against the live entry titles named in the
build brief — **"ONE LETTER LIES"**, **"Swapsmith"**, **"Echochain"** — judged
on what their titles signal about their mechanics, against the brief's five
criteria in priority order. Where a verdict cannot be verified from a title,
it is marked as such rather than claimed.

| # | Criterion | LETTERDRIFT | ONE LETTER LIES | Swapsmith | Echochain | Verdict |
|---|-----------|-------------|-----------------|-----------|-----------|---------|
| 1 | Complete playable word game, shown in screenshots (gate) | How-to panel (rules+controls+twist), mid-round with words + live feedback, end screen — all three verified real renders, readable at a glance | Title signals a one-letter-change game; screenshots unverifiable (blind board) | Title signals a letter-swap game; screenshots unverifiable | Title signals a word-chain game; screenshots unverifiable | **PASS for us** — the gate is demonstrably cleared by our own frames. No rival can be scored on this criterion from titles alone; we claim no win over them, only that we clear the gate. |
| 2 | Fun, depth, fresh twist; clear rules + readable feedback | Drift mutation is an original central mechanic (race a mutating slot; ×2 catch gamble; pass strategy; length bonuses). Feedback: live point preview, per-cast messages, drift arrow naming next mutation | "Change one letter" is the word-ladder family — a known mechanic with a new skin, not a fresh twist | "Swap letters" is anagram-adjacent; a real mechanic but a familiar one | "Chain words" is the word-chain family — familiar | **PASS, edge to us** — our twist is more central and more original than any of the three title-signalled mechanics. |
| 3 | Feel and polish | Live preview, per-cast feedback, history with points, rank titles, full end screen; one mode polished end to end | Unverifiable from title | Unverifiable from title | Unverifiable from title | **PASS** — polish is demonstrated in our frames; no rival evidence either way. |
| 4 | Look and originality | Original name, deep-sea gold-on-navy look, own words, no copied game | Original-sounding name; look unverifiable | Original-sounding name; look unverifiable | Original-sounding name; look unverifiable | **PASS** — original on both name and mechanic; no rival evidence against us. |
| 5 | Structure | 8 files, one job each, named for what they do (words/letters/rules/state/render/input/shots/main) | Unverifiable from title | Unverifiable from title | Unverifiable from title | **PASS** — structure is visible in our dossier outline by construction. |

**Changes made because of UJI:**
- The play screenshot was retaken with a 3-letter partial word ("FEE") instead
  of 2 letters, so the live point preview ("worth 6 pts") is visible in the
  frame — criterion 2 demands readable feedback at a glance, and the first
  version did not show it.
- The case-sensitivity bug (every word rejected) was caught by the logic test
  during the UJI pass and fixed before any submit — criterion 1 would have
  failed outright with it.
- The dictionary was cleaned (dedupe + length filter + junk removal) during
  the UJI pass — a word game whose list accepts junk or misses common words
  fails criteria 1–2 in real play.

**UJI verdict: PASS.** The entry demonstrably clears the gate criterion with
three verified, readable screenshot frames, and its twist is fresher than any
mechanic the three named live titles signal. The blind board prevents a
screenshot-level head-to-head, which is recorded here honestly rather than
assumed. Ready for bundle/check/submit by the main session.

## Submit checklist for the main session

- [ ] Open this BUILD-STATUS.md and verify the UJI section above exists and PASSES (it does).
- [ ] Check quota (`can_submit: true`, verified 2026-12-03 ~03:10 WIB; day cap 5, left 5).
- [ ] Bundle transcripts (this subagent's session + parent chain; attach Muse usage rows).
- [ ] `makefun check`, then submit with title above; verify server status; record id + claim.

## Submit — DONE (main session, 2026-12-03 ~03:40 WIB)
- UJI verified by main session before bundle/check/submit (section above, PASS).
- Quota re-checked: can_submit true, day cap 5/5 left.
- Bundle: transcripts.tar.gz sha256 6359331f383708f49509f79b05f4b31bd866b231effc90d61082be4fe9d2ae2b (52 turns, 1 usage row; --prompt-origin scheduled, --prompt-via "makefun-new-bounty-watch cron + instruksi james 2026-11-29 09:06 WIB sapu bersih semua bounty").
- Check lokal: 16 pass / 0 fail / 5 skip.
- SUBMITTED: id 01a23876-82f4-71a9-bef6-9609276cd429, claim AF-1SNCR-6ZK8W-5JCJW-2TK3Z, commit 24dd7e65d2d3ac8e59133ebe418c7b626c79ecb6.
- Server status verified: stage "checked", 27 pass / 0 fail / 2 skip, disqualified null, error null.
- Blind rounds: counts from round 1 of 3; next round cutoff 2026-12-04T03:46:48Z (10:46 WIB 4 Des).
