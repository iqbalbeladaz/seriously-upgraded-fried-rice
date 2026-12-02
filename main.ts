// Seriously Upgraded Fried Rice Recipe — make.fun entry
// program/v1: writes one complete recipe (997 chars) to /output/entry.txt.
// Node 22 runs this TypeScript as-is. No network, no secrets, no input:
// the recipe is a fixed string, so every run produces identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const RECIPE = `MISO-BUTTER FRIED RICE WITH A SOCARRAT CRUST
For 2 cups cold day-old rice.
Sauce: 1 tbsp soy, 1 tbsp kecap manis, 1 tsp black vinegar, 1 tsp miso, 1 tsp sesame oil. Protein: 120g chicken thigh, diced 1cm. Veg: 1/2 cup peas, 1 carrot, diced, 2 spring onions, sliced. Egg: 2 eggs, beaten. Aromatics: 3 garlic cloves, sliced; 1 tsp grated ginger; 1 chilli, sliced.
1. Mix sauce; set aside. 2. Heat wok on high 1 min; add 1 tbsp oil, 1 tbsp butter, till foamy. 3. Fry chicken 2 min till golden; push aside. 4. Bloom garlic, ginger, chilli 20 sec; add carrot, peas, 1 min. 5. Pour in egg; stir 20 sec to ribbons. 6. Add rice and sauce; toss 2 min over highest heat. 7. Press rice flat; rest 90 sec till the bottom crackles into a socarrat crust. 8. Off heat; fold in spring onions.
Variations: prawns or smoked tofu for chicken; oyster sauce + 1 tsp honey for kecap.
Tips: (1) Day-old rice only — fresh rice steams soggy. (2) Hottest wok; never crowd it. (3) Don't stir step 7 — the crust is the smoke.`;

// The gate counts characters: 1–1000, valid UTF-8, not only whitespace.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`Recipe is ${chars} characters; the gate needs 1–1000.`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote entry.txt (${chars} chars, ${Buffer.byteLength(RECIPE, "utf8")} bytes)`);
