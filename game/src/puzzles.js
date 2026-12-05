// The eight bloated documents. Each hides one honest sentence:
// delete the right words and the words left standing tell the truth.
export const DOCUMENTS = [
  {
    file: "MEMO 01 — THE COMMITTEE",
    clue: "A confession is hiding in this memo.",
    text: "The committee has decided, after lengthy and very expensive deliberation, that nobody here actually read the report.",
    solutions: ["nobody here actually read the report"],
  },
  {
    file: "MEMO 02 — THE CAPTAIN",
    clue: "Heroism, of a sort.",
    text: "Our brave captain, who feared absolutely nothing at all, quietly hid under the table when thunder arrived.",
    solutions: ["Our brave captain quietly hid under the table"],
  },
  {
    file: "MEMO 03 — THE RECIPE",
    clue: "The real ingredients.",
    text: "Grandma's secret recipe, passed down through five generations of careful cooks, is mostly butter and patience.",
    solutions: ["Grandma's secret recipe is mostly butter and patience"],
  },
  {
    file: "MEMO 04 — THE PRINTER",
    clue: "Monday, before coffee.",
    text: "Every Monday morning, before coffee, the office printer chooses violence and eats the only copy.",
    solutions: ["the office printer chooses violence"],
  },
  {
    file: "MEMO 05 — THE ROBOT",
    clue: "A promise worth checking.",
    text: "The robot promised, in a calm and friendly voice, to water the plants and never plot anything.",
    solutions: ["The robot promised to water the plants"],
  },
  {
    file: "MEMO 06 — THE KEEPSAKE",
    clue: "What she actually kept.",
    text: "She kept every ticket stub, every faded photograph, and one small stone from the beach where they met.",
    solutions: ["She kept one small stone from the beach"],
  },
  {
    file: "MEMO 07 — THE GUARD",
    clue: "His true post.",
    text: "The museum guard, sworn to protect priceless art from thieves, mostly protects the bench from naps.",
    solutions: ["The museum guard mostly protects the bench from naps"],
  },
  {
    file: "MEMO 08 — THE CHAMPION",
    clue: "Ten years, one reward.",
    text: "After ten years of training, sacrifice, and dawn alarms, the champion finally slept in.",
    solutions: ["the champion finally slept in"],
  },
];

// Words of a document, punctuation stripped for matching.
export function wordsOf(document_) {
  return document_.text.replace(/[.,]/g, "").split(/\s+/);
}

// The sentence the player has left standing, as one comparable string.
export function standingSentence(words, redacted) {
  return words.filter((_, i) => !redacted.has(i)).join(" ");
}
