#!/usr/bin/env node
// Lint for apps: finds whitespace-nowrap / truncate / white-space:nowrap / text-ellipsis in source files (brand rule 2: no nowrap on translatable text).
// Usage: node node_modules/@qvl/commons/scripts/check-nowrap.mjs src
// Allow a line on purpose (numbers, codes, times) with the comment: qvl-nowrap-ok
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";
const root = process.argv[2] || "src";
const exts = new Set([".tsx", ".ts", ".jsx", ".js", ".css"]);
const re = /whitespace-nowrap|\btruncate\b|text-ellipsis|white-space\s*:\s*nowrap|whiteSpace\s*:\s*["']nowrap/;
let hits = 0;
(function walk(d) {
  for (const n of readdirSync(d)) {
    if (n === "node_modules" || n.startsWith(".")) continue;
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (exts.has(extname(p)))
      readFileSync(p, "utf8").split("\n").forEach((l, i) => {
        if (re.test(l) && !l.includes("qvl-nowrap-ok")) { hits++; console.log(`${p}:${i + 1}: ${l.trim()}`); }
      });
  }
})(root);
console.log(hits ? `\n${hits} Treffer. Übersetzbare Texte dürfen nicht umbrechen-verboten sein (Markenregel 2).` : "Keine nowrap-Treffer.");
process.exit(hits ? 1 : 0);
