// Keyboard and mouse input for The Vowel Thief. Mouse clicks are wired by
// the renderer; this file owns the keyboard: vowels place, arrows move the
// selected blank, Backspace clears it, H asks for a hint, Enter advances
// past a finished word, and Space or Enter starts a round from the title
// and end screens.

import { SCREEN_END, SCREEN_HOWTO, SCREEN_PLAY, advanceWord, backToHowTo, clearSlot, placeVowel, selectSlot, startRound, useHint } from './state.js';
import { VOWELS } from './words.js';

function blankIndexes(game) {
  const indexes = [];
  game.slots.forEach((slot, i) => {
    if (slot.given === null) indexes.push(i);
  });
  return indexes;
}

function moveSelection(game, step) {
  const blanks = blankIndexes(game);
  if (blanks.length === 0) return;
  const at = blanks.indexOf(game.selectedSlot);
  const next = at === -1 ? blanks[0] : blanks[(at + step + blanks.length) % blanks.length];
  selectSlot(game, next);
}

/** One key press, routed by the screen the game is on. */
export function handleKey(game, key) {
  if (game.screen === SCREEN_HOWTO) {
    if (key === 'Enter' || key === ' ') startRound(game);
    return;
  }
  if (game.screen === SCREEN_END) {
    if (key === 'Enter' || key === ' ') startRound(game);
    if (key.toLowerCase() === 'h') backToHowTo(game);
    return;
  }
  if (game.screen !== SCREEN_PLAY) return;
  const upper = key.toUpperCase();
  if (VOWELS.includes(upper) && key.length === 1) {
    placeVowel(game, upper);
    return;
  }
  if (key === 'ArrowLeft') moveSelection(game, -1);
  else if (key === 'ArrowRight') moveSelection(game, 1);
  else if (key === 'Backspace' || key === 'Delete') clearSlot(game);
  else if (key.toLowerCase() === 'h') useHint(game);
  else if (key === 'Enter' && game.wordDone) advanceWord(game);
}

/** Wire the keyboard to the game; the renderer wires the clicks. */
export function installKeyboard(game) {
  document.addEventListener('keydown', (event) => {
    const tag = event.target && event.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (event.key === ' ' || event.key.startsWith('Arrow')) event.preventDefault();
    handleKey(game, event.key);
  });
}
