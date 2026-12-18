# Changelog

All notable changes to ling00 are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [1.0.0] - Unreleased

### Added

- Idiom of the day on the home page: picked in the browser from the UTC date, the same for everyone on the same day, preferring idioms with a Persian equivalent.
- Save button on every idiom page and search result, and a `/saved` page. Saved ids live only in the browser (`localStorage`, key `ling00:saved:v1`) and stay in sync across tabs.
- `/review`: Leitner review of saved idioms with five boxes (1, 2, 4, 8 and 16 days). Front: the English idiom; back: the Persian equivalent or meaning, the example and pronunciation. Works with the keyboard (Space flips, 1 knew it, 2 didn't). State in `localStorage` (`ling00:review:v1`).
- "Saved" and "Review" links in the header, with counts.
- Unit tests with Vitest (`npm test`) for search, Leitner review, idiom of the day, example highlighting and stored data; tests run in CI.
- Web app manifest and icons.
- A short search GIF, CI and license badges in both READMEs.

### Changed

- Example highlighting moved to `app/lib/highlight.ts` and now handles past tenses of modal verbs, pronouns, plurals, words between the verb and the rest, optional "it"/"something", and commas. All 325 examples are highlighted.
- Without a search, the home page shows 30 idioms at a time with a "more" button.
- Higher text contrast for buttons and secondary text; English text is marked `lang="en"`.

### Data

- `data/review-notes.md` lists Persian equivalents that a native speaker should check, calques that are kept but marked, duplicates and spelling inconsistencies. No entry was changed and none is marked as reviewed.

## [0.4.0]

- The project became ling00: English idioms and their Persian equivalents, with two-way search, a static page per idiom, pronunciation and share cards.

[1.0.0]: https://github.com/homayounmmdy/Lingoo/compare/8f57c4e...v1.0.0
