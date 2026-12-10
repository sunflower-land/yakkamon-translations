# Contributing translations

Thank you for helping. A few rules keep every screen working.

## The rules

- **Change only the translation, never the key.** The key (left side) is the English text the game looks up. A changed key is a line the game can no longer find.
- **Keep every `{placeholder}` exactly as it is.** `{count}`, `{monster}`, `{name}` are filled in by the game. Move them to wherever your sentence needs them, but do not translate, rename, add or drop one.
- **A key ending in `|something`** (`"Dark|display theme"`) is a note telling you which meaning is meant. Translate only the part before the `|`, and never copy the note into your translation.
- **No em dashes (—).** Write ` - ` like the English does.
- **Never add a link, email, @handle, invite or wallet address, and never change a number** the English has. The check fails a translation that does.
- **Short labels stay short.** Buttons, tabs and battle pop-ups have very little room on a phone.
- **Follow [glossary.md](glossary.md)** for voice (informal "you") and fixed terms. If you think a glossary term is wrong, change it in the same pull request and say why.
- **Check `source.json`** for a line's hint when the English alone is ambiguous: it says what the line is on screen.
- Change only `locales/*.json` and `glossary.md`. The bot writes `source.json` and `reviewed.json`, and the check fails a pull request that touches anything else.

## Plurals

Lines with `{count}` come in pairs: the singular (`"{count} day ago"`) and the plural (`"{count} days ago"`). Translate each one for its own count. The glossary explains how Indonesian, Chinese and Russian handle this.

## The safety review

A few minutes after you open a pull request, a bot comments with every line you changed, how it reads back in English, and whether it raised a concern. The team does not read every language, so this is how they review your change.

A pull request can only merge once every line passes. If a line is flagged, fix it and push again - the review runs on every push. If you think a flag is wrong, say why in a comment and the team will look.

## How a fix reaches the game

After your pull request merges here, the Yakkamon team brings it into the game, where every line is checked once more before it ships, so a fix can take a few days to appear.

## Before you open a pull request

If you have Node.js installed, run:

```bash
node scripts/check.mjs
```

It is the same check the pull request runs.

## Small pull requests merge faster

One language and one area of the game per pull request is easiest to review. Explaining why the old line was wrong ("this is the button, not the verb") helps the reviewer, who may not speak your language.

## Your contribution

By opening a pull request you agree that your translations may be used in Yakkamon and its related materials.
