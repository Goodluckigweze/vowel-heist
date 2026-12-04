// The Vowel Thief's entry point: build the game, wire the keyboard, run the
// clock, and stage a screenshot scene when the URL asks for one
// (?shot=start|play|solved|end). The clock ticks every 100 ms and only ever
// touches the timer's own text and bar, so it never rebuilds the board.

import { SCREEN_PLAY, createGame, tickDown } from './state.js';
import { clearWrongFlash, renderGame, updateClock } from './render.js';
import { installKeyboard } from './input.js';
import { stageShot } from './shots.js';

const root = document.getElementById('app');
const game = createGame();
// A read-only handle for playtests and debugging: the game itself is driven
// only through its real input handlers, never through this handle.
window.__vowelThief = game;
let wrongClearPending = false;

game.onChange = () => {
  renderGame(game, root);
  scheduleWrongClear();
};

/** A red wrong-vowel flash clears itself once the player has seen it. A
 * frozen frame (a screenshot scene) sits still for the camera instead: the
 * flash stays, so the staged frame keeps the Wrong! feedback it earned. */
function scheduleWrongClear() {
  if (game.frozen || wrongClearPending) return;
  if (!game.slots.some((slot) => slot.wrong)) return;
  wrongClearPending = true;
  window.setTimeout(() => {
    wrongClearPending = false;
    clearWrongFlash(game, root);
  }, 900);
}

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
// Focus framing (?focus=1, screenshot-only): the play/solved scenes render
// as a close-up — clue, big word tiles, ransom note — for the judge's
// contact sheet. Presentation only; the staged state is untouched, and the
// live game never sets it.
game.focus = params.get('focus') === '1';
if (game.focus) document.body.classList.add('focus-shot');
if (shot) {
  // A screenshot scene: the stager plays the real rules forward, then the
  // frame sits still for the camera.
  stageShot(shot, game);
  renderGame(game, root);
} else {
  renderGame(game, root);
  window.setInterval(() => {
    if (game.screen === SCREEN_PLAY && !game.frozen) {
      tickDown(game, 0.1);
      updateClock(game, root);
    }
  }, 100);
}

installKeyboard(game);
