<div align="center">

🇮🇷 [فارسی](./README.fa.md) | 🇺🇸 [English](./README.md)

# ling00

**English idioms and their Persian equivalents, searchable both ways.**

[ling00.vercel.app](https://ling00.vercel.app) · [Contribute an idiom](./Contributing.md)

</div>

Type *piece of cake* and get **مثل آب خوردن**. Type **دیگ به دیگ می‌گه روت سیاه** and get *the pot calling the kettle black*. Every idiom has its meaning in Persian, a literal translation, a real example with its translation, and pronunciation.

That's the whole product. No grammar, no general vocabulary, no quizzes.

## Features

- **Two-way search.** English idiom, Persian proverb, or just what you mean in Persian. Persian text is normalized with [rtl-text-tools](https://www.npmjs.com/package/rtl-text-tools) (Arabic ي/ك, diacritics, نیم‌فاصله), and small typos still match.
- **A page per idiom**, statically generated, with its own title and description, so searches like "معادل انگلیسی …" can find it.
- **Pronunciation** with the browser's speech engine, normal or slow.
- **Copy and share**: a square card for Instagram or Telegram, drawn in the browser.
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

## License

[MIT](./LICENSE)
