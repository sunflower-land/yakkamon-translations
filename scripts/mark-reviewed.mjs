/**
 * `node scripts/mark-reviewed.mjs <before-sha>` - adds every translation a
 * person changed since <before-sha> to reviewed.json, so the bot never
 * replaces it. Run on main after a human merge, never after a bot commit.
 */

import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const before = process.argv[2];

if (!before) throw new Error("usage: mark-reviewed.mjs <before-sha>");

function catalogAt(ref, path) {
  try {
    return JSON.parse(execFileSync("git", ["show", `${ref}:${path}`], { encoding: "utf8" }));
  } catch {
    return {};
  }
}

const reviewed = JSON.parse(readFileSync("reviewed.json", "utf8"));
let added = 0;

for (const name of readdirSync("locales").filter((file) => file.endsWith(".json"))) {
  const locale = name.replace(/\.json$/, "");
  const path = `locales/${name}`;
  const old = catalogAt(before, path);
  const now = JSON.parse(readFileSync(path, "utf8"));
  const marked = new Set(reviewed[locale] ?? []);

  for (const [key, value] of Object.entries(now)) {
    if (old[key] !== value && !marked.has(key)) {
      marked.add(key);
      added += 1;
    }
  }

  reviewed[locale] = [...marked].sort();
}

writeFileSync("reviewed.json", `${JSON.stringify(reviewed, null, 2)}\n`);
console.log(`Marked ${added} translation${added === 1 ? "" : "s"} as reviewed.`);
