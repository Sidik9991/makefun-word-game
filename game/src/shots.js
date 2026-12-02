// shots.js — the screenshot scenes behind ?shot=start|play|end. Each one plays
// the real rules forward from a fresh game for a fixed number of casts, steered
// by a simple autopilot (take the first dictionary word the rack can spell),
// so every frame is what a short game really looks like and the same seed
// always gives the same frame.

import { findWord } from './rules.js';
import { castCurrent, isOver, pickLetter, rackLetters, startGame, passTurn } from './state.js';

/** One autopilot cast: the first spellable word, or a pass when there is none. */
function autopilotCast(game) {
  const word = findWord(rackLetters(game), game.wordList, game.wordSet);
  if (!word) {
    passTurn(game);
    return;
  }
  for (const letter of word) pickLetter(game, letter);
  castCurrent(game);
}

/**
 * Set `game` to the named scene (start, play or end; any other name is start).
 * Start shows the how-to-play panel; play is mid-game with a word half built;
 * end has played all ten casts and shows the final score.
 */
export function stageShot(name, game) {
  if (name !== 'play' && name !== 'end') return game;
  startGame(game);
  const casts = name === 'end' ? 10 : 3;
  for (let i = 0; i < casts && !isOver(game); i += 1) autopilotCast(game);
  if (name === 'play' && !isOver(game)) {
    const word = findWord(rackLetters(game), game.wordList, game.wordSet);
    if (word && word.length >= 3) {
      pickLetter(game, word[0]);
      pickLetter(game, word[1]);
      pickLetter(game, word[2]);
    }
  }
  return game;
}
