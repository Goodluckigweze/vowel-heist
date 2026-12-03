// Screenshot scenes for The Vowel Thief, staged through the real game: each
// scene plays the rules forward from a fresh round with a fixed seed and a
// simple pilot that places the true vowels, so every frame is what a short
// game really looks like and the same seed always gives the same frame.
// ?shot=start shows the how-to screen, ?shot=play a round in progress,
// ?shot=solved a word just solved, ?shot=end a finished round.
//
// The play and solved scenes use DIFFERENT fixed seeds on purpose, so the
// two frames show different words: play stages POLICE (seed 27, word 3)
// in progress, solved stages SONATA (seed 56, word 3) just solved. No
// score or streak is ever hand-set: words 1–2 are solved through real
// gameplay first, so the score and the streak on screen are earned, and
// the clock is moved only by ticking it down, never by writing a number
// into it. The solved scene sets the clock BEFORE solving, so the "+N
// time" in the SOLVED message is 5 times the seconds the clock shows and
// the streak bonus is 25 times the streak the score bar shows.

import { SCREEN_END, SCREEN_PLAY, advanceWord, placeVowel, startRound, tickDown } from './state.js';

const SHOT_SEED = 27;
const SOLVED_SEED = 56;

/** The true vowel that belongs in the selected blank right now. */
function trueVowel(game) {
  const entry = game.words[game.wordIndex];
  return entry.word[game.selectedSlot];
}

/** The plant vowel in the current word's ransom note (fits no blank). */
function plantVowel(game) {
  const tile = game.tray.find((t) => t.plant && !t.used);
  return tile ? tile.letter : null;
}

/** Place the true vowels of the current word, one per call, in order. Stops
 * after `count` placements, or while `leaveOpen` blanks are still empty, so
 * a scene can show a word part-solved instead of finished. */
function solveCurrentWord(game, count = Infinity, leaveOpen = 0) {
  let placed = 0;
  while (!game.wordDone && placed < count) {
    const open = game.slots.filter((slot) => slot.given === null && !slot.locked).length;
    if (open <= leaveOpen) break;
    const before = game.selectedSlot;
    if (before < 0) break;
    placeVowel(game, trueVowel(game));
    placed += 1;
    if (game.selectedSlot === before && !game.wordDone) break;
  }
  return placed;
}

/** Solve the current word fully through real gameplay, then move on. */
function solveWord(game) {
  solveCurrentWord(game);
  if (game.screen === SCREEN_PLAY) advanceWord(game);
}

/**
 * Set `game` to the named scene and return the screen to show. Any other
 * name is the how-to screen.
 */
export function stageShot(name, game) {
  if (name !== 'play' && name !== 'solved' && name !== 'end') {
    return { screen: 'howto' };
  }
  if (name === 'solved') {
    // Just solved: SONATA, just solved: words 1–2 solved for real (FLAIR,
    // ENAMEL), but the clock is ticked BEFORE each solve, so the scores are
    // earned, not maximal — 15s tick away on word 1 (30s left: 100 + 150
    // time + 25 streak = 275) and 12s on word 2 (30s left: 100 + 150 + 50
    // = 300), a prior total of 575 at streak ×2. Then eleven seconds tick
    // away on word 3 before it is solved, so the clock reads 28s and the
    // SOLVED message pays 140 time — 5 × 28 — beside a streak of ×3 paying
    // 75. Total 890 = 275 + 300 + 315, all earned. The ticks happen BEFORE
    // frozen is set: tickDown early-returns while frozen, so a tick placed
    // after the freeze would silently do nothing and the old maximal totals
    // would come back wearing new comments.
    startRound(game, SOLVED_SEED);
    tickDown(game, 15);
    solveWord(game);
    tickDown(game, 12);
    solveWord(game);
    tickDown(game, 11);
    game.frozen = true;
    solveCurrentWord(game);
    return { screen: SCREEN_PLAY };
  }
  startRound(game, SHOT_SEED);
  if (name === 'play') {
    // POLICE, in progress: words 1–2 solved for real (PISTOL, ENAMEL) with
    // the clock ticked before each solve (15s on word 1, 12s on word 2 —
    // prior total 575 at streak ×2, both earned), then seven seconds tick
    // away on word 3, two of its three vowels are placed, and the plant
    // vowel is placed in the last blank: a genuine wrong guess, so one
    // nerve is lost, the Wrong! message shows, and the last blank flashes
    // red. The ticks happen BEFORE frozen is set, for the same reason as
    // the solved scene.
    tickDown(game, 15);
    solveWord(game);
    tickDown(game, 12);
    solveWord(game);
    tickDown(game, 7);
    solveCurrentWord(game, Infinity, 1);
    game.frozen = true;
    placeVowel(game, plantVowel(game));
    return { screen: SCREEN_PLAY };
  }
  // end: play a whole round cleanly, so the end screen reads HEIST COMPLETE
  // with a real score, a real streak and real stats behind it. Ten seconds
  // tick away on EVERY word before it is solved — 300 + 310 + 320 + 330 +
  // 340 + 350 = 1950, all earned — and the freeze is set only AFTER the
  // round is played, because tickDown does nothing while frozen.
  while (game.screen === SCREEN_PLAY) {
    tickDown(game, 10);
    solveCurrentWord(game);
    if (game.screen === SCREEN_PLAY) advanceWord(game);
  }
  game.frozen = true;
  return { screen: SCREEN_END };
}
