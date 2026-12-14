import { mkdirSync, writeFileSync } from "node:fs";

const excuse: string =
  "I wasn't late — I arrived at the traffic jam right on time; I just picked the wrong meeting place.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
