// The word bank for The Vowel Thief: every word the thief can steal from.
// Each entry is an everyday word a player can solve from its consonant skeleton
// plus its clue. Words are 5 to 9 letters long; the round picks six and plays
// them shortest first, so the heist ramps up. The bank holds 199 words:
// with six drawn per round, the first repeat arrives far later than on the
// original 60-word bank, and the career in state.js (best score, best
// streak, thief ranks) gives repeat play a record to beat.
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
// entries — 100 clues lead with the rival and 99 with the true word —
// so a player who reads only the first clause faces the ambiguity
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
// the 199 words: 91 Tier 1, 16 Tier 2, 92 Tier 3p — every word's rival was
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
  { word: 'BEATS', category: 'MUSIC', clue: 'What you pull on before the mud — or what a heart does, and a drummer keeps', plant: 'O' }, // rival BOOTS (T1: needs O twice, note holds one)
  { word: 'BLOOD', category: 'BODY', clue: 'The red river in your veins — or what an open cut lets out', plant: 'E' }, // rival BLEED (T1: needs E twice, note holds one)
  { word: 'BROAD', category: 'SIZE', clue: 'What a farmer raises in the field — or wide, in every direction', plant: 'E' }, // rival BREED (T1: needs E twice, note holds one)
  { word: 'CHOIR', category: 'MUSIC', clue: 'Robes, risers and four-part harmony — or what the crowd does when their team scores', plant: 'E' }, // rival CHEER (T1: needs E twice, note holds one)
  { word: 'FAILS', category: 'ACTION', clue: 'What your fingers do on Braille — or when the plan falls apart', plant: 'E' }, // rival FEELS (T1: needs E twice, note holds one)
  { word: 'FEEDS', category: 'FOOD', clue: 'What a mother does at midnight — or what a menu lists', plant: 'O' }, // rival FOODS (T1: needs O twice, note holds one)
  { word: 'FEELS', category: 'BODY', clue: 'The ones a prankster makes of us all — or how velvet seems to the touch', plant: 'O' }, // rival FOOLS (T1: needs O twice, note holds one)
  { word: 'FOODS', category: 'FOOD', clue: 'What a menu lists — or what a mother does at midnight', plant: 'E' }, // rival FEEDS (T1: needs E twice, note holds one)
  { word: 'FOOLS', category: 'PEOPLE', clue: 'How velvet seems to the touch — or the ones a prankster makes of us all', plant: 'E' }, // rival FEELS (T1: needs E twice, note holds one)
  { word: 'FUELS', category: 'TRAVEL', clue: 'What a tank drinks on a long road — or the jokers April makes of us all', plant: 'O' }, // rival FOOLS (T1: needs O twice, note holds one)
  { word: 'HEADS', category: 'BODY', clue: 'What a car wears over its engine — or what a coin toss can land on', plant: 'O' }, // rival HOODS (T1: needs O twice, note holds one)
  { word: 'LEAKS', category: 'HOME', clue: 'What a dripping tap does all night — or what a crowd does at a crash', plant: 'O' }, // rival LOOKS (T1: needs O twice, note holds one)
  { word: 'MATTE', category: 'STYLE', clue: 'Words a school lives by — or a finish with no shine at all', plant: 'O' }, // rival MOTTO (T1: needs O twice, note holds one)
  { word: 'MODEM', category: 'TECH', clue: 'The box that brings the internet home — or how you address the lady of the house', plant: 'A' }, // rival MADAM (T1: needs A twice, note holds one)
  { word: 'MOTOR', category: 'TRAVEL', clue: 'What the parking man reads — or the hum under the bonnet', plant: 'E' }, // rival METER (T1: needs E twice, note holds one)
  { word: 'PAIRS', category: 'GAME', clue: 'Two of a kind, together — or the ones who watch you work', plant: 'E' }, // rival PEERS (T1: needs E twice, note holds one)
  { word: 'PRIME', category: 'LIFE', clue: 'A sale with a deadline — or the best years of your life', plant: 'O' }, // rival PROMO (T1: needs O twice, note holds one)
  { word: 'RAILS', category: 'TRAVEL', clue: 'What the train rides on — or what a fisherman winds in', plant: 'E' }, // rival REELS (T1: needs E twice, note holds one)
  { word: 'SHOOT', category: 'ACTION', clue: 'What you pull over the mattress — or what a camera does', plant: 'E' }, // rival SHEET (T1: needs E twice, note holds one)
  { word: 'SHOUT', category: 'ACTION', clue: 'What the crowd does at the goal — or the linen on the bed', plant: 'E' }, // rival SHEET (T1: needs E twice, note holds one)
  { word: 'STEEL', category: 'SCIENCE', clue: 'What a barfly sits on — or the metal in a bridge', plant: 'O' }, // rival STOOL (T1: needs O twice, note holds one)
  { word: 'STOOL', category: 'HOME', clue: 'What a barfly sits on — or the metal in a bridge', plant: 'E' }, // rival STEEL (T1: needs E twice, note holds one)
  { word: 'TAILS', category: 'ANIMAL', clue: 'What a workbench holds — or what wags behind a dog', plant: 'O' }, // rival TOOLS (T1: needs O twice, note holds one)
  { word: 'TEENS', category: 'AGE', clue: 'Thirteen to nineteen, all attitude — or the cartoons on Saturday morning', plant: 'O' }, // rival TOONS (T1: needs O twice, note holds one)
  { word: 'TEETH', category: 'BODY', clue: 'It bites the apple — a single one — or the whole set, top and bottom', plant: 'O' }, // rival TOOTH (T1: needs O twice, note holds one)
  { word: 'TOONS', category: 'SHOW', clue: 'The cartoons on Saturday morning — or thirteen to nineteen, all attitude', plant: 'E' }, // rival TEENS (T1: needs E twice, note holds one)
  { word: 'WEEDS', category: 'GARDEN', clue: 'Where the trees stand thick — or what a gardener pulls', plant: 'O' }, // rival WOODS (T1: needs O twice, note holds one)
  { word: 'WOODS', category: 'NATURE', clue: 'Where the trees stand thick — or what a gardener pulls', plant: 'E' }, // rival WEEDS (T1: needs E twice, note holds one)
  { word: 'BOOST', category: 'ACTION', clue: 'A wild thing, loose in the woods — or a lift when you are running low', plant: 'A' }, // rival BEAST (T3p: uses plant A, needs E, note holds none)
  { word: 'BOOTS', category: 'STYLE', clue: 'What you pull on before the mud — or what grows in red rows in the garden', plant: 'E' }, // rival BEETS (T1: needs E twice, note holds one)
  { word: 'BREED', category: 'ANIMAL', clue: 'A family of chicks under one hen — or what a farmer raises in the field', plant: 'O' }, // rival BROOD (T1: needs O twice, note holds one)
  { word: 'BROOD', category: 'ANIMAL', clue: 'A family of chicks under one hen — or what a farmer raises in the field', plant: 'E' }, // rival BREED (T1: needs E twice, note holds one)
  { word: 'BROOK', category: 'NATURE', clue: 'A coffee pause, taken slow — or a stream in the woods', plant: 'A' }, // rival BREAK (T3p: uses plant A, needs E, note holds none)
  { word: 'CHEER', category: 'SPORT', clue: 'What the crowd shouts when their team scores — or it has four legs and never walks', plant: 'A' }, // rival CHAIR (T3p: uses plant A, needs I, note holds none)
  { word: 'DONOR', category: 'PEOPLE', clue: 'One who sits down to a meal, hungry — or gives something away, and asks nothing back', plant: 'E' }, // rival DINER (T3p: uses plant E, needs I, note holds none)
  { word: 'EATER', category: 'FOOD', clue: 'One who clears the plate — or the space beyond the walls', plant: 'O' }, // rival OUTER (T3p: uses plant O, needs U, note holds none)
  { word: 'EIGHT', category: 'MATH', clue: 'What you should have done — or one more than seven', plant: 'O' }, // rival OUGHT (T3p: uses plant O, needs U, note holds none)
  { word: 'FACES', category: 'PEOPLE', clue: 'What a crowd turns toward the stage — or the point a camera finds', plant: 'O' }, // rival FOCUS (T3p: uses plant O, needs U, note holds none)
  { word: 'FEVER', category: 'BODY', clue: 'A kindness you ask for — or the heat that keeps you in bed', plant: 'A' }, // rival FAVOR (T3p: uses plant A, needs O, note holds none)
  { word: 'FLEET', category: 'SEA', clue: 'A whole navy of ships, sailing as one — or what a cork does on water', plant: 'A' }, // rival FLOAT (T3p: uses plant A, needs O, note holds none)
  { word: 'FLOOD', category: 'NATURE', clue: 'What fills a glass to the brim — or what fills a street after the rain', plant: 'I' }, // rival FLUID (T3p: uses plant I, needs U, note holds none)
  { word: 'FLOOR', category: 'HOME', clue: 'The ground beneath your feet — or pizazz with a French passport', plant: 'A' }, // rival FLAIR (T3p: uses plant A, needs I, note holds none)
  { word: 'FLOUR', category: 'FOOD', clue: 'Pizazz with a French passport — or what a baker sifts', plant: 'A' }, // rival FLAIR (T3p: uses plant A, needs I, note holds none)
  { word: 'FOCUS', category: 'MIND', clue: 'The point a camera finds — or what a crowd turns toward the stage', plant: 'A' }, // rival FACES (T3p: uses plant A, needs E, note holds none)
  { word: 'FREED', category: 'ACTION', clue: 'A con in a suit, selling smoke and mirrors — or what the jailer does with the key', plant: 'A' }, // rival FRAUD (T3p: uses plant A, needs U, note holds none)
  { word: 'FRIED', category: 'FOOD', clue: 'Crisp in the pan, golden at the edges — or a con in a suit, selling smoke and mirrors', plant: 'A' }, // rival FRAUD (T3p: uses plant A, needs U, note holds none)
  { word: 'GREEN', category: 'NATURE', clue: 'What a mill grinds — or the colour of a field before harvest', plant: 'A' }, // rival GRAIN (T3p: uses plant A, needs I, note holds none)
  { word: 'HEARS', category: 'BODY', clue: 'What ears do at a whisper — or what a clock keeps', plant: 'O' }, // rival HOURS (T3p: uses plant O, needs U, note holds none)
  { word: 'HOURS', category: 'TIME', clue: 'What ears do at a whisper — or what a clock keeps', plant: 'A' }, // rival HEARS (T3p: uses plant A, needs E, note holds none)
  { word: 'ITEMS', category: 'SHOP', clue: 'Things on a list, counted one by one — or the tiny bits everything is made of', plant: 'A' }, // rival ATOMS (T3p: uses plant A, needs O, note holds none)
  { word: 'JEANS', category: 'STYLE', clue: 'What two boards do with glue — or the blue legs everyone owns', plant: 'I' }, // rival JOINS (T3p: uses plant I, needs O, note holds none)
  { word: 'JOINS', category: 'ACTION', clue: 'What two boards do with glue — or the blue legs everyone owns', plant: 'A' }, // rival JEANS (T3p: uses plant A, needs E, note holds none)
  { word: 'LIENS', category: 'MONEY', clue: 'What a bank hands out, to be paid back — or the claims that stick to a house', plant: 'A' }, // rival LOANS (T3p: uses plant A, needs O, note holds none)
  { word: 'LOANS', category: 'MONEY', clue: 'What a bank hands out, to be paid back — or the claims that stick to a house', plant: 'E' }, // rival LIENS (T3p: uses plant E, needs I, note holds none)
  { word: 'LINER', category: 'TRAVEL', clue: 'Of the moon, and its pale light — or a ship that crosses oceans', plant: 'A' }, // rival LUNAR (T3p: uses plant A, needs U, note holds none)
  { word: 'LUNAR', category: 'NATURE', clue: 'Of the moon, and its pale light — or a ship that crosses oceans', plant: 'E' }, // rival LINER (T3p: uses plant E, needs I, note holds none)
  { word: 'MADAM', category: 'PEOPLE', clue: 'The box that brings the internet home — or how you address the lady of the house', plant: 'E' }, // rival MODEM (T3p: uses plant E, needs O, note holds none)
  { word: 'MANOR', category: 'HOME', clue: 'A grand old house with grounds — or one who digs for coal', plant: 'E' }, // rival MINER (T3p: uses plant E, needs I, note holds none)
  { word: 'MINER', category: 'PEOPLE', clue: 'A grand old house with grounds — or one who digs for coal', plant: 'A' }, // rival MANOR (T3p: uses plant A, needs O, note holds none)
  { word: 'MEANT', category: 'MIND', clue: 'What you intended, all along — or what a rider does to a horse', plant: 'O' }, // rival MOUNT (T3p: uses plant O, needs U, note holds none)
  { word: 'MOUNT', category: 'ACTION', clue: 'What you intended, all along — or what a rider does to a horse', plant: 'A' }, // rival MEANT (T3p: uses plant A, needs E, note holds none)
  { word: 'NAVAL', category: 'SEA', clue: "A fleet's own adjective — or a long story", plant: 'E' }, // rival NOVEL (T3p: uses plant E, needs O, note holds none)
  { word: 'OBESE', category: 'BODY', clue: 'What a bully does with words — or far past plump', plant: 'A' }, // rival ABUSE (T3p: uses plant A, needs U, note holds none)
  { word: 'ABUSE', category: 'ACTION', clue: 'What a bully does with words — or far past plump', plant: 'O' }, // rival OBESE (T2: uses plant O once, needs E twice, note holds one)
  { word: 'OUGHT', category: 'MATH', clue: 'One more than seven — or what you should have done', plant: 'E' }, // rival EIGHT (T3p: uses plant E, needs I, note holds none)
  { word: 'PEACH', category: 'FOOD', clue: 'Soft, sweet and fuzzy-skinned — or a faithful dog, curled at your feet', plant: 'O' }, // rival POOCH (T1: needs O twice, note holds one)
  { word: 'POUCH', category: 'ANIMAL', clue: 'Soft, sweet and fuzzy-skinned — or what a kangaroo carries its joey in', plant: 'A' }, // rival PEACH (T3p: uses plant A, needs E, note holds none)
  { word: 'PEERS', category: 'PEOPLE', clue: 'The ones who watch you work — or two of a kind, together', plant: 'A' }, // rival PAIRS (T3p: uses plant A, needs I, note holds none)
  { word: 'QUITE', category: 'MIND', clue: 'The limit, counted and set — or rather, very much so', plant: 'A' }, // rival QUOTA (T3p: uses plant A, needs O, note holds none)
  { word: 'QUOTA', category: 'MONEY', clue: 'The limit, counted and set — or rather, very much so', plant: 'E' }, // rival QUITE (T3p: uses plant E, needs I, note holds none)
  { word: 'RADAR', category: 'TECH', clue: 'A passenger who never takes the wheel — or the screen that watches the skies', plant: 'E' }, // rival RIDER (T3p: uses plant E, needs I, note holds none)
  { word: 'REELS', category: 'SPORT', clue: 'What a fisherman winds in — or what the train rides on', plant: 'A' }, // rival RAILS (T3p: uses plant A, needs I, note holds none)
  { word: 'REUSE', category: 'ACTION', clue: 'What a fundraiser does with a paddle — or what a green bin is for', plant: 'A' }, // rival RAISE (T3p: uses plant A, needs I, note holds none)
  { word: 'RAISE', category: 'ACTION', clue: 'What a fundraiser does with a paddle — or what a green bin is for', plant: 'U' }, // rival REUSE (T2: uses plant U once, needs E twice, note holds one)
  { word: 'RODEO', category: 'SPORT', clue: 'The box that talks while you drive — or eight seconds on a bucking bronco', plant: 'A' }, // rival RADIO (T3p: uses plant A, needs I, note holds none)
  { word: 'RADIO', category: 'TECH', clue: 'The box that talks while you drive — or eight seconds on a bucking bronco', plant: 'E' }, // rival RODEO (T2: uses plant E once, needs O twice, note holds one)
  { word: 'SALAD', category: 'FOOD', clue: 'Ice, before it melts — or what is tossed in a bowl', plant: 'I' }, // rival SOLID (T3p: uses plant I, needs O, note holds none)
  { word: 'SEALS', category: 'ANIMAL', clue: 'The barking swimmers of the bay — or what a church counts on Sunday', plant: 'O' }, // rival SOULS (T3p: uses plant O, needs U, note holds none)
  { word: 'SEATS', category: 'PLACE', clue: 'What a tailor cuts for the boardroom — or what a theatre sells by the row', plant: 'I' }, // rival SUITS (T3p: uses plant I, needs U, note holds none)
  { word: 'SOILS', category: 'GARDEN', clue: 'What a gardener digs, dark and rich — or the barking swimmers of the bay', plant: 'A' }, // rival SEALS (T3p: uses plant A, needs E, note holds none)
  { word: 'SOULS', category: 'MIND', clue: 'The barking swimmers of the bay — or what a church counts on Sunday', plant: 'A' }, // rival SEALS (T3p: uses plant A, needs E, note holds none)
  { word: 'STEER', category: 'TRAVEL', clue: 'What a driver does with the wheel — or one step up, and then another', plant: 'A' }, // rival STAIR (T3p: uses plant A, needs I, note holds none)
  { word: 'SUITS', category: 'STYLE', clue: 'What a theatre sells by the row — or what a tailor cuts for the boardroom', plant: 'A' }, // rival SEATS (T3p: uses plant A, needs E, note holds none)
  { word: 'TEACH', category: 'SCHOOL', clue: "A lesson's day job — or a hand on a shoulder", plant: 'O' }, // rival TOUCH (T3p: uses plant O, needs U, note holds none)
  { word: 'TOUCH', category: 'BODY', clue: "A lesson's day job — or a hand on a shoulder", plant: 'A' }, // rival TEACH (T3p: uses plant A, needs E, note holds none)
  { word: 'TEARS', category: 'BODY', clue: 'What a sad film draws from you — or the guided walks through old towns', plant: 'O' }, // rival TOURS (T3p: uses plant O, needs U, note holds none)
  { word: 'TOURS', category: 'TRAVEL', clue: 'What a sad film draws from you — or the guided walks through old towns', plant: 'A' }, // rival TEARS (T3p: uses plant A, needs E, note holds none)
  { word: 'ATOMS', category: 'SCIENCE', clue: 'The tiny bits everything is made of — or things on a list, counted one by one', plant: 'E' }, // rival ITEMS (T3p: uses plant E, needs I, note holds none)
  { word: 'BUSES', category: 'TRAVEL', clue: 'The ground an argument stands on — or what carries the morning crowd', plant: 'A' }, // rival BASIS (T3p: uses plant A, needs I, note holds none)
  { word: 'BASIS', category: 'MIND', clue: 'The ground an argument stands on — or what carries the morning crowd', plant: 'E' }, // rival BUSES (T3p: uses plant E, needs U, note holds none)
  { word: 'OUTER', category: 'PLACE', clue: 'One who clears the plate — or the space beyond the walls', plant: 'A' }, // rival EATER (T2: uses plant A once, needs E twice, note holds one)
  { word: 'TROUT', category: 'FOOD', clue: 'A spotted swimmer, supper on a hook — or the thing that runs in the family', plant: 'A' }, // rival TRAIT (T3p: uses plant A, needs I, note holds none)
  { word: 'TREAT', category: 'FOOD', clue: 'A spotted swimmer, supper on a hook — or something sweet, just because', plant: 'O' }, // rival TROUT (T3p: uses plant O, needs U, note holds none)
  { word: 'LOOSE', category: 'HOME', clue: "A knot that will not hold — or a landlord's promise, signed and dated", plant: 'A' }, // rival LEASE (T2: uses plant A once, needs E twice, note holds one)
  { word: 'BEAMS', category: 'HOME', clue: 'What fireworks do in the night sky — or the timbers that hold the roof', plant: 'O' }, // rival BOOMS (T1: needs O twice, note holds one)
  { word: 'BEANS', category: 'FOOD', clue: 'What a coffee grinder chews — or the blessings a fairy godmother hands out', plant: 'O' }, // rival BOONS (T1: needs O twice, note holds one)
  { word: 'BOATS', category: 'SEA', clue: 'What grows in red rows in the garden — or what floats on the water', plant: 'E' }, // rival BEETS (T1: needs E twice, note holds one)
  { word: 'CELLO', category: 'MUSIC', clue: 'The big violin you hug to play — or the white lily in a wedding bouquet', plant: 'A' }, // rival CALLA (T1: needs A twice, note holds one)
  { word: 'SLEEP', category: 'BODY', clue: 'A little boat with one tall sail — or what the night is for', plant: 'O' }, // rival SLOOP (T1: needs O twice, note holds one)
  { word: 'BILLED', category: 'MONEY', clue: 'Charged for the meal, down to the penny — or a song that tells a story', plant: 'A' }, // rival BALLAD (T1: needs A twice, note holds one)
  { word: 'BREAKS', category: 'ACTION', clue: 'The streams in the woods — or what a coffee pause is, twice over', plant: 'O' }, // rival BROOKS (T1: needs O twice, note holds one)
  { word: 'HEADED', category: 'ACTION', clue: 'Going somewhere, northward say — or a falcon wears one; so does a teenager', plant: 'O' }, // rival HOODED (T1: needs O twice, note holds one)
  { word: 'SENATE', category: 'VOTE', clue: "A piano's long story, told in three movements — or the chamber where laws are made", plant: 'O' }, // rival SONATA (T2: uses plant O once, needs A twice, note holds one)
  { word: 'BALLAD', category: 'MUSIC', clue: 'A song that tells a story — or the cat, caught in the act', plant: 'E' }, // rival BELLED (T1: needs E twice, note holds one)
  { word: 'BROOKS', category: 'NATURE', clue: 'What a coffee pause is, twice over — or the streams in the woods', plant: 'A' }, // rival BREAKS (T3p: uses plant A, needs E, note holds none)
  { word: 'BULLET', category: 'WEAPON', clue: "What a gun says, fast — or a voter's say, folded and dropped in a box", plant: 'A' }, // rival BALLOT (T3p: uses plant A, needs O, note holds none)
  { word: 'CENTRE', category: 'PLACE', clue: 'The other side of pro, in any debate — or the middle of town', plant: 'A' }, // rival CONTRA (T3p: uses plant A, needs O, note holds none)
  { word: 'DEEPER', category: 'SIZE', clue: 'Further down than down — or what a baby wears', plant: 'A' }, // rival DIAPER (T3p: uses plant A, needs I, note holds none)
  { word: 'EITHER', category: 'BOOK', clue: 'The one the book blames for the ending — or one of two, take your pick', plant: 'A' }, // rival AUTHOR (T3p: uses plant A, needs U, note holds none)
  { word: 'LAGOON', category: 'SEA', clue: 'A shallow pool by the sea, warm as a bath — or an army of many, marching as one', plant: 'E' }, // rival LEGION (T3p: uses plant E, needs I, note holds none)
  { word: 'OUTING', category: 'ACTION', clue: "The fork's full-time job — or a day trip out of the house", plant: 'A' }, // rival EATING (T3p: uses plant A, needs E, note holds none)
  { word: 'PAIRED', category: 'ACTION', clue: 'Matched up, two by two — or what rain does on a tin roof', plant: 'O' }, // rival POURED (T3p: uses plant O, needs U, note holds none)
  { word: 'POURED', category: 'NATURE', clue: 'Matched up, two by two — or what rain does on a tin roof', plant: 'A' }, // rival PAIRED (T3p: uses plant A, needs I, note holds none)
  { word: 'RELIED', category: 'ACTION', clue: 'Trusted, through thick and thin — or fresh bullets, same gun', plant: 'A' }, // rival RELOAD (T3p: uses plant A, needs O, note holds none)
  { word: 'SEATED', category: 'ACTION', clue: 'Dressed for the boardroom — or settled into a chair', plant: 'I' }, // rival SUITED (T3p: uses plant I, needs U, note holds none)
  { word: 'SHIELD', category: 'WEAPON', clue: 'What a knight raises against the arrows — or the word for duty, dressed as a verb', plant: 'O' }, // rival SHOULD (T3p: uses plant O, needs U, note holds none)
  { word: 'SHOULD', category: 'MIND', clue: 'What a knight raises against the arrows — or the word for duty, dressed as a verb', plant: 'E' }, // rival SHIELD (T3p: uses plant E, needs I, note holds none)
  { word: 'STREET', category: 'CITY', clue: 'Between two rows of houses — or a narrow road between two lands', plant: 'A' }, // rival STRAIT (T3p: uses plant A, needs I, note holds none)
  { word: 'TIMERS', category: 'HOME', clue: 'The lumps a doctor watches — or what a kitchen counts down with', plant: 'O' }, // rival TUMORS (T3p: uses plant O, needs U, note holds none)
  { word: 'TUMORS', category: 'BODY', clue: 'The lumps a doctor watches — or what a kitchen counts down with', plant: 'E' }, // rival TIMERS (T3p: uses plant E, needs I, note holds none)
  { word: 'BEATING', category: 'ACTION', clue: 'What a computer does when it wakes — or a heart at full speed', plant: 'O' }, // rival BOOTING (T1: needs O twice, note holds one)
  { word: 'INDOORS', category: 'HOME', clue: 'Out of the rain, under a roof — or what kindness does to a stranger', plant: 'E' }, // rival ENDEARS (T1: needs E twice, note holds one)
  { word: 'BILLION', category: 'MATH', clue: 'The only guest that leaves through the ceiling, up and away — or a thousand million of something', plant: 'A' }, // rival BALLOON (T2: uses plant A once, needs O twice, note holds one)
  { word: 'COOLING', category: 'HOME', clue: "What the air-con does on a hot day — or the room's own sky", plant: 'E' }, // rival CEILING (T2: uses plant E once, needs I twice, note holds one)
  { word: 'FEELING', category: 'MIND', clue: 'What a prankster does to the class — or what your gut tells you', plant: 'O' }, // rival FOOLING (T1: needs O twice, note holds one)
  { word: 'TOUCHES', category: 'BODY', clue: 'What a hand does to a shoulder — or the lessons, day after day', plant: 'A' }, // rival TEACHES (T2: uses plant A once, needs E twice, note holds one)
  { word: 'TEACHES', category: 'SCHOOL', clue: 'What a hand does to a shoulder — or the lessons, day after day', plant: 'O' }, // rival TOUCHES (T3p: uses plant O, needs U, note holds none)
  { word: 'BREEDER', category: 'ANIMAL', clue: 'One who raises the champions — or one who sits on the eggs, waiting', plant: 'O' }, // rival BROODER (T1: needs O twice, note holds one)
  { word: 'CONTROL', category: 'PLACE', clue: 'The middle of town, and the middle of the map, too — or the hand on the wheel', plant: 'A' }, // rival CENTRAL (T3p: uses plant A, needs E, note holds none)
  { word: 'LETTUCE', category: 'FOOD', clue: 'The green in your sandwich, crisp and cool — or a garden fence full of holes, on purpose', plant: 'A' }, // rival LATTICE (T3p: uses plant A, needs I, note holds none)
  { word: 'PRODUCT', category: 'SHOP', clue: "Tomorrow's weather, said today with a straight face — or what is on the shelf for sale", plant: 'E' }, // rival PREDICT (T3p: uses plant E, needs I, note holds none)
  { word: 'CONTAIN', category: 'ACTION', clue: 'To hold inside, and keep from spilling — or where the workers eat their lunch', plant: 'E' }, // rival CANTEEN (T1: needs E twice, note holds one)
  { word: 'HEATING', category: 'HOME', clue: 'What an owl does at midnight — or what the radiators do in January', plant: 'O' }, // rival HOOTING (T1: needs O twice, note holds one)
  { word: 'LEASING', category: 'MONEY', clue: 'Renting the car for the year — or letting the dogs off the lead', plant: 'O' }, // rival LOOSING (T1: needs O twice, note holds one)
  { word: 'CROWDED', category: 'PEOPLE', clue: 'A little lobster of the creek — or a train at rush hour', plant: 'A' }, // rival CRAWDAD (T1: needs A twice, note holds one)
  { word: 'MODULAR', category: 'TECH', clue: 'Built from pieces that click together — or one who shapes the clay', plant: 'E' }, // rival MODELER (T1: needs E twice, note holds one)
  { word: 'PREDICTS', category: 'MIND', clue: "What's on the shelves for sale — or tomorrow's weather, said today", plant: 'O' }, // rival PRODUCTS (T3p: uses plant O, needs U, note holds none)
  { word: 'PRODUCTS', category: 'SHOP', clue: "What's on the shelves for sale — or tomorrow's weather, said today", plant: 'E' }, // rival PREDICTS (T3p: uses plant E, needs I, note holds none)
  { word: 'TOUCHING', category: 'MIND', clue: "A lesson's day job, done with care — or a hand on a shoulder, and a lump in the throat", plant: 'A' }, // rival TEACHING (T3p: uses plant A, needs E, note holds none)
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
