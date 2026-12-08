/**
 * What makes a translation usable. Kept in step with the game's own check
 * (its translate script's rejectReason and safety rules): a line this
 * passes is one the game will accept - then a person, helped by an AI
 * review, still reads it before it ships.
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

/** Ways to send a player somewhere else. An English line holding one (a
 *  sample email) may translate it. */
const CONTACT_KINDS = [
  ["an email", /[\w.+-]+@[\w-]+\.\w+/],
  ["an invite", /discord\.gg|t\.me\//i],
  ["a link", /https?:\/\/|www\.|\b[\w-]+\.(?:com|net|org|io|gg|xyz|app|dev|me|co|ru|cn|link|ly|to|land|info|site|top|shop)\b/i],
  ["a handle", /(?<![\w{])@\w{2,}/],
  ["a wallet address", /\b0x[0-9a-f]{6,}|ronin:[0-9a-f]{6,}/i],
];

const HIDDEN = /[\u200B-\u200D\u2060\uFEFF\u202A-\u202E\u2066-\u2069]/;
const NUMBER = /\d{1,3}(?:[,.\s\u00A0\u202F]\d{3})+(?!\d)|\d+/g;
const SMALL_NUMBER = 13;

function numbersIn(text) {
  return (text.replace(PLACEHOLDER, "").match(NUMBER) ?? []).map((run) => Number(run.replace(/\D/g, "")));
}

/** Why a translation is unsafe to show, or null. */
export function safetyReason(source, value) {
  for (const [kind, pattern] of CONTACT_KINDS) {
    if (pattern.test(value) && !pattern.test(source)) return `adds ${kind} - translations may not point players anywhere`;
  }

  if (HIDDEN.test(value) && !HIDDEN.test(source)) return "adds hidden characters";

  const expected = numbersIn(source);
  const added = expected.length === 0 ? undefined : numbersIn(value).find((n) => n >= SMALL_NUMBER && !expected.includes(n));

  if (added !== undefined) return `adds the number ${added}, which the English does not have`;

  if (value.length > source.length * 3 + 30) return "far longer than the English";

  return null;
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

  return safetyReason(source, value);
}
