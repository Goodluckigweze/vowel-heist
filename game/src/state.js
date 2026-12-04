// The Vowel Thief's rules, as pure state: no DOM here, so the same state can
// be driven by a human, by the screenshot stager, or by a playtest script.
// A round is six words. The thief steals every vowel and leaves a ransom
// note: the stolen vowels, scrambled — plus one plant vowel that fits no
// blank. The player puts the true vowels back in the right slots; the plant
// is the trap, and only the clue and the skeleton say which vowel it is.
// A wrong vowel costs a nerve; three nerves lost and the player is caught.
// Solve all six words and the heist is complete.

import { pickRoundWords, stealVowels, VOWELS } from './words.js';
import { freshSeed, makeRng } from './random.js';

export const WORDS_PER_ROUND = 6;
export const STARTING_NERVES = 3;
export const WORD_BASE_POINTS = 100;
export const TIME_BONUS_PER_SECOND = 5;
export const STREAK_BONUS = 25;
export const HINT_COST = 30;
export const SCREEN_HOWTO = 'howto';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

/**
 * The career: what persists between rounds, so repeat play has a reason
 * beyond the next shuffle. Best score, best streak, rounds played and won,
 * words solved and total score live in localStorage under one key — the
 * round's own score and streak still reset every round, so a career
 * record never changes what a single heist pays. A browser with no
 * storage just plays each round fresh: the career reads as zeros.
 */
const CAREER_KEY = 'vowel-thief-career-v1';
export const THIEF_RANKS = [
  { words: 0, name: 'PICKPOCKET' },
  { words: 12, name: 'BURGLAR' },
  { words: 30, name: 'CAT BURGLAR' },
  { words: 60, name: 'MASTERMIND' },
  { words: 120, name: 'GHOST OF THE DICTIONARY' },
];

/** The thief rank for a career word count, and what the next rank needs. */
export function careerRank(wordsSolved) {
  let rank = THIEF_RANKS[0];
  let next = null;
  for (const entry of THIEF_RANKS) {
    if (wordsSolved >= entry.words) rank = entry;
    else { next = entry; break; }
  }
  return { name: rank.name, next: next ? { name: next.name, wordsToGo: next.words - wordsSolved } : null };
}

function loadCareer() {
  const blank = { rounds: 0, wins: 0, words: 0, bestScore: 0, bestStreak: 0, totalScore: 0 };
  try {
    if (typeof window === 'undefined' || !window.localStorage) return blank;
    const raw = window.localStorage.getItem(CAREER_KEY);
    if (!raw) return blank;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return blank;
    const num = (value) => (typeof value === 'number' && Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0);
    return {
      rounds: num(parsed.rounds),
      wins: num(parsed.wins),
      words: num(parsed.words),
      bestScore: num(parsed.bestScore),
      bestStreak: num(parsed.bestStreak),
      totalScore: num(parsed.totalScore),
    };
  } catch {
    return blank;
  }
}

function saveCareer(career) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(CAREER_KEY, JSON.stringify(career));
  } catch {
    // Private mode or no storage: the round still counts, the career
    // simply does not persist past this session.
  }
}

/** Seconds on the clock for word `index` (0-based): the thief hurries you. */
export function wordTimeLimit(index) {
  return Math.max(25, 45 - 3 * index);
}

/** A fresh game: the how-to screen, no round started yet. */
export function createGame() {
  return {
    screen: SCREEN_HOWTO,
    seed: freshSeed(),
    words: [],
    wordIndex: 0,
    slots: [],
    stolen: [],
    plant: null,
    tray: [],
    selectedSlot: -1,
    score: 0,
    streak: 0,
    bestStreak: 0,
    nerves: STARTING_NERVES,
    timeLeft: 0,
    timeLimit: 0,
    wordsSolved: 0,
    placements: 0,
    wrongPlacements: 0,
    hintsUsed: 0,
    skipsUsed: 0,
    message: '',
    messageTone: 'info',
    wordDone: false,
    wordOutcome: '',
    won: false,
    frozen: false,
    career: loadCareer(),
    onChange: null,
  };
}

