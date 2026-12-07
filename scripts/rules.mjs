/**
 * What makes a translation usable. Kept in step with `rejectReason` in the
 * game's translate script: a string this passes is one the game will show.
 */

const PLACEHOLDER = /\{(\w+)\}/g;
const CONTEXT_SEPARATOR = "|";

export function placeholderNames(text) {
  return [...new Set(text.match(PLACEHOLDER) ?? [])].sort();
}

export function contextOf(key) {
  const at = key.indexOf(CONTEXT_SEPARATOR);

  return at === -1 ? undefined : key.slice(at + CONTEXT_SEPARATOR.length);
}

/** Why a translation cannot be used, or null. */
export function rejectReason(source, value) {
  if (typeof value !== "string") return "not a string";
  if (value.trim() === "") return "empty";
  if (value.includes("—")) return "em dash - write ' - ' instead";

  const context = contextOf(source);

  if (context && value.includes(context)) {
    return `the "|${context}" part is a note for translators - leave it out of the translation`;
  }

  const expected = placeholderNames(source);
  const actual = placeholderNames(value);

  if (expected.join() !== actual.join()) {
    return `placeholders must be exactly ${expected.join(" ") || "(none)"}, found ${actual.join(" ") || "(none)"}`;
  }

  return null;
}
