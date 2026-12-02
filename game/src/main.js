// main.js — the bootstrap of LETTERDRIFT: read the seed and the screenshot
// scene from the URL, deal a game, wire input, and draw the first frame.
// ?seed=N replays one deal; ?shot=start|play|end stages a screenshot scene.

import { createGame } from './state.js';
import { WORDS, WORD_SET } from './words.js';
import { render } from './render.js';
import { attachInput } from './input.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed')) || ((Math.random() * 2 ** 31) | 0);
const shot = params.get('shot') || '';

const holder = { game: null, wire: null };
let seedCounter = 0;

/** Deal a fresh game (a new seed on every restart) and draw it. */
function newGame() {
  const game = createGame(seed + seedCounter, WORDS, WORD_SET);
  seedCounter += 1;
  holder.game = game;
  if (holder.wire) holder.wire(game);
  if (shot) stageShot(shot, game);
  render(game);
}

newGame();
attachInput(holder, render, newGame);
