// input.js — keyboard and mouse for LETTERDRIFT: type or click tiles to build
// a word, Enter to cast, Backspace to undo, Esc to clear, P to pass. The
// holder always points at the live game, so a restart needs no re-wiring.

import { castCurrent, clearCurrent, isOver, pickLetter, pickSlot, startGame, undoPick, passTurn } from './state.js';

/**
 * Wire the buttons and the keyboard. `holder` is { game } and is read fresh on
 * every event, so swapping holder.game for a new game just works. `render`
 * redraws the screen after each move; `restart` starts a brand-new game.
 */
export function attachInput(holder, render, restart) {
  document.getElementById('cast-btn').addEventListener('click', () => {
    const game = holder.game;
    if (game.screen !== 'play') return;
    castCurrent(game);
    render(game);
  });
  document.getElementById('clear-btn').addEventListener('click', () => {
    const game = holder.game;
    if (game.screen !== 'play') return;
    clearCurrent(game);
    render(game);
  });
  document.getElementById('pass-btn').addEventListener('click', () => {
    const game = holder.game;
    if (game.screen !== 'play') return;
    passTurn(game);
    render(game);
  });

  document.addEventListener('keydown', (event) => {
    const game = holder.game;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (game.screen === 'howto') {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        startGame(game);
        render(game);
      }
      return;
    }
    if (game.screen === 'end') {
      if (event.key === 'Enter') {
        event.preventDefault();
        restart();
      }
      return;
    }
    if (game.screen !== 'play') return;
    if (/^[a-zA-Z]$/.test(event.key)) {
      pickLetter(game, event.key.toUpperCase());
      render(game);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      castCurrent(game);
      render(game);
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      undoPick(game);
      render(game);
    } else if (event.key === 'Escape') {
      clearCurrent(game);
      render(game);
    } else if (event.key === 'p' || event.key === 'P') {
      passTurn(game);
      render(game);
    }
  });

  // Tile clicks and overlay buttons come back through the game object, so the
  // renderer can wire them when it builds the DOM.
  const wire = (game) => {
    game.onPick = (slot) => {
      if (holder.game !== game || game.screen !== 'play') return;
      pickSlot(game, slot);
      render(game);
    };
    game.onStart = () => {
      startGame(game);
      render(game);
    };
    game.onAgain = () => restart();
  };
  wire(holder.game);
  holder.wire = wire;
}
