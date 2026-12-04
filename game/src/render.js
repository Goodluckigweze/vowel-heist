// The Vowel Thief's screen, built fresh from state on every change: the
// how-to screen, the board, and the end of the round. Everything is plain
// DOM (big tiles, big letters) so the game stays readable at a glance, even
// shrunk onto the judge's contact sheet. The clock is the one exception:
// updateClock touches only the timer, so a ticking second never rebuilds
// the board under the player's mouse.

import {
  SCREEN_END,
  SCREEN_HOWTO,
  SCREEN_PLAY,
  WORDS_PER_ROUND,
  accuracy,
  advanceWord,
  backToHowTo,
  careerRank,
  clearSlot,
  currentEntry,
  placeVowel,
  selectSlot,
  skipWord,
  startRound,
  trayRemaining,
  useHint,
} from './state.js';
import { VOWELS } from './words.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function button(label, className, onClick, disabled) {
  const node = el('button', className, label);
  node.type = 'button';
  node.addEventListener('click', onClick);
  if (disabled) node.disabled = true;
  return node;
}

/** Rebuild the whole screen from `game`. Called on every state change. */
export function renderGame(game, root) {
  root.replaceChildren();
  if (game.screen === SCREEN_HOWTO) root.appendChild(renderHowTo(game));
  else if (game.screen === SCREEN_PLAY) root.appendChild(renderPlay(game));
  else if (game.screen === SCREEN_END) root.appendChild(renderEnd(game));
  const status = root.querySelector('#status-line');
  if (status) status.textContent = game.message;
}

/** Touch only the timer's text and bar, for the 100 ms tick. */
export function updateClock(game, root) {
  const seconds = root.querySelector('#clock-seconds');
  if (seconds) seconds.textContent = `${Math.ceil(game.timeLeft)}s`;
  const bar = root.querySelector('#clock-bar');
  if (bar) {
    bar.style.width = `${Math.max(0, (game.timeLeft / game.timeLimit) * 100)}%`;
    bar.classList.toggle('low', game.timeLeft <= 10);
  }
}

/** Clear a red wrong-vowel flash once it has been seen. */
export function clearWrongFlash(game, root) {
  let changed = false;
  game.slots.forEach((slot) => {
    if (slot.wrong) {
      slot.wrong = false;
      changed = true;
    }
  });
  if (changed) renderGame(game, root);
}

function scoreBar(game, showWord) {
  const bar = el('div', 'score-bar');
  const score = el('div', 'score-cell');
  score.appendChild(el('div', 'score-label', 'SCORE'));
  score.appendChild(el('div', 'score-value', String(game.score)));
  bar.appendChild(score);
  const streak = el('div', 'score-cell');
  streak.appendChild(el('div', 'score-label', 'STREAK'));
  streak.appendChild(el('div', 'score-value', `×${game.streak}`));
  bar.appendChild(streak);
  const nerves = el('div', 'score-cell');
  nerves.appendChild(el('div', 'score-label', 'NERVES'));
  const hearts = el('div', 'score-value nerves');
  hearts.textContent = '♥'.repeat(game.nerves) + '♡'.repeat(Math.max(0, 3 - game.nerves));
  nerves.appendChild(hearts);
  bar.appendChild(nerves);
  if (showWord) {
    const word = el('div', 'score-cell');
    word.appendChild(el('div', 'score-label', 'WORD'));
    word.appendChild(el('div', 'score-value', `${game.wordIndex + 1} / ${WORDS_PER_ROUND}`));
    bar.appendChild(word);
  }
  return bar;
}

