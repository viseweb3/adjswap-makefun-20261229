import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((entry) => entry.endsWith(".in"));
const text = readFileSync(inputDir + "/" + name, "utf8");

const lines = text.split("\n").map((line) => {
  const characters = [...line];
  for (let i = 0; i + 1 < characters.length; i += 2) {
    const held = characters[i];
    characters[i] = characters[i + 1];
    characters[i + 1] = held;
  }
  return characters.join("");
});

writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), lines.join("\n"));
