/**
 * `node scripts/check.mjs [base-ref]` - fails on any translation the game
 * could not show, and, given the PR's base, on a change to the files the
 * bot owns.
 */

import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { rejectReason } from "./rules.mjs";

/** Written by the bot from the game's source; a PR that edits them would
 *  be overwritten on the next run. */
const BOT_FILES = ["source.json", "reviewed.json"];

const source = JSON.parse(readFileSync("source.json", "utf8"));
const problems = [];

for (const name of readdirSync("locales").filter((file) => file.endsWith(".json"))) {
  let catalog;

  try {
    catalog = JSON.parse(readFileSync(`locales/${name}`, "utf8"));
  } catch (error) {
    problems.push(`locales/${name}: not valid JSON (${error.message})`);
    continue;
  }

  for (const [key, value] of Object.entries(catalog)) {
    if (!Object.prototype.hasOwnProperty.call(source, key)) {
      problems.push(`locales/${name}: ${JSON.stringify(key)} is not in source.json - do not add or rename keys`);
      continue;
    }

    const reason = rejectReason(key, value);

    if (reason) problems.push(`locales/${name}: ${JSON.stringify(key)} - ${reason}`);
  }
}

const base = process.argv[2];

if (base) {
  const changed = execFileSync("git", ["diff", "--name-only", `${base}...HEAD`], { encoding: "utf8" })
    .split("\n")
    .filter(Boolean);

  for (const file of changed.filter((path) => BOT_FILES.includes(path))) {
    problems.push(`${file} is written by the bot - please leave it out of your pull request`);
  }
}

for (const problem of problems) console.error(problem);

if (problems.length > 0) {
  console.error(`\n${problems.length} problem${problems.length === 1 ? "" : "s"}`);
  process.exit(1);
}

console.log("Every translation is usable.");
