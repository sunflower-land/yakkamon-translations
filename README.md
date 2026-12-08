# Yakkamon translations

Every line of text in Yakkamon, in every language the game speaks. The English is written by the team, a bot drafts the other languages, and players fix what the bot got wrong. That last part is you.

| Language | File |
|---|---|
| Español | `locales/es.json` |
| Português (Brasil) | `locales/pt-BR.json` |
| Bahasa Indonesia | `locales/id.json` |
| Русский | `locales/ru.json` |
| 简体中文 | `locales/zh-CN.json` |

## Fix a translation

1. Find the line in `locales/<language>.json`. The key on the left is the English; change only the text on the right.
2. Open a pull request. A check runs on it straight away and tells you if anything would break in game.
3. Once a maintainer merges it, the Yakkamon team reviews it into the game, and the bot will never overwrite it.

Read [CONTRIBUTING.md](CONTRIBUTING.md) before your first pull request, and [glossary.md](glossary.md) for the words every translation must use the same way.

## What is in here

- `locales/` - one file per language. **The only files to edit by hand** (plus the glossary).
- `source.json` - every English line, with a hint saying where it appears on screen. Written by the bot.
- `glossary.md` - voice, fixed terms and rules for every language. Improvements welcome: the bot reads it too, so one fix here improves every new line.
- `reviewed.json` - the lines a person has fixed, which the bot leaves alone. Written by the bot.
