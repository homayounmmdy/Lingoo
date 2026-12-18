<div align="center">

🇮🇷 [فارسی](./Contributing.fa.md) | 🇺🇸 [English](./Contributing.md)

</div>

# Contributing to ling00

ling00 does one thing: English idioms and their Persian equivalents. The data is the product, so most contributions are idioms.

## Add idioms

1. Open an issue with the **Add idioms** template: one topic, up to 10 idioms. Comment on an existing one to take it.
2. Add your entries to [`data/idioms.json`](./data/idioms.json). Each entry looks like this:

```json
{
  "id": "piece-of-cake",
  "english": "piece of cake",
  "variants": [],
  "phonetic": "/piːs əv keɪk/",
  "persianEquivalents": ["مثل آب خوردن"],
  "literal": "یک تکه کیک",
  "meaning": "کاری که خیلی آسان است.",
  "example": "The math test was a piece of cake.",
  "exampleTranslation": "امتحان ریاضی مثل آب خوردن بود.",
  "register": "informal",
  "tags": ["ease"],
  "reviewed": false
}
```

3. Run `npm run validate`. CI runs it too, with lint, type check and build.
4. Open a pull request that links the issue.

## The rules that matter

- **Never invent a Persian equivalent.** Add one only if a native speaker would recognize it as a real idiom. If there isn't one, leave `persianEquivalents` empty; the meaning explains it.
- `id` is the kebab-case English idiom. It becomes the page URL, so don't change it later.
- `tags` come from the list in [`data/idioms.schema.json`](./data/idioms.schema.json).
- Write Persian with ی/ک and نیم‌فاصله.
- New entries are `"reviewed": false`. A maintainer sets `true` after checking.

## Fix an idiom

Wrong meaning, odd example, bad pronunciation? Open a **Fix an idiom** issue, or send a pull request directly.

## Code

`npm install`, then `npm run dev`. Keep changes inside the scope: finding and understanding idioms. Features outside it (grammar, general vocabulary, quizzes) won't be merged.
