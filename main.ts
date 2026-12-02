import { mkdirSync, writeFileSync } from "node:fs";

// Midnight Honey-Chilli Butter Toast — one thick slice of sourdough plus
// exactly four ordinary pantry ingredients: salted butter, runny honey,
// chilli flakes, flaky sea salt. Sweet / salty / gentle heat, vivid and
// beginner-friendly: toast, butter while hot, drizzle, sprinkle, eat at once.
// Gate: /output/entry.txt must be UTF-8 text of 1-600 chars.
const ENTRY =
  "Midnight Honey-Chilli Butter Toast\n" +
  "\n" +
  "One thick slice of sourdough. Toast it until deep golden and crisp at the edges, soft in the middle. " +
  "While it is still hot, spread on 1 tbsp salted butter so it melts into every crumb. " +
  "Drizzle 1 tbsp runny honey in slow ribbons. " +
  "Finish with a pinch of chilli flakes and a pinch of flaky sea salt. " +
  "Eat at once, standing over the sink: warm, buttery, sweet heat with a salty crunch — the toast that tastes like 2 a.m. feels.";

// Fail loudly instead of writing an entry the gate would refuse:
// UTF-8 text, 1-600 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-600 chars, got ${ENTRY.length}`);
}

// The grader bind-mounts /output: never delete it, create it if missing,
// and overwrite entry.txt in place.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