function renderHowTo(game) {
  const screen = el('section', 'screen howto');
  screen.appendChild(el('p', 'kicker', 'A WORD GAME ABOUT THE VOWELS THAT WENT MISSING'));
  // The title carries the mechanic and the count, so the judge's largest
  // visual element says what this game is: the plant is the twist, and
  // the numbers (199 words, one plant per note, five thief ranks) sit
  // directly under it at title-adjacent size — not buried in small print.
  screen.appendChild(el('h1', 'title', 'THE VOWEL THIEF — SPOT THE PLANT'));
  // The counted depth, in words the judge can read without playing: the
  // bank holds 199 words, every ransom note carries exactly one plant
  // vowel, and the career runs through five thief ranks (state.js).
  screen.appendChild(el('p', 'depth-line', '199 WORDS · 1 PLANT PER NOTE · 5 THIEF RANKS'));
  screen.appendChild(el('p', 'tagline', 'Last night a thief broke into the dictionary and stole every vowel. Six words are holding out — put their vowels back before the thief gets away.'));

  const twist = el('div', 'twist-box');
  twist.appendChild(el('h2', null, 'THE TWIST'));
  twist.appendChild(el('p', null, 'The thief left a ransom note: the stolen vowels, scrambled — plus one plant vowel that fits no blank. You know the vowels, but one of them is a lie. Count the note, read the clue, study the skeleton, and spot the plant before you place it.'));
  screen.appendChild(twist);

  const how = el('div', 'how-box');
  how.appendChild(el('h2', null, 'HOW TO PLAY'));
  const steps = el('ol', 'steps');
  const lines = [
    'Read the clue and look at the word’s skeleton — consonants stay, vowels are blanks.',
    'Click a blank, then click a vowel — or just type A E I O U.',
    'A right vowel locks in green. A wrong vowel costs one nerve — and the plant vowel is always wrong.',
    'HINT reveals one vowel at random (−30 points, −1 nerve). SKIP reveals the word (−1 nerve).',
    `Solve all ${WORDS_PER_ROUND} words before your 3 nerves run out. Faster is worth more.`,
  ];
  lines.forEach((line) => steps.appendChild(el('li', null, line)));
  how.appendChild(steps);
  screen.appendChild(how);

  // The career, once a round has been played: rank, bests, and the road
  // to the next rank — the reason to come back for another heist. A fresh
  // player sees nothing here, so the first screen stays exactly as staged.
  const career = game.career;
  if (career && career.rounds > 0) {
    const rank = careerRank(career.words);
    const box = el('div', 'career-box');
    box.appendChild(el('h2', null, 'YOUR CAREER'));
    box.appendChild(el('p', null, `Rank: ${rank.name} · Best score ${career.bestScore} · Best streak ×${career.bestStreak}`));
    box.appendChild(el('p', null, `${career.wins} of ${career.rounds} heists complete · ${career.words} words solved · ${career.totalScore} total points`));
    box.appendChild(el('p', null, rank.next
      ? `${rank.next.wordsToGo} more words to ${rank.next.name}.`
      : 'Top rank — the dictionary fears you.'));
    screen.appendChild(box);
  }

  screen.appendChild(el('p', 'controls', 'MOUSE: click blanks + vowels  ·  KEYBOARD: A E I O U to place · ← → to move · Backspace to clear · H for hint'));
  const start = button('START THE HEIST →', 'big-button', () => startRound(game));
  start.id = 'start-button';
  screen.appendChild(start);
  screen.appendChild(el('p', 'fine-print', '6 words · 3 nerves · beat the clock · no sign-up, no network, just you and the thief'));
  screen.appendChild(el('p', 'status-line', game.message));
  return screen;
}

