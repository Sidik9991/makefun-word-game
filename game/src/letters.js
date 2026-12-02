// letters.js — the letter economy of LETTERDRIFT: what each letter is worth,
// how new letters are drawn, and the seeded random source the whole game shares.
// No game rules live here, only the bag and the numbers.

/** Point value of one letter, by its Scrabble-like family. */
export const LETTER_VALUES = {
  A: 1, E: 1, I: 1, O: 1, U: 1, L: 1, N: 1, S: 1, T: 1, R: 1,
  D: 2, G: 2,
  B: 3, C: 3, M: 3, P: 3,
  F: 4, H: 4, V: 4, W: 4, Y: 4,
  K: 5,
  J: 8, X: 8,
  Q: 10, Z: 10,
};

/** The draw bag: one string, each letter repeated by how common it is. */
export const LETTER_BAG =
  'AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ';

/** Small deterministic PRNG (mulberry32) so a seed always replays the same game. */
export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A shuffled draw pile built from the bag; refills itself when it runs out. */
export function makePile(rng) {
  let pile = [];
  function refill() {
    pile = LETTER_BAG.split('');
    for (let i = pile.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = pile[i];
      pile[i] = pile[j];
      pile[j] = tmp;
    }
  }
  refill();
  return {
    draw() {
      if (pile.length === 0) refill();
      return pile.pop();
    },
  };
}

/** Deal one fresh rack tile: a letter with its value attached. */
export function drawTile(pile) {
  const letter = pile.draw();
  return { letter, value: LETTER_VALUES[letter] };
}

/** The rack size. Nine tiles: enough room for long words, small enough to read. */
export const RACK_SIZE = 9;

/** How many casts make one game. */
export const CASTS_PER_GAME = 10;
