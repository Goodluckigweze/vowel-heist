// The word bank for The Vowel Thief: every word the thief can steal from.
// Each entry is an everyday word a player can solve from its consonant skeleton
// plus its clue. Words are 5 to 9 letters long; the round picks six and plays
// them shortest first, so the heist ramps up.
//
// The clues are riddles, not definitions: each one is wordplay or a sideways
// look at the word, solvable with the skeleton and the ransom note beside it,
// never a straight description that hands the word over.
//
// THE PLANT IS THE BAIT. Every word carries its own designated plant vowel,
// and every word has a RIVAL: a real English word that fits the same
// skeleton and looks possible because the plant is in the tray — but the
// ransom note's vowel multiset rules the rival out and confirms the true
// word. The note is the tiebreaker, not a decoration:
//   - TIER 1: the rival needs the plant vowel TWICE, and the note holds it
//     once (BALLOON / BILLION: the note's A,O,O + plant I cannot spell
//     B-I-L-L-I-O-N, which needs two I's). Only careful counting kills it.
//   - TIER 2: the rival uses the plant once and needs a true vowel twice,
//     which the note holds once (ANIMAL / ENAMEL with plant E: ENAMEL needs
//     two E's, the note holds one). Counting kills it too.
//   - TIER 3p: the rival uses the plant once and needs a vowel the note does
//     not hold at all (GUITAR was cut for failing even this; MAINTAIN /
//     MOUNTAIN with plant O: the note has no U). The plant is still what
//     puts the rival in play — without it, the rival is never considered.
// A word with no such rival is not in this bank: the audit behind it checked
// every skeleton against a 370,000-word list and a 20,000-word common list,
// and swapped in words that have one. The rival is named in a comment on
// each entry so the audit can be re-checked word by word. Verified mix of
// the 60 words: 41 Tier 1, 7 Tier 2, 12 Tier 3p — every word's rival was
// re-checked mechanically (same skeleton, plant in the rival, note cannot
// spell the rival) by word-game-dev/verify-bank.mjs.