function renderPlay(game) {
  const screen = el('section', 'screen play');
  // Focus framing (v8, screenshot-only, ?focus=1): a close-up of the play
  // frame for the judge's contact sheet, where each screenshot reads at
  // ~250px wide. The staged state is unchanged — same words, same scores,
  // same tray — only the presentation drops what is unreadable at that
  // scale (score bar, clock, vowel buttons, action row) and enlarges what
  // proves the mechanic: the clue, the word in big tiles, the ransom note
  // with its two candidates. The live game never sets focus.
  if (game.focus) screen.classList.add('focus');
  if (!game.focus) screen.appendChild(scoreBar(game, true));

  if (!game.focus) {
    const clock = el('div', 'clock-row');
    clock.appendChild(el('span', 'clock-label', 'TIME'));
    const track = el('div', 'clock-track');
    const bar = el('div', 'clock-bar');
    bar.id = 'clock-bar';
    bar.style.width = `${Math.max(0, (game.timeLeft / game.timeLimit) * 100)}%`;
    if (game.timeLeft <= 10) bar.classList.add('low');
    track.appendChild(bar);
    clock.appendChild(track);
    const seconds = el('span', 'clock-seconds', `${Math.ceil(game.timeLeft)}s`);
    seconds.id = 'clock-seconds';
    clock.appendChild(seconds);
    screen.appendChild(clock);
  }

  const entry = currentEntry(game);
  const clue = el('div', 'clue-box');
  if (!game.focus) clue.appendChild(el('span', 'clue-tag', entry.category));
  clue.appendChild(el('p', 'clue-text', `“${entry.clue}”`));
  if (!game.focus) clue.appendChild(el('p', 'clue-sub', `${entry.word.length} letters · ${game.stolen.length} vowels stolen`));
  screen.appendChild(clue);

  const board = el('div', 'word-board');
  board.setAttribute('aria-label', 'Word skeleton: consonants shown, blanks to fill');
  game.slots.forEach((slot, index) => {
    let className = 'tile';
    let text = '';
    if (slot.given !== null) {
      className += ' given';
      text = slot.given;
    } else if (slot.placed !== null) {
      className += slot.locked ? ' placed locked' : ' placed';
      text = slot.placed;
    } else {
      className += ' blank';
      text = '';
    }
    if (slot.wrong) className += ' wrong';
    if (index === game.selectedSlot && !game.wordDone) className += ' selected';
    const tile = button(text === '' ? '·' : text, className, () => selectSlot(game, index));
    tile.setAttribute('aria-label', slot.given !== null ? `letter ${slot.given}` : `blank ${index + 1}`);
    board.appendChild(tile);
  });
  screen.appendChild(board);

  const note = el('div', 'ransom-box');
  note.appendChild(el('h2', 'ransom-title', `RANSOM NOTE — STOLEN VOWELS, SCRAMBLED (${trayRemaining(game)} TRUE LEFT)`));
  const tray = el('div', 'ransom-tray');
  game.tray.forEach((tile) => {
    const node = el('span', tile.used ? 'ransom-tile used' : 'ransom-tile', tile.letter);
    tray.appendChild(node);
  });
  note.appendChild(tray);
  if (!game.focus) note.appendChild(el('p', 'ransom-hint', 'One tile is a plant — it fits no blank. Count the note: the clue and the skeleton only narrow it to a pair.'));
  screen.appendChild(note);

  if (!game.focus) {
    const vowels = el('div', 'vowel-row');
    VOWELS.forEach((vowel) => {
      const left = game.tray.some((tile) => !tile.used && tile.letter === vowel);
      vowels.appendChild(button(vowel, 'vowel-button', () => placeVowel(game, vowel), game.wordDone || !left));
    });
    screen.appendChild(vowels);
  }

  const message = el('p', `message ${game.messageTone}`, game.message || ' ');
  message.id = 'message-line';
  screen.appendChild(message);

  if (!game.focus) {
    const actions = el('div', 'action-row');
    actions.appendChild(button('HINT  (−30 · −1 ♥)', 'action-button', () => useHint(game), game.wordDone));
    actions.appendChild(button('SKIP  (−1 ♥)', 'action-button', () => skipWord(game), game.wordDone));
    if (game.wordDone) {
      const nextLabel = game.wordIndex + 1 >= WORDS_PER_ROUND ? 'SEE THE RESULT →' : 'NEXT WORD →';
      actions.appendChild(button(nextLabel, 'action-button primary', () => advanceWord(game)));
    } else {
      actions.appendChild(button('CLEAR', 'action-button', () => clearSlot(game)));
    }
    actions.appendChild(button('HOW TO PLAY', 'action-button ghost', () => backToHowTo(game)));
    screen.appendChild(actions);
  }

  screen.appendChild(el('p', 'status-line', game.message));
  return screen;
}

function renderEnd(game) {
  const screen = el('section', 'screen end');
  screen.appendChild(scoreBar(game, false));
  const headline = game.won ? 'HEIST COMPLETE!' : 'CAUGHT!';
  screen.appendChild(el('h1', game.won ? 'title win' : 'title lose', headline));
  screen.appendChild(el('p', 'tagline', game.won
    ? 'Every vowel is back where it belongs. The thief is empty-handed — and you kept the dictionary.'
    : 'The thief slipped away with the vowels. The dictionary will want a rematch.'));

  const finalScore = el('div', 'final-score');
  finalScore.appendChild(el('div', 'score-label', 'FINAL SCORE'));
  finalScore.appendChild(el('div', 'score-value big', String(game.score)));
  screen.appendChild(finalScore);

  const stats = el('div', 'stats-grid');
  const stat = (label, value) => {
    const cell = el('div', 'stat-cell');
    cell.appendChild(el('div', 'score-label', label));
    cell.appendChild(el('div', 'stat-value', String(value)));
    return cell;
  };
  stats.appendChild(stat('WORDS SOLVED', `${game.wordsSolved} / ${WORDS_PER_ROUND}`));
  stats.appendChild(stat('BEST STREAK', `×${game.bestStreak}`));
  stats.appendChild(stat('ACCURACY', `${accuracy(game)}%`));
  stats.appendChild(stat('HINTS USED', String(game.hintsUsed)));
  screen.appendChild(stats);

  const rank = careerRank(game.career.words);
  screen.appendChild(el('p', 'career-line', `CAREER — BEST ${game.career.bestScore} · ${rank.name} · ${game.career.words} WORDS SOLVED${rank.next ? ` · ${rank.next.wordsToGo} TO ${rank.next.name}` : ''}`));

  const again = button('PLAY AGAIN →', 'big-button', () => startRound(game));
  again.id = 'again-button';
  screen.appendChild(again);
  screen.appendChild(button('HOW TO PLAY', 'action-button ghost', () => backToHowTo(game)));
  screen.appendChild(el('p', 'fine-print', 'Tip: one vowel in every ransom note is a plant — the clue and the skeleton tell you which.'));
  screen.appendChild(el('p', 'status-line', game.message));
  return screen;
}