function announce(game, message, tone = 'info') {
  game.message = message;
  game.messageTone = tone;
  if (game.onChange) game.onChange();
}

/** Deal a fresh round from the game's seed and open its first word. */
export function startRound(game, seed = freshSeed()) {
  const rng = makeRng(seed);
  game.seed = seed;
  game.words = pickRoundWords(rng, WORDS_PER_ROUND);
  game.wordIndex = 0;
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.nerves = STARTING_NERVES;
  game.wordsSolved = 0;
  game.placements = 0;
  game.wrongPlacements = 0;
  game.hintsUsed = 0;
  game.skipsUsed = 0;
  game.won = false;
  game.screen = SCREEN_PLAY;
  openWord(game);
  announce(game, 'Word 1 of 6 — put the stolen vowels back!', 'info');
}

/** Open the current word: build its skeleton and scramble its ransom note. */
function openWord(game) {
  const entry = game.words[game.wordIndex];
  const { slots, stolen } = stealVowels(entry.word);
  game.slots = slots;
  game.stolen = stolen;
  // Scramble the ransom note with the round's own rng, so the note never
  // simply spells the answer in order.
  const rng = makeRng(game.seed + 101 + game.wordIndex * 17);
  // The plant: the word's own designated bait vowel — the one that makes a
  // plausible rival word look possible, so the ransom note's vowel counts
  // are what rule the rival out (see the rival named on each entry in
  // words.js). It is a vowel the word did not lose, so it fits no blank.
  // A word that ever arrives without one falls back to a random vowel the
  // word did not lose, so the trap still works.
  const candidates = VOWELS.filter((vowel) => !stolen.includes(vowel));
  const plant = candidates.includes(entry.plant)
    ? entry.plant
    : candidates[Math.floor(rng() * candidates.length)];
  game.plant = plant;
  const tiles = [
    ...stolen.map((letter) => ({ letter, used: false, plant: false })),
    { letter: plant, used: false, plant: true },
  ];
  for (let i = tiles.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  game.tray = tiles;
  game.selectedSlot = firstBlankSlot(game);
  game.timeLimit = wordTimeLimit(game.wordIndex);
  game.timeLeft = game.timeLimit;
  game.wordDone = false;
  game.wordOutcome = '';
}

function firstBlankSlot(game) {
  for (let i = 0; i < game.slots.length; i += 1) {
    if (game.slots[i].given === null) return i;
  }
  return -1;
}

function nextBlankSlot(game, from) {
  for (let i = from + 1; i < game.slots.length; i += 1) {
    if (game.slots[i].given === null && !game.slots[i].locked) return i;
  }
  for (let i = 0; i <= from; i += 1) {
    if (game.slots[i].given === null && !game.slots[i].locked) return i;
  }
  return from;
}

/** The word on show right now. */
export function currentEntry(game) {
  return game.words[game.wordIndex];
}

/**
 * How many TRUE stolen vowels are still unplaced. The plant tile is never
 * counted: it is not a vowel the word needs, so a count that included it
 * would promise a placement that does not exist.
 */
export function trayRemaining(game) {
  return game.tray.filter((tile) => !tile.used && !tile.plant).length;
}

/** True once every blank holds a vowel. */
export function wordIsFilled(game) {
  return game.slots.every((slot) => slot.given !== null || slot.placed !== null);
}

/** Pick a blank slot to fill next (clicking a tile does this). */
export function selectSlot(game, index) {
  if (game.screen !== SCREEN_PLAY || game.wordDone) return;
  const slot = game.slots[index];
  if (!slot || slot.given !== null) return;
  game.selectedSlot = index;
  if (game.onChange) game.onChange();
}

/**
 * Put a vowel from the ransom tray into the selected blank. A right vowel
 * locks in green and scores; a wrong one flashes red, costs a nerve, and the
 * tile goes back in the tray. The plant vowel is always wrong, wherever it
 * is placed. When the last blank fills, the word is judged.
 */
export function placeVowel(game, vowel) {
  if (game.screen !== SCREEN_PLAY || game.wordDone) return false;
  if (!VOWELS.includes(vowel)) return false;
  const slotIndex = game.selectedSlot;
  if (slotIndex < 0) return false;
  const slot = game.slots[slotIndex];
  if (slot.given !== null || slot.locked) return false;
  const tileIndex = game.tray.findIndex((tile) => !tile.used && tile.letter === vowel);
  if (tileIndex === -1) return false;
  const answer = currentEntry(game).word[slotIndex];
  game.placements += 1;
  if (vowel === answer) {
    slot.placed = vowel;
    slot.locked = true;
    game.tray[tileIndex].used = true;
    announce(game, `Right! ${vowel} belongs there.`, 'good');
    game.selectedSlot = nextBlankSlot(game, slotIndex);
    if (wordIsFilled(game)) judgeWord(game);
    else if (game.onChange) game.onChange();
    return true;
  }
  slot.wrong = true;
  game.wrongPlacements += 1;
  loseNerve(game, `Wrong! ${vowel} does not go there — the thief laughs.`);
  if (game.screen === SCREEN_END) return false;
  if (game.onChange) game.onChange();
  return false;
}

/** Clear the selected blank (the tile goes back in the tray). */
export function clearSlot(game) {
  if (game.screen !== SCREEN_PLAY || game.wordDone) return;
  const slot = game.slots[game.selectedSlot];
  if (!slot || slot.given !== null || !slot.placed || slot.locked) return;
  const tile = game.tray.find((t) => t.used && t.letter === slot.placed);
  if (tile) tile.used = false;
  slot.placed = null;
  if (game.onChange) game.onChange();
}

/**
 * A hint reveals one blank's true vowel — a RANDOM open blank, never the
 * first by design — for points and a nerve. The rival dies only when the
 * hint happens to land on a slot where the true word and its rival differ,
 * so a hint no longer settles the word by itself: the ransom note is still
 * the tiebreaker you can trust. And the nerve is the price that kills
 * hint-first play as a strategy: three hints in a round get you caught,
 * the same as three wrong vowels, so no one can buy their way through a
 * round one hint per word. A hint is still worth it when you are stuck:
 * it costs what one wrong guess costs, but locks in a true vowel that
 * probably resolves the pair.
 */
export function useHint(game) {
  if (game.screen !== SCREEN_PLAY || game.wordDone) return;
  const open = game.slots
    .map((slot, i) => (slot.given === null && !slot.locked ? i : -1))
    .filter((i) => i >= 0);
  if (open.length === 0) return;
  // A seeded pick, so the same round always deals the same hint: a fresh
  // generator on its own offset, never the round's dealing stream.
  const rng = makeRng(game.seed + 997 + game.wordIndex * 37 + game.hintsUsed * 11);
  const pick = open[Math.floor(rng() * open.length)];
  const answer = currentEntry(game).word[pick];
  const tileIndex = game.tray.findIndex((tile) => !tile.used && tile.letter === answer);
  if (tileIndex !== -1) game.tray[tileIndex].used = true;
  game.slots[pick].placed = answer;
  game.slots[pick].locked = true;
  // A hint locks its slot the way a right placement does, so the selection
  // moves on when the hint took the selected blank — otherwise the
  // keyboard would sit on a locked tile and typing would do nothing.
  if (game.selectedSlot === pick) game.selectedSlot = nextBlankSlot(game, pick);
  game.score = Math.max(0, game.score - HINT_COST);
  game.hintsUsed += 1;
  announce(game, `Hint: slot ${pick + 1} is ${answer}. −${HINT_COST} points, −1 nerve.`, 'info');
  if (wordIsFilled(game)) judgeWord(game);
  else if (game.onChange) game.onChange();
  // The nerve is the hint's price, paid after the vowel lands — the same
  // order as a skip or a timeout (reveal, then the nerve), so spending
  // your last nerve on a hint gets you caught.
  loseNerve(game, null);
  if (game.screen === SCREEN_PLAY && game.onChange) game.onChange();
}

/** Give up on the word: it is revealed, a nerve is lost, and play moves on. */
export function skipWord(game) {
  if (game.screen !== SCREEN_PLAY || game.wordDone) return;
  game.skipsUsed += 1;
  revealWord(game);
  announce(game, `Skipped! The word was ${currentEntry(game).word}.`, 'bad');
  loseNerve(game, null);
}

/** Judge a filled word: solved words pay base points plus a time bonus and a streak bonus (25 per word of the streak, counting the word just solved). */
function judgeWord(game) {
  game.wordDone = true;
  const entry = currentEntry(game);
  const filled = game.slots.map((slot) => slot.given ?? slot.placed).join('');
  if (filled === entry.word) {
    // The streak counts the word just solved, so the bonus is 25 times the
    // streak the score bar shows after this solve — the SOLVED message
    // adds up from the clock and the streak beside it.
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const timeBonus = Math.ceil(game.timeLeft) * TIME_BONUS_PER_SECOND;
    const streakBonus = game.streak * STREAK_BONUS;
    const earned = WORD_BASE_POINTS + timeBonus + streakBonus;
    game.score += earned;
    game.wordsSolved += 1;
    game.wordOutcome = 'solved';
    announce(game, `SOLVED! ${entry.word} — +${earned} points (${WORD_BASE_POINTS} + ${timeBonus} time + ${streakBonus} streak).`, 'good');
  } else {
    game.wordOutcome = 'wrong';
    announce(game, `Not quite — that spells ${filled}. The thief keeps the word.`, 'bad');
    loseNerve(game, null);
  }
}

/** Show the word's true vowels in its blanks. */
function revealWord(game) {
  const entry = currentEntry(game);
  game.slots.forEach((slot, i) => {
    if (slot.given === null) {
      slot.placed = entry.word[i];
      slot.locked = true;
    }
  });
  game.tray.forEach((tile) => {
    tile.used = true;
  });
  game.wordDone = true;
  game.wordOutcome = 'revealed';
}

/** Lose one nerve; at zero nerves the round ends, caught. */
function loseNerve(game, message) {
  game.nerves -= 1;
  if (message) announce(game, message, 'bad');
  if (game.nerves <= 0) {
    game.nerves = 0;
    endRound(game, false);
  }
}

/** The clock ran out on this word: the word is revealed and a nerve is lost. */
export function tickDown(game, seconds) {
  if (game.screen !== SCREEN_PLAY || game.wordDone || game.frozen) return;
  game.timeLeft = Math.max(0, game.timeLeft - seconds);
  if (game.timeLeft <= 0) {
    revealWord(game);
    announce(game, `Time's up! The word was ${currentEntry(game).word}.`, 'bad');
    loseNerve(game, null);
  }
  // No onChange on an ordinary tick: the clock is updated in place by the
  // renderer, so a ticking timer never rebuilds the board.
}

/** Move on to the next word, or end the round when the sixth is done. */
export function advanceWord(game) {
  if (game.screen !== SCREEN_PLAY || !game.wordDone) return;
  if (game.wordIndex + 1 >= WORDS_PER_ROUND) {
    endRound(game, true);
    return;
  }
  game.wordIndex += 1;
  openWord(game);
  announce(game, `Word ${game.wordIndex + 1} of ${WORDS_PER_ROUND} — the thief struck again!`, 'info');
}

/** End the round: won when every word was played through, caught otherwise. The round is written into the career either way — best score and best streak, rounds played and won, words solved and total score — so the next heist has a record to beat. */
function endRound(game, won) {
  game.won = won && game.nerves > 0;
  game.screen = SCREEN_END;
  const career = game.career ?? loadCareer();
  career.rounds += 1;
  if (game.won) career.wins += 1;
  career.words += game.wordsSolved;
  career.bestScore = Math.max(career.bestScore, game.score);
  career.bestStreak = Math.max(career.bestStreak, game.bestStreak);
  career.totalScore += game.score;
  saveCareer(career);
  game.career = career;
  if (game.onChange) game.onChange();
}

/** Back to the how-to screen, ready for another heist. */
export function backToHowTo(game) {
  game.screen = SCREEN_HOWTO;
  game.message = '';
  if (game.onChange) game.onChange();
}

/** Accuracy across every vowel the player placed this round. */
export function accuracy(game) {
  if (game.placements === 0) return 100;
  return Math.round(((game.placements - game.wrongPlacements) / game.placements) * 100);
}
