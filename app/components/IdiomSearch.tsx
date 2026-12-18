"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { TAG_LABELS, type Tag } from "@/app/lib/idioms";
import { buildIndex, search, type SearchItem } from "@/app/lib/search";

interface Props {
  idioms: SearchItem[];
  tags: Tag[];
}

const EXAMPLES = ["دیگ به دیگ", "piece of cake", "خیلی گران", "break the ice"];

export default function IdiomSearch({ idioms, tags }: Props) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<Tag | null>(null);
  const deferred = useDeferredValue(query);
  const index = useMemo(() => buildIndex(idioms), [idioms]);

  const results = useMemo(() => {
    const base = deferred.trim() ? search(index, deferred, 100) : idioms;
    return tag ? base.filter((i) => i.tags.includes(tag)) : base;
  }, [deferred, index, idioms, tag]);

  const searching = deferred.trim().length > 0;

  return (
    <section aria-label="جست‌وجوی اصطلاح">
      <label htmlFor="q" className="sr-only">
        اصطلاح انگلیسی یا ضرب‌المثل فارسی
      </label>
      <input
        id="q"
        type="search"
        autoFocus
        autoComplete="off"
        spellCheck={false}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="مثلاً: دیگ به دیگ می‌گه روت سیاه، یا piece of cake"
        className="w-full rounded-2xl border border-black/10 bg-white px-5 py-4 text-lg shadow-sm outline-none transition focus:border-[#f74697] focus:ring-4 focus:ring-[#f74697]/15"
      />

      {!searching && (
        <p className="mt-3 text-sm text-gray-500">
          امتحان کن:{" "}
          {EXAMPLES.map((ex, i) => (
            <button
              key={ex}
              type="button"
              onClick={() => setQuery(ex)}
              className="mx-1 text-[#4097f2] hover:underline"
            >
              {ex}
              {i < EXAMPLES.length - 1 ? "،" : ""}
            </button>
          ))}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="موضوع">
        <TagChip active={tag === null} onClick={() => setTag(null)}>
          همه
        </TagChip>
        {tags.map((t) => (
          <TagChip key={t} active={tag === t} onClick={() => setTag(tag === t ? null : t)}>
            {TAG_LABELS[t]}
          </TagChip>
        ))}
      </div>

      <p className="mt-6 text-sm text-gray-500" aria-live="polite">
        {searching
          ? results.length
            ? `${results.length.toLocaleString("fa-IR")} نتیجه`
            : "چیزی پیدا نشد. با کلمه‌های دیگر یا فقط معنی را بنویس."
          : `${results.length.toLocaleString("fa-IR")} اصطلاح`}
      </p>

      <ul className="mt-3 divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/5 bg-white">
        {results.map((idiom) => (
          <li key={idiom.id}>
            <Link
              href={`/idioms/${idiom.id}`}
              className="flex flex-col gap-1 px-5 py-4 transition hover:bg-[#f74697]/5 focus-visible:bg-[#f74697]/5 focus-visible:outline-none"
            >
              <span dir="ltr" className="text-right font-semibold text-gray-900">
                {idiom.english}
              </span>
              <span className="text-sm text-gray-600">
                {idiom.persianEquivalents[0] ?? idiom.meaning}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function TagChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1 text-sm transition ${
        active
          ? "border-[#f74697] bg-[#f74697] text-white"
          : "border-black/10 bg-white text-gray-600 hover:border-[#f74697]/50"
      }`}
    >
      {children}
    </button>
  );
}
