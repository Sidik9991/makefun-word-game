// render.js — everything the player sees: the rack, the score bar, the word
// being built, the feedback line, the history, and the how-to-play / end
// overlays. It only reads the game; it never changes it.

import { CASTS_PER_GAME } from './letters.js';
import { currentWord, isOver, rackLetters } from './state.js';
import { scoreWord, rankTitle } from './rules.js';

const $ = (id) => document.getElementById(id);

/** The how-to-play panel: the rules, the controls, and the twist, all on screen. */
export function howtoHtml() {
  return `
<h2>HOW TO PLAY</h2>
<p><b>LETTERDRIFT</b> is a race against your own rack. You get <b>9 letters</b> and <b>10 casts</b>.
Spell a word from the rack, cast it, and the rack changes under you.</p>
<h3>THE TWIST — THE DRIFT</h3>
<p>The gold tile is the <b>drift letter</b>. After every cast it <b>mutates into a new letter</b>
and the marker moves one slot along the rack. Catch the drift letter in your word and the
whole word scores <b>×2</b> — but wait too long and it is gone.</p>
<h3>RULES</h3>
<ul>
<li>Words are <b>3–9 letters</b>, spelled from the rack, each tile used once.</li>
<li>Cast tiles are replaced with fresh letters; the drift tile mutates too.</li>
<li><b>Pass</b> skips a cast for no points — the drift jumps two slots instead.</li>
<li>Long words pay a bonus: 5 letters +5, 6 +8, 7 +12, 8 +18, 9 +25.</li>
</ul>
<h3>CONTROLS</h3>
<ul>
<li><kbd>Click</kbd> tiles or <kbd>type</kbd> letters to build a word</li>
<li><kbd>Enter</kbd> cast the word &nbsp;·&nbsp; <kbd>Backspace</kbd> undo a letter</li>
<li><kbd>Esc</kbd> clear the word &nbsp;·&nbsp; <kbd>P</kbd> pass this cast</li>
</ul>
<button id="start-btn" type="button">START DRIFTING</button>`;
}

/** The end-of-game panel: final score, rank, and the game's numbers. */
export function endHtml(game) {
  const accuracy = game.attempts === 0 ? 0 : Math.round((100 * game.hits) / game.attempts);
  const best = game.bestWord ? `"${game.bestWord.toUpperCase()}" (${game.bestScore} pts)` : '—';
  return `
<h2>DRIFT COMPLETE</h2>
<div class="big">${game.score} POINTS</div>
<div class="rank">Rank: ${rankTitle(game.score)}</div>
<p class="stats">Words cast: ${game.wordsPlayed.length} of ${CASTS_PER_GAME}<br>
Best word: ${best}<br>
Drift catches: ${game.driftCatches} &nbsp;·&nbsp; Accuracy: ${accuracy}%</p>
<button id="again-btn" type="button">PLAY AGAIN</button>`;
}

/** Rebuild the rack tiles from the game. */
function renderRack(game) {
  const rack = $('rack');
  rack.innerHTML = '';
  game.rack.forEach((tile, slot) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'tile' + (slot === game.drift ? ' drift' : '') + (game.current.includes(slot) ? ' picked' : '');
    el.setAttribute('role', 'option');
    el.setAttribute('aria-selected', game.current.includes(slot) ? 'true' : 'false');
    el.setAttribute('aria-label', `Tile ${slot + 1}: ${tile.letter}, ${tile.value} points${slot === game.drift ? ', drift letter' : ''}`);
    el.innerHTML = `<span class="letter">${tile.letter}</span><span class="points">${tile.value} pt${tile.value === 1 ? '' : 's'}</span>`;
    el.addEventListener('click', () => {
      if (game.onPick) game.onPick(slot);
    });
    rack.appendChild(el);
  });
  $('drift-arrow').textContent = game.screen === 'play' ? `▲ DRIFT — slot ${game.drift + 1} (${game.rack[game.drift].letter}) mutates next` : '';
}

/** The word being built, with its point preview. */
function renderWord(game) {
  const word = currentWord(game);
  $('current-word').textContent = word;
  if (word.length >= 3) {
    const preview = scoreWord(word, game.current, game.drift);
    $('preview').innerHTML = preview.driftCatch
      ? `worth <b>${preview.total} pts</b> — <span class="catch">DRIFT CATCH ×2!</span>`
      : `worth <b>${preview.total} pts</b>`;
  } else if (word.length > 0) {
    $('preview').textContent = 'keep going — words need at least 3 letters';
  } else {
    $('preview').textContent = '';
  }
}

/** The words already cast, newest last, with their points. */
function renderHistory(game) {
  const list = $('history-list');
  list.innerHTML = '';
  if (game.wordsPlayed.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'No words cast yet — your first cast shows up here.';
    list.appendChild(li);
    return;
  }
  for (const entry of game.wordsPlayed) {
    const li = document.createElement('li');
    li.innerHTML = `<b>${entry.word.toUpperCase()}</b> — <span class="pts">${entry.points} pts</span>${entry.driftCatch ? ' ⚡ drift catch ×2' : ''}`;
    list.appendChild(li);
  }
}

/** Draw the whole screen from the game. Call after every move. */
export function render(game) {
  $('score').textContent = String(game.score);
  $('cast').textContent = isOver(game) ? `${CASTS_PER_GAME} / ${CASTS_PER_GAME}` : `${game.cast} / ${CASTS_PER_GAME}`;
  $('best').textContent = game.bestWord ? `${game.bestWord.toUpperCase()} (${game.bestScore})` : '—';
  $('catches').textContent = String(game.driftCatches);
  $('message').textContent = game.message;
  renderRack(game);
  renderWord(game);
  renderHistory(game);
  const overlay = $('overlay');
  if (game.screen === 'howto') {
    overlay.hidden = false;
    $('overlay-card').innerHTML = howtoHtml();
    const start = $('start-btn');
    if (start) start.addEventListener('click', () => { if (game.onStart) game.onStart(); });
  } else if (game.screen === 'end') {
    overlay.hidden = false;
    $('overlay-card').innerHTML = endHtml(game);
    const again = $('again-btn');
    if (again) again.addEventListener('click', () => { if (game.onAgain) game.onAgain(); });
  } else {
    overlay.hidden = true;
  }
}
