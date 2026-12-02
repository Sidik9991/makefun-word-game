// state.js — one game of LETTERDRIFT from deal to final score: the rack, the
// drift marker, the cast count, and what each cast does to them. Rendering and
// input live elsewhere; this file only moves the game forward.

import { CASTS_PER_GAME, RACK_SIZE, drawTile, makePile, makeRng } from './letters.js';
import { canForm, findWord, isWord, scoreWord } from './rules.js';

/** A fresh game, dealt from `seed`. Screen starts on the how-to-play panel. */
export function createGame(seed, wordList, wordSet) {
  const rng = makeRng(seed);
  const pile = makePile(rng);
  const rack = [];
  for (let i = 0; i < RACK_SIZE; i += 1) rack.push(drawTile(pile));
  const game = {
    seed,
    rng,
    pile,
    wordList,
    wordSet,
    rack,
    drift: 0,
    cast: 1,
    score: 0,
    wordsPlayed: [],
    bestWord: null,
    bestScore: 0,
    driftCatches: 0,
    attempts: 0,
    hits: 0,
    current: [],
    screen: 'howto',
    message: '',
    lastCast: null,
  };
  ensurePlayable(game);
  return game;
}

/** The letters of the rack, in slot order. */
export function rackLetters(game) {
  return game.rack.map((tile) => tile.letter);
}

/** True once the tenth cast has been spent. */
export function isOver(game) {
  return game.cast > CASTS_PER_GAME;
}

/**
 * Guarantee the rack can spell at least one dictionary word, by mutating
 * random non-drift tiles until it can (bounded, so it always returns).
 */
export function ensurePlayable(game) {
  for (let tries = 0; tries < 60; tries += 1) {
    if (findWord(rackLetters(game), game.wordList, game.wordSet)) return true;
    const slot = Math.floor(game.rng() * RACK_SIZE);
    if (slot === game.drift) continue;
    game.rack[slot] = drawTile(game.pile);
  }
  return !!findWord(rackLetters(game), game.wordList, game.wordSet);
}

/** The word the player is building right now, from the picked slots. */
export function currentWord(game) {
  return game.current.map((slot) => game.rack[slot].letter).join('');
}

/** Pick rack slot `slot` into the current word (ignored when already picked). */
export function pickSlot(game, slot) {
  if (game.screen !== 'play') return false;
  if (game.current.includes(slot)) return false;
  if (game.current.length >= 9) return false;
  game.current.push(slot);
  game.message = '';
  return true;
}

/** Pick the first free slot holding `letter` (keyboard play). Case-insensitive. */
export function pickLetter(game, letter) {
  const upper = letter.toUpperCase();
  for (let slot = 0; slot < RACK_SIZE; slot += 1) {
    if (game.rack[slot].letter === upper && !game.current.includes(slot)) {
      return pickSlot(game, slot);
    }
  }
  return false;
}

/** Drop the last picked letter. */
export function undoPick(game) {
  game.current.pop();
  game.message = '';
}

/** Clear the word being built. */
export function clearCurrent(game) {
  game.current = [];
  game.message = '';
}

/** Begin play from the how-to-play panel. */
export function startGame(game) {
  game.screen = 'play';
  game.message = 'Spell a word from the rack — then watch the drift move.';
}

/**
 * Replace the rack tiles at `slots` with fresh draws, then mutate the drift
 * slot's letter into a new one (never the same letter twice in a row).
 */
function refreshRack(game, slots) {
  for (const slot of slots) game.rack[slot] = drawTile(game.pile);
  const old = game.rack[game.drift].letter;
  let tile = drawTile(game.pile);
  let guard = 0;
  while (tile.letter === old && guard < 12) {
    tile = drawTile(game.pile);
    guard += 1;
  }
  game.rack[game.drift] = tile;
}

/** Advance the drift marker `steps` slots around the rack. */
function advanceDrift(game, steps) {
  game.drift = (game.drift + steps) % RACK_SIZE;
}

/**
 * Cast the word being built. Returns 'ok', 'short', 'notword' or 'noform'.
 * On 'ok' the score, the rack, the drift and the cast count all move.
 */
export function castCurrent(game) {
  const word = currentWord(game);
  game.attempts += 1;
  if (word.length < 3) {
    game.message = 'Too short — words need at least 3 letters.';
    return 'short';
  }
  if (!isWord(word, game.wordSet)) {
    game.message = `"${word}" is not in the word list — try another.`;
    return 'notword';
  }
  if (!canForm(word, rackLetters(game))) {
    game.message = 'Those letters are not all in the rack.';
    return 'noform';
  }
  const result = scoreWord(word, game.current, game.drift);
  game.score += result.total;
  game.hits += 1;
  if (result.driftCatch) game.driftCatches += 1;
  if (result.total > game.bestScore) {
    game.bestScore = result.total;
    game.bestWord = word;
  }
  game.wordsPlayed.push({ word, points: result.total, driftCatch: result.driftCatch });
  game.lastCast = { word, ...result };
  refreshRack(game, game.current.slice());
  advanceDrift(game, 1);
  game.current = [];
  game.cast += 1;
  if (isOver(game)) {
    game.screen = 'end';
    game.message = '';
  } else {
    game.message = result.driftCatch
      ? `DRIFT CATCH ×2 — "${word}" scored ${result.total}.`
      : `"${word}" scored ${result.total}. The drift moved.`;
  }
  ensurePlayable(game);
  return 'ok';
}

/**
 * Pass a cast: no points, the drift mutates and jumps two slots instead of
 * one. The escape hatch when a rack has nothing worth spelling.
 */
export function passTurn(game) {
  game.attempts += 1;
  game.lastCast = null;
  refreshRack(game, []);
  advanceDrift(game, 2);
  game.current = [];
  game.cast += 1;
  if (isOver(game)) {
    game.screen = 'end';
    game.message = '';
  } else {
    game.message = 'Passed — the drift jumped two slots. No points.';
  }
  ensurePlayable(game);
  return 'pass';
}
