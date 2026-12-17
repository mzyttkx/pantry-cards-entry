import * as fs from "node:fs";
import * as path from "node:path";

// Midnight Pantry Rescue Recipe Cards: one structured multi-line card,
// 600-950 characters (gate cap 1000), ingredients with exact ratios,
// step-by-step method, one pro tip, from pantry staples only.
//
// Drafting notes: the midnight dish has to be real, fast and better
// than toast. Garlic-butter noodles with a fried egg is the classic
// rescue: spaghetti, butter, garlic, chili, soy and parmesan all live
// in a cupboard or fridge door. Exact grams and ratios (butter to
// pasta water) make it followable half-asleep, and the pro tip -
// starchy pasta water emulsifies the sauce - is the difference
// between greasy noodles and a glossy sauce.
const card = [
  "MIDNIGHT GARLIC BUTTER NOODLES (serves 1, 12 minutes)",
  "Ingredients: 100g spaghetti; 30g butter; 3 garlic cloves, sliced; 1/2 tsp chili flakes; 10g soy sauce; 20g grated parmesan; 1 egg; black pepper; salt.",
  "Ratio to remember: 30g butter + 60g hot pasta water = one glossy sauce.",
  "Method:",
  "1. Boil spaghetti in well-salted water until 1 minute shy of the packet time. Save 100g of the pasta water.",
  "2. Meanwhile melt butter on low, add garlic and chili, and cook 2 minutes until pale gold, never brown.",
  "3. Add drained spaghetti, soy sauce and 60g pasta water. Toss hard for 60 seconds until the sauce turns shiny and coats every strand.",
  "4. Fry the egg in the same pan after plating, or skip it. Shower with parmesan and black pepper.",
  "Pro tip: the starchy pasta water is the sauce - add it a splash at a time and keep tossing; plain water makes it greasy, pasta water makes it silk.",
].join("\n");

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 600 || chars > 950) throw new Error(`card is ${chars} characters, want 600-950`);
  for (const need of ["Ingredients:", "Ratio", "Method:", "Pro tip:", "100g spaghetti", "30g butter"]) {
    if (!text.includes(need)) throw new Error(`card lost: ${need}`);
  }
  if (text.split("\n").length < 6) throw new Error("card must be multi-line");
  for (const step of ["1. Boil", "2. Meanwhile", "3. Add", "4. Fry"]) {
    if (!text.includes(step)) throw new Error(`card lost step: ${step}`);
  }
  if (!/^[ -~\n]+$/.test(text)) throw new Error("card must be plain ASCII");
}

validate(card);
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), card + "\n", "utf8");
console.log(card);
console.log(`(${[...card].length} characters)`);
