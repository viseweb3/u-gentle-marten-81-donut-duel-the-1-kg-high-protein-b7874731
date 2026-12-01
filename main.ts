// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe (1 kg high-protein flour, exact
// amounts, timed steps, two toppings, three tips) to /output/entry.txt.
// Deterministic: no randomness, no network, no environment secrets.
// Baker's maths: 1000g flour, 420ml milk + 2 eggs (~100g) = ~52%
// hydration, 11g instant yeast (1.1%), 15g salt (1.5%), 120g sugar
// (12%), 80g butter (8%). High-protein flour gets a 10-minute rest
// after kneading so its strong gluten relaxes, and no extra flour is
// added while kneading — sticky dough bakes soft.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const ENTRY =
  "1kg High-Protein Donuts (24)\n" +
  "Mix: 1000g high-protein flour, 11g instant yeast, 120g sugar, 15g salt, 2 eggs, 420ml warm milk (38C), 80g soft butter, 2 tsp vanilla, 1/2 tsp nutmeg.\n" +
  "Knead 10-12 min until smooth and windowpane-thin; rest 10 min so the strong gluten relaxes.\n" +
  "Proof 60-75 min at 26-28C until doubled. Divide into 24 x 70g balls, poke holes, proof 30-40 min until puffy and a poke springs back slowly.\n" +
  "Fry at 170-175C, 60-75 sec per side, 3-4 at a time. Drain on a rack.\n" +
  "Toppings: (1) Vanilla glaze: 150g icing sugar + 3 tbsp milk + 1 tsp vanilla. (2) Cinnamon sugar: 100g sugar + 2 tsp cinnamon; brush warm donuts with butter, toss to coat.\n" +
  "Tips: Keep oil at 170-175C with a thermometer and never crowd the pot, or donuts drink oil. Proof somewhere warm; under-proofed donuts stay dense. Glaze while warm to seal in softness, and eat the same day. Resist adding flour while kneading - sticky dough bakes soft.";

function main(): void {
  // Every output readable by every user (mode 0644), folders 0755.
  process.umask(0o022);
  mkdirSync("/output", { recursive: true, mode: 0o755 });
  writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8", mode: 0o644 });
  chmodSync("/output/entry.txt", 0o644);
  console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
}

main();
