// The word bank for The Vowel Thief: every word the thief can steal from.
// Each entry is an everyday word a player can solve from its consonant skeleton
// plus its clue. Words are 5 to 9 letters long; the round picks six and plays
// them shortest first, so the heist ramps up.
//
// The clues are riddles, not definitions — and, since the RIVAL-3
// hardening, PAIR-AMBIGUOUS riddles: every clue fits BOTH the word and its
// rival, so the clue plus the skeleton narrow the answer to a pair and only
// the ransom note's vowel counts break the tie. A clue that points at one
// word only is a defect, not a hint.
//
// CLAUSE ORDER (RIVAL-4 fix): the two halves of a clue are NOT ordered
// true-first. The rival's sense leads on odd-indexed entries (1st, 3rd,
// 5th, ... in this array) and the true word's sense leads on even-indexed
// entries — exactly 30 clues lead with the rival and 30 with the true
// word — so a player who reads only the first clause faces the ambiguity
// either way. The order is fixed by position in this array, never shuffled
// per run; swapping the halves changes no wording, only which sense leads.
// (BLEED, 3rd, already led with the rival's sense — "Red" is BLOOD —
// so it needed no swap; every other odd-indexed clue was reordered.)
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
  { word: 'BREAD', category: 'FOOD', clue: 'A hen keeps warm under her wing — or what a baker kneads', plant: 'O' }, // rival BROOD (T1: needs O twice, note holds one)
  { word: 'BEAST', category: 'ANIMAL', clue: "A wild thing — or a lift when you're running low", plant: 'O' }, // rival BOOST (T1: needs O twice, note holds one)
  { word: 'BLEED', category: 'BODY', clue: 'Red — and what a cut does with it', plant: 'O' }, // rival BLOOD (T1: needs O twice, note holds one)
  { word: 'BREAK', category: 'ACTION', clue: 'A coffee pause — or a stream in the woods', plant: 'O' }, // rival BROOK (T1: needs O twice, note holds one)
  { word: 'CHAIR', category: 'HOME', clue: 'What the crowd shouts at the game — or it has four legs and never walks', plant: 'E' }, // rival CHEER (T1: needs E twice, note holds one)
  { word: 'DINER', category: 'FOOD', clue: 'One who sits down to a meal — or gives something away', plant: 'O' }, // rival DONOR (T1: needs O twice, note holds one)
  { word: 'FAVOR', category: 'ACTION', clue: 'The heat that keeps you in bed — or a kindness you ask for — never one you buy', plant: 'E' }, // rival FEVER (T1: needs E twice, note holds one)
  { word: 'FLAIR', category: 'STYLE', clue: 'Pizazz with a French passport — or the ground beneath your feet', plant: 'O' }, // rival FLOOR (T1: needs O twice, note holds one)
  { word: 'FLOAT', category: 'NATURE', clue: 'A whole navy of ships — or what a cork does on water', plant: 'E' }, // rival FLEET (T1: needs E twice, note holds one)
  { word: 'FLUID', category: 'SCIENCE', clue: 'What fills a glass — or what fills a street after the rain', plant: 'O' }, // rival FLOOD (T1: needs O twice, note holds one)
  { word: 'GRAIN', category: 'FOOD', clue: 'The colour of a field before harvest — or what a mill grinds', plant: 'E' }, // rival GREEN (T1: needs E twice, note holds one)
  { word: 'LEASE', category: 'HOME', clue: "A landlord's promise, signed and dated — or a knot that won't hold", plant: 'O' }, // rival LOOSE (T1: needs O twice, note holds one)
  { word: 'METER', category: 'MEASURE', clue: 'What drives the car — or what a poet counts — and a taxi runs', plant: 'O' }, // rival MOTOR (T1: needs O twice, note holds one)
  { word: 'NOVEL', category: 'BOOK', clue: "A long story — or a fleet's own adjective", plant: 'A' }, // rival NAVAL (T1: needs A twice, note holds one)
  { word: 'RIDER', category: 'TRAVEL', clue: 'The screen that watches the skies — or a passenger who never takes the wheel', plant: 'A' }, // rival RADAR (T1: needs A twice, note holds one)
  { word: 'SHEET', category: 'HOME', clue: 'What a ghost wears to the party — or what a plant does in spring', plant: 'O' }, // rival SHOOT (T1: needs O twice, note holds one)
  { word: 'SOLID', category: 'SCIENCE', clue: "What's tossed in a bowl — or ice, before it melts", plant: 'A' }, // rival SALAD (T1: needs A twice, note holds one)
  { word: 'STAIR', category: 'HOME', clue: 'One step up — and then another, and another — or what a driver does with the wheel', plant: 'E' }, // rival STEER (T1: needs E twice, note holds one)
  { word: 'STEAL', category: 'CRIME', clue: "The seat with no back — or the thief's day job: take without asking", plant: 'O' }, // rival STOOL (T1: needs O twice, note holds one)
  { word: 'TOOTH', category: 'BODY', clue: 'It bites the apple — a single one, or the whole set', plant: 'E' }, // rival TEETH (T1: needs E twice, note holds one)
  { word: 'FRAUD', category: 'CRIME', clue: 'What the jailer does with the key — or a con in a suit, selling smoke and mirrors', plant: 'E' }, // rival FREED (T1: needs E twice, note holds one)
  { word: 'ANIMAL', category: 'ANIMAL', clue: 'It moves on its own — never a plant, never a stone — or the hard white coat on a tooth', plant: 'E' }, // rival ENAMEL (T1: needs E twice, note holds one)
  { word: 'AUTHOR', category: 'BOOK', clue: 'One of two, take your pick — or the one the book blames for the ending', plant: 'E' }, // rival EITHER (T1: needs E twice, note holds one)
  { word: 'CHEESE', category: 'FOOD', clue: 'Milk, all grown up and a little smelly — or what you do at a menu', plant: 'O' }, // rival CHOOSE (T1: needs O twice, note holds one)
  { word: 'CONTRA', category: 'GAME', clue: 'The middle of town — or the other side of pro, in any debate', plant: 'E' }, // rival CENTRE (T1: needs E twice, note holds one)
  { word: 'DEEMED', category: 'ACTION', clue: 'Judged to be so, by one who decides — or fated to fail', plant: 'O' }, // rival DOOMED (T1: needs O twice, note holds one)
  { word: 'POTATO', category: 'FOOD', clue: "Small, but in French — or a couch's favourite vegetable — it never leaves the sofa", plant: 'E' }, // rival PETITE (T1: needs E twice, note holds one)
  { word: 'PETITE', category: 'STYLE', clue: "Small, but in French — or a couch's favourite vegetable", plant: 'O' }, // rival POTATO (T1: needs O twice, note holds one)
  { word: 'POLICE', category: 'CITY', clue: 'Where the king sleeps and the court bows — or the ones you call when the night goes wrong', plant: 'A' }, // rival PALACE (T1: needs A twice, note holds one)
  { word: 'STRAIT', category: 'SEA', clue: 'A narrow road between two lands — or between two rows of houses', plant: 'E' }, // rival STREET (T1: needs E twice, note holds one)
  { word: 'SONATA', category: 'MUSIC', clue: "The chamber where laws are made — or a piano's long story, told in three movements", plant: 'E' }, // rival SENATE (T1: needs E twice, note holds one)
  { word: 'HOODED', category: 'STYLE', clue: 'A falcon wears one; so does a teenager — or going somewhere, northward say', plant: 'A' }, // rival HEADED (T2: uses plant A once, needs E twice, note holds one)
  { word: 'LEGION', category: 'HISTORY', clue: 'A shallow pool by the sea — or an army of many, marching as one', plant: 'A' }, // rival LAGOON (T2: uses plant A once, needs O twice, note holds one)
  { word: 'RELOAD', category: 'ACTION', clue: 'Fresh bullets, same gun — or what you did on a friend in need', plant: 'I' }, // rival RELIED (T2: uses plant I once, needs E twice, note holds one)
  { word: 'SUITED', category: 'STYLE', clue: 'Settled into a chair — or dressed for the boardroom', plant: 'A' }, // rival SEATED (T2: uses plant A once, needs E twice, note holds one)
  { word: 'BALLOT', category: 'VOTE', clue: "A voter's say, folded and dropped in a box — or what a gun says, fast", plant: 'U' }, // rival BULLET (T3p: uses plant U, needs E, note holds none)
  { word: 'EATING', category: 'FOOD', clue: "A day trip out of the house — or the fork's full-time job", plant: 'O' }, // rival OUTING (T3p: uses plant O, needs U, note holds none)
  { word: 'PASTEL', category: 'ART', clue: "A chalk that whispers instead of shouting — or a duellist's small argument, at ten paces", plant: 'I' }, // rival PISTOL (T3p: uses plant I, needs O, note holds none)
  { word: 'PISTOL', category: 'WEAPON', clue: "A chalk that whispers instead of shouting — or a duellist's small argument, at ten paces", plant: 'A' }, // rival PASTEL (T3p: uses plant A, needs E, note holds none)
  { word: 'PALACE', category: 'BUILDING', clue: 'Where the king sleeps and the court bows — or the ones you call when the night goes wrong', plant: 'O' }, // rival POLICE (T3p: uses plant O, needs I, note holds none)
  { word: 'ENAMEL', category: 'BODY', clue: "Something that moves on its own — never a plant, never a stone — or a tooth's hard white coat", plant: 'I' }, // rival ANIMAL (T2: uses plant I once, needs A twice, note holds one)
  { word: 'BALLOON', category: 'PARTY', clue: 'The only guest that leaves through the ceiling — or a thousand million of something', plant: 'I' }, // rival BILLION (T1: needs I twice, note holds one)
  { word: 'CEILING', category: 'HOME', clue: "What the air-con does on a hot day — or the room's own sky — look up, it's always there", plant: 'O' }, // rival COOLING (T1: needs O twice, note holds one)
  { word: 'CENTRAL', category: 'PLACE', clue: 'The middle of town, and the middle of the map — or the hand on the wheel', plant: 'O' }, // rival CONTROL (T1: needs O three times, note holds one)
  { word: 'CERTAIN', category: 'MIND', clue: 'Drawn to make you laugh — or beyond doubt — not even a little', plant: 'O' }, // rival CARTOON (T1: needs O twice, note holds one)
  { word: 'CURTAIN', category: 'HOME', clue: "The window's dress, drawn at dusk — or drawn to make you laugh — and it moves", plant: 'O' }, // rival CARTOON (T1: needs O twice, note holds one)
  { word: 'FAILING', category: 'SCHOOL', clue: 'What your gut tells you — or a grade nobody frames', plant: 'E' }, // rival FEELING (T1: needs E twice, note holds one)
  { word: 'NEEDLES', category: 'CRAFT', clue: 'What a haystack hides — sharp, thin, and hard to find — or what a bowl of soup hides, slurpy', plant: 'O' }, // rival NOODLES (T1: needs O twice, note holds one)
  { word: 'LATTICE', category: 'GARDEN', clue: 'The green in your sandwich — or a garden fence full of holes, on purpose', plant: 'U' }, // rival LETTUCE (T2: uses plant U once, needs E twice, note holds one)
  { word: 'CARTOON', category: 'SHOW', clue: "Drawn to make you laugh — and it moves — or the window's dress, drawn at dusk", plant: 'I' }, // rival CURTAIN (T3p: uses plant I, needs U, note holds none)
  { word: 'PRETEEN', category: 'AGE', clue: 'What your muscles are made of — or too old for toys, too young for teens', plant: 'O' }, // rival PROTEIN (T3p: uses plant O, needs I, note holds none)
  { word: 'PREDICT', category: 'MIND', clue: "Tomorrow's weather, said today — or what's on the shelf for sale", plant: 'O' }, // rival PRODUCT (T3p: uses plant O, needs U, note holds none)
  { word: 'DELETED', category: 'TECH', clue: "Watered down till it's weak — or erased — sent to the bin with no goodbye", plant: 'I' }, // rival DILUTED (T3p: uses plant I, needs U, note holds none)
  { word: 'METERING', category: 'TECH', clue: 'Counting the flow, one unit at a time — or driving along, in the old-fashioned word for it', plant: 'O' }, // rival MOTORING (T1: needs O twice, note holds one)
  { word: 'MOTORING', category: 'TRAVEL', clue: 'Counting the flow, one unit at a time — or driving along, in the old-fashioned word for it', plant: 'E' }, // rival METERING (T1: needs E twice, note holds one)
  { word: 'MAINTAIN', category: 'ACTION', clue: 'Keep it going — a garden, a car, a promise — or a peak that keeps going up', plant: 'O' }, // rival MOUNTAIN (T3p: uses plant O, needs U, note holds none)
  { word: 'TEACHING', category: 'SCHOOL', clue: "A hand on a shoulder — or a lesson's day job", plant: 'O' }, // rival TOUCHING (T3p: uses plant O, needs U, note holds none)
  { word: 'OBSOLETE', category: 'TECH', clue: "Out of date and out of use — the floppy disk's fate — or total, complete, no exceptions", plant: 'A' }, // rival ABSOLUTE (T3p: uses plant A, needs U, note holds none)
  { word: 'PERIMETER', category: 'MATH', clue: "A boundary you set before the measuring starts — or a field's fence, measured all the way around", plant: 'A' }, // rival PARAMETER (T1: needs A twice, note holds one)
  { word: 'PARAMETER', category: 'MATH', clue: "A boundary you set before the measuring starts — or a field's fence, measured all the way around", plant: 'I' }, // rival PERIMETER (T2: uses plant I once, needs E three times, note holds two)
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
