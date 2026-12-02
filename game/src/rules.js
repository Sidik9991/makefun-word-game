// rules.js — the pure rules of LETTERDRIFT: can this word be built from this
// rack, is it a real word, and what is it worth. No DOM, no state, no random
// numbers, so Node can test every rule without a browser.

import { LETTER_VALUES } from './letters.js';

/** Extra points by word length: longer words pay for the letters they burn. */
export const LENGTH_BONUS = { 3: 0, 4: 0, 5: 5, 6: 8, 7: 12, 8: 18, 9: 25 };

/** Longest word the rack can ever hold. */
export const MAX_WORD = 9;

/** Shortest word the game accepts. */
export const MIN_WORD = 3;

/** Can `word` be spelled from `rackLetters` (each tile used at most once)? Case-insensitive: the dictionary is lower-case, the rack upper-case. */
export function canForm(word, rackLetters) {
  const pool = {};
  for (const letter of rackLetters) {
    const upper = letter.toUpperCase();
    pool[upper] = (pool[upper] || 0) + 1;
  }
  for (const letter of word) {
    const upper = letter.toUpperCase();
    if (!pool[upper]) return false;
    pool[upper] -= 1;
  }
  return true;
}

/** Is `word` in the dictionary set? Case-insensitive. */
export function isWord(word, wordSet) {
  const lower = word.toLowerCase();
  return lower.length >= MIN_WORD && lower.length <= MAX_WORD && wordSet.has(lower);
}

/**
 * Score a word before it is cast. `slots` are the rack indexes the word uses,
 * in order; `driftIndex` is the slot the drift marker sits on. A word that
 * catches the drift letter scores double — that is the game's central gamble.
 * Returns { base, lengthBonus, driftCatch, total }.
 */
export function scoreWord(word, slots, driftIndex) {
  let base = 0;
  for (const letter of word) base += LETTER_VALUES[letter.toUpperCase()];
  const lengthBonus = LENGTH_BONUS[word.length] || 0;
  const driftCatch = slots.includes(driftIndex);
  const total = (base + lengthBonus) * (driftCatch ? 2 : 1);
  return { base, lengthBonus, driftCatch, total };
}

/**
 * Find the first dictionary word this rack can spell (dictionary order), or
 * null. Used by the autopilot for screenshots and to guarantee every dealt
 * rack has at least one playable word.
 */
export function findWord(rackLetters, wordList, wordSet) {
  for (const word of wordList) {
    if (word.length > rackLetters.length) continue;
    if (!wordSet.has(word)) continue;
    if (canForm(word, rackLetters)) return word;
  }
  return null;
}

/** Rank title for a finished game, by total score. */
export function rankTitle(score) {
  if (score >= 150) return 'Drift Master';
  if (score >= 110) return 'Letter Surfer';
  if (score >= 70) return 'Word Wader';
  if (score >= 40) return 'Tide Walker';
  return 'Driftwood';
}
