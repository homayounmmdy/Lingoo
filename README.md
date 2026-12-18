<div align="center">

🇮🇷 [فارسی](./README.fa.md) | 🇺🇸 [English](./README.md)

# ling00

**English idioms and their Persian equivalents, searchable both ways.**

[![CI](https://github.com/homayounmmdy/Lingoo/actions/workflows/ci.yml/badge.svg)](https://github.com/homayounmmdy/Lingoo/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

[ling00.vercel.app](https://ling00.vercel.app) · [Contribute an idiom](./Contributing.md)

</div>

![Searching ling00: «دیگ به دیگ» finds "the pot calling the kettle black", and "peice of cake" still finds "piece of cake"](./docs/search.gif)

Type *piece of cake* and get **مثل آب خوردن**. Type **دیگ به دیگ می‌گه روت سیاه** and get *the pot calling the kettle black*. Every idiom has its meaning in Persian, a literal translation, a real example with its translation, and pronunciation.

That's the whole product. No grammar, no general vocabulary, no quizzes, no accounts.

## Features

- **Two-way search.** English idiom, Persian proverb, or just what you mean in Persian. Persian text is normalized with [rtl-text-tools](https://www.npmjs.com/package/rtl-text-tools) (Arabic ي/ك, diacritics, نیم‌فاصله), and small typos still match.
- **A page per idiom**, statically generated, with its own title and description, so searches like "معادل انگلیسی …" can find it.
- **Pronunciation** with the browser's speech engine, normal or slow.
- **Copy and share**: a square card for Instagram or Telegram, drawn in the browser.
- **Idiom of the day** on the home page, the same for everyone on the same day.
- **Saved list and review.** Save idioms and review them with a simple Leitner schedule (5 boxes: 1, 2, 4, 8 and 16 days). Everything stays in your browser's storage; there's no sign-up and nothing is sent anywhere.
- **Honest data.** A Persian equivalent is listed only when a real one exists. Entries not yet checked by a native speaker are marked.

## Data

All idioms live in [`data/idioms.json`](./data/idioms.json), described by [`data/idioms.schema.json`](./data/idioms.schema.json). `npm run validate` checks it locally and in CI on every pull request.

## Development

```bash
git clone https://github.com/homayounmmdy/Lingoo
cd Lingoo
npm install
npm run dev
```

Next.js 16 (App Router, static generation), React 19, Tailwind CSS 4, TypeScript.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run validate` | Check `data/idioms.json` against its schema |
| `npm run lint` | ESLint |
| `npm test` | Unit tests (Vitest): search, Leitner review, idiom of the day, example highlighting |
| `npm run build` | Static production build |

CI runs all of them on every pull request.

## Changes

See [CHANGELOG.md](./CHANGELOG.md).

## License

[MIT](./LICENSE)