export const WORDS = [
  { word: 'BREAD', category: 'FOOD', clue: 'What toast was before it got hot', plant: 'O' }, // rival BROOD (T1: needs O twice, note holds one)
  { word: 'BEAST', category: 'ANIMAL', clue: "Beauty's plus-one at the ball", plant: 'O' }, // rival BOOST (T1: needs O twice, note holds one)
  { word: 'BLEED', category: 'BODY', clue: "The paper cut's red reply", plant: 'O' }, // rival BLOOD (T1: needs O twice, note holds one)
  { word: 'BREAK', category: 'ACTION', clue: 'A coffee pause — or what a wave does on the shore', plant: 'O' }, // rival BROOK (T1: needs O twice, note holds one)
  { word: 'CHAIR', category: 'HOME', clue: 'It has four legs and never walks', plant: 'E' }, // rival CHEER (T1: needs E twice, note holds one)
  { word: 'DINER', category: 'FOOD', clue: 'Chrome counters, bottomless coffee, pie on the menu', plant: 'O' }, // rival DONOR (T1: needs O twice, note holds one)
  { word: 'FAVOR', category: 'ACTION', clue: 'A kindness you ask for — never one you buy', plant: 'E' }, // rival FEVER (T1: needs E twice, note holds one)
  { word: 'FLAIR', category: 'STYLE', clue: 'Pizazz with a French passport', plant: 'O' }, // rival FLOOR (T1: needs O twice, note holds one)
  { word: 'FLOAT', category: 'NATURE', clue: 'What a cork does — and a parade shows off', plant: 'E' }, // rival FLEET (T1: needs E twice, note holds one)
  { word: 'FLUID', category: 'SCIENCE', clue: 'It takes the shape of whatever holds it', plant: 'O' }, // rival FLOOD (T1: needs O twice, note holds one)
  { word: 'GRAIN', category: 'FOOD', clue: 'What a mill grinds — and a photo has, up close', plant: 'E' }, // rival GREEN (T1: needs E twice, note holds one)
  { word: 'LEASE', category: 'HOME', clue: "A landlord's promise, signed and dated", plant: 'O' }, // rival LOOSE (T1: needs O twice, note holds one)
  { word: 'METER', category: 'MEASURE', clue: 'What a poet counts — and a taxi runs', plant: 'O' }, // rival MOTOR (T1: needs O twice, note holds one)
  { word: 'NOVEL', category: 'BOOK', clue: 'A long story — or a brand-new idea', plant: 'A' }, // rival NAVAL (T1: needs A twice, note holds one)
  { word: 'RIDER', category: 'TRAVEL', clue: 'A passenger who never takes the wheel', plant: 'A' }, // rival RADAR (T1: needs A twice, note holds one)
  { word: 'SHEET', category: 'HOME', clue: 'What a ghost wears to the party', plant: 'O' }, // rival SHOOT (T1: needs O twice, note holds one)
  { word: 'SOLID', category: 'SCIENCE', clue: "Ice, before it melts — and a citizen's character", plant: 'A' }, // rival SALAD (T1: needs A twice, note holds one)
  { word: 'STAIR', category: 'HOME', clue: 'One step up — and then another, and another', plant: 'E' }, // rival STEER (T1: needs E twice, note holds one)
  { word: 'STEAL', category: 'CRIME', clue: "The thief's day job: take without asking", plant: 'O' }, // rival STOOL (T1: needs O twice, note holds one)
  { word: 'TOOTH', category: 'BODY', clue: 'It bites the apple and fears the dentist', plant: 'E' }, // rival TEETH (T1: needs E twice, note holds one)
  { word: 'FRAUD', category: 'CRIME', clue: 'A con in a suit, selling smoke and mirrors', plant: 'E' }, // rival FREED (T1: needs E twice, note holds one)
  { word: 'ANIMAL', category: 'ANIMAL', clue: 'It moves on its own — never a plant, never a stone', plant: 'E' }, // rival ENAMEL (T1: needs E twice, note holds one)
  { word: 'AUTHOR', category: 'BOOK', clue: 'The one the book blames for the ending', plant: 'E' }, // rival EITHER (T1: needs E twice, note holds one)
  { word: 'CHEESE', category: 'FOOD', clue: 'Milk, all grown up and a little smelly', plant: 'O' }, // rival CHOOSE (T1: needs O twice, note holds one)
  { word: 'CONTRA', category: 'GAME', clue: 'The other side of pro, in any debate', plant: 'E' }, // rival CENTRE (T1: needs E twice, note holds one)
  { word: 'DEEMED', category: 'ACTION', clue: 'Judged to be so, by one who decides', plant: 'O' }, // rival DOOMED (T1: needs O twice, note holds one)
  { word: 'POTATO', category: 'FOOD', clue: "A couch's favourite vegetable — it never leaves the sofa", plant: 'E' }, // rival PETITE (T1: needs E twice, note holds one)
  { word: 'PETITE', category: 'STYLE', clue: 'Small, but in French', plant: 'O' }, // rival POTATO (T1: needs O twice, note holds one)
  { word: 'POLICE', category: 'CITY', clue: 'The ones you call when the night goes wrong', plant: 'A' }, // rival PALACE (T1: needs A twice, note holds one)
  { word: 'STRAIT', category: 'SEA', clue: 'A narrow sea-road between two lands', plant: 'E' }, // rival STREET (T1: needs E twice, note holds one)
  { word: 'SONATA', category: 'MUSIC', clue: "A piano's long story, told in three movements", plant: 'E' }, // rival SENATE (T1: needs E twice, note holds one)
  { word: 'HOODED', category: 'STYLE', clue: 'A falcon wears one; so does a teenager', plant: 'A' }, // rival HEADED (T2: uses plant A once, needs E twice, note holds one)
  { word: 'LEGION', category: 'HISTORY', clue: 'An army of many, marching as one', plant: 'A' }, // rival LAGOON (T2: uses plant A once, needs O twice, note holds one)
  { word: 'RELOAD', category: 'ACTION', clue: 'Fresh bullets, same gun', plant: 'I' }, // rival RELIED (T2: uses plant I once, needs E twice, note holds one)
  { word: 'SUITED', category: 'STYLE', clue: 'Dressed for the boardroom — or the cards', plant: 'A' }, // rival SEATED (T2: uses plant A once, needs E twice, note holds one)
  { word: 'BALLOT', category: 'VOTE', clue: "A voter's say, folded and dropped in a box", plant: 'U' }, // rival BULLET (T3p: uses plant U, needs E, note holds none)
  { word: 'EATING', category: 'FOOD', clue: "The fork's full-time job", plant: 'O' }, // rival OUTING (T3p: uses plant O, needs U, note holds none)
  { word: 'PASTEL', category: 'ART', clue: 'A chalk that whispers instead of shouting', plant: 'I' }, // rival PISTOL (T3p: uses plant I, needs O, note holds none)
  { word: 'PISTOL', category: 'WEAPON', clue: "A duellist's small argument, at ten paces", plant: 'A' }, // rival PASTEL (T3p: uses plant A, needs E, note holds none)
  { word: 'PALACE', category: 'BUILDING', clue: 'Where the king sleeps and the court bows', plant: 'O' }, // rival POLICE (T3p: uses plant O, needs I, note holds none)
  { word: 'ENAMEL', category: 'BODY', clue: "A tooth's hard white coat", plant: 'I' }, // rival ANIMAL (T2: uses plant I once, needs A twice, note holds one)
  { word: 'BALLOON', category: 'PARTY', clue: 'The only guest that leaves through the ceiling', plant: 'I' }, // rival BILLION (T1: needs I twice, note holds one)
  { word: 'CEILING', category: 'HOME', clue: "The room's own sky — look up, it's always there", plant: 'O' }, // rival COOLING (T1: needs O twice, note holds one)
  { word: 'CENTRAL', category: 'PLACE', clue: 'The middle of town, and the middle of the map', plant: 'O' }, // rival CONTROL (T1: needs O three times, note holds one)
  { word: 'CERTAIN', category: 'MIND', clue: 'Beyond doubt — not even a little', plant: 'O' }, // rival CARTOON (T1: needs O twice, note holds one)
  { word: 'CURTAIN', category: 'HOME', clue: "The window's dress, drawn at dusk", plant: 'O' }, // rival CARTOON (T1: needs O twice, note holds one)
  { word: 'FAILING', category: 'SCHOOL', clue: 'A grade nobody frames', plant: 'E' }, // rival FEELING (T1: needs E twice, note holds one)
  { word: 'NEEDLES', category: 'CRAFT', clue: 'What a haystack hides — sharp, thin, and hard to find', plant: 'O' }, // rival NOODLES (T1: needs O twice, note holds one)
  { word: 'LATTICE', category: 'GARDEN', clue: 'A garden fence full of holes, on purpose', plant: 'U' }, // rival LETTUCE (T2: uses plant U once, needs E twice, note holds one)
  { word: 'CARTOON', category: 'SHOW', clue: 'Drawn to make you laugh — and it moves', plant: 'I' }, // rival CURTAIN (T3p: uses plant I, needs U, note holds none)
  { word: 'PRETEEN', category: 'AGE', clue: 'Too old for toys, too young for teens', plant: 'O' }, // rival PROTEIN (T3p: uses plant O, needs I, note holds none)
  { word: 'PREDICT', category: 'MIND', clue: "Tomorrow's weather, said today", plant: 'O' }, // rival PRODUCT (T3p: uses plant O, needs U, note holds none)
  { word: 'DELETED', category: 'TECH', clue: 'Erased — sent to the bin with no goodbye', plant: 'I' }, // rival DILUTED (T3p: uses plant I, needs U, note holds none)
  { word: 'METERING', category: 'TECH', clue: 'Counting the flow, one unit at a time', plant: 'O' }, // rival MOTORING (T1: needs O twice, note holds one)
  { word: 'MOTORING', category: 'TRAVEL', clue: 'Driving along, in the old-fashioned word for it', plant: 'E' }, // rival METERING (T1: needs E twice, note holds one)
  { word: 'MAINTAIN', category: 'ACTION', clue: 'Keep it going — a garden, a car, a promise', plant: 'O' }, // rival MOUNTAIN (T3p: uses plant O, needs U, note holds none)
  { word: 'TEACHING', category: 'SCHOOL', clue: "A lesson's day job", plant: 'O' }, // rival TOUCHING (T3p: uses plant O, needs U, note holds none)
  { word: 'OBSOLETE', category: 'TECH', clue: "Out of date and out of use — the floppy disk's fate", plant: 'A' }, // rival ABSOLUTE (T3p: uses plant A, needs U, note holds none)
  { word: 'PERIMETER', category: 'MATH', clue: "A field's fence, measured all the way around", plant: 'A' }, // rival PARAMETER (T1: needs A twice, note holds one)
  { word: 'PARAMETER', category: 'MATH', clue: 'A boundary you set before the measuring starts', plant: 'I' }, // rival PERIMETER (T2: uses plant I once, needs E three times, note holds two)
];

export const VOWELS = ['A', 'E', 'I', 'O', 'U'];

/** True when the letter is one of the five the thief steals. */
export function isVowel(letter) {
  return VOWELS.includes(letter);
}

/**
 * Split a word into its skeleton: every consonant stays on show, every vowel
 * becomes a blank slot to fill. Also returns the stolen vowels, the ransom
 * note the thief leaves behind, in the order they appear in the word.
 */
export function stealVowels(word) {
  const slots = [];
  const stolen = [];
  for (const letter of word) {
    if (isVowel(letter)) {
      slots.push({ given: null, placed: null, locked: false, wrong: false });
      stolen.push(letter);
    } else {
      slots.push({ given: letter, placed: null, locked: false, wrong: false });
    }
  }
  return { slots, stolen };
}

/**
 * Pick `count` words for a round: no repeats, shortest first so the heist
 * ramps up. The shuffle is seeded, so the same seed always deals the same hand.
 */
export function pickRoundWords(rng, count) {
  const pool = [...WORDS];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count).sort((a, b) => a.word.length - b.word.length);
}
