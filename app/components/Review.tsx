"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BOXES } from "@/app/lib/leitner";
import { recordAnswer, useDueIds, useHydrated, useKnownSaved, useReviewState } from "@/app/lib/store";
import SpeakButton from "./SpeakButton";

export interface ReviewItem {
  id: string;
  english: string;
  phonetic: string;
  persianEquivalents: string[];
  meaning: string;
  example: string;
  exampleTranslation: string;
}

const fa = (n: number) => n.toLocaleString("fa-IR");

/**
 * Leitner review of saved idioms. Front: the English idiom. Back: the
 * Persian equivalent (or meaning), the example and pronunciation.
 * Keyboard: Space flips, 1 = knew it, 2 = didn't.
 */
export default function Review({ items }: { items: ReviewItem[] }) {
  const byId = useMemo(() => new Map(items.map((i) => [i.id, i])), [items]);
  const known = useMemo(() => new Set(byId.keys()), [byId]);
  const hydrated = useHydrated();
  const savedCount = useKnownSaved(known).length;
  const due = useDueIds(known);
  const state = useReviewState();
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [done, setDone] = useState(0);

  const current = due.length ? byId.get(due[0]) : undefined;
  const flipped = !!current && flippedId === current.id;

  const respond = (knewIt: boolean) => {
    if (!current || !flipped) return;
    recordAnswer(current.id, knewIt);
    setFlippedId(null);
    setDone((n) => n + 1);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!current || e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === " " && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault();
        setFlippedId((id) => (id === current.id ? null : current.id));
      } else if (flipped && (e.key === "1" || e.key === "۱")) {
        recordAnswer(current.id, true);
        setFlippedId(null);
        setDone((n) => n + 1);
      } else if (flipped && (e.key === "2" || e.key === "۲")) {
        recordAnswer(current.id, false);
        setFlippedId(null);
        setDone((n) => n + 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, flipped]);

  if (!hydrated) return <div className="min-h-80" aria-hidden />;

  if (!current) {
    return (
      <div className="rounded-3xl border border-black/5 bg-white p-8 text-center">
        <p className="text-lg text-gray-800">
          {!savedCount ? "هنوز اصطلاحی ذخیره نکرده‌ای." : done ? "مرور امروز تمام شد. آفرین!" : "امروز کارتی برای مرور نداری."}
        </p>
        <p className="mt-2 text-sm text-gray-600">
          {savedCount
            ? "کارت‌ها سر موعدشان برمی‌گردند؛ تا آن موقع اصطلاح تازه پیدا کن."
            : "کنار هر اصطلاح دکمهٔ «ذخیره» هست؛ ذخیره‌ها این‌جا مرور می‌شوند."}
        </p>
        <Link href="/" className="mt-5 inline-block rounded-full bg-[#be185d] px-5 py-2 text-sm text-white hover:bg-[#9d174d]">
          جست‌وجوی اصطلاح
        </Link>
      </div>
    );
  }

  const box = state[current.id]?.box ?? 1;

  return (
    <section aria-label="کارت مرور">
      <p className="mb-3 text-sm text-gray-600" aria-live="polite">
        {`${fa(due.length)} کارت مانده · خانهٔ ${fa(box)} از ${fa(BOXES)}`}
      </p>

      <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
        <p dir="ltr" lang="en" className="text-left text-3xl font-bold leading-tight text-gray-900">
          {current.english}
        </p>
        <p dir="ltr" lang="en" className="mt-2 text-left font-mono text-gray-600">
          {current.phonetic}
        </p>

        {flipped ? (
          <div className="mt-6 border-t border-black/5 pt-6">
            <p className="text-2xl font-bold text-[#be185d]">
              {current.persianEquivalents.length ? current.persianEquivalents.join("، ") : current.meaning}
            </p>
            {current.persianEquivalents.length > 0 && <p className="mt-2 text-gray-700">{current.meaning}</p>}
            <p dir="ltr" lang="en" className="mt-4 text-left text-lg leading-relaxed text-gray-900">
              {current.example}
            </p>
            <p className="mt-1 text-gray-700">{current.exampleTranslation}</p>
            <div className="mt-4">
              <SpeakButton text={current.english} />
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {flipped ? (
          <>
            <button
              type="button"
              onClick={() => respond(true)}
              className="flex-1 rounded-full bg-[#15803d] px-5 py-3 text-white hover:bg-[#166534]"
            >
              بلد بودم <kbd className="ms-1 text-xs opacity-80">۱</kbd>
            </button>
            <button
              type="button"
              onClick={() => respond(false)}
              className="flex-1 rounded-full border border-black/15 bg-white px-5 py-3 text-gray-800 hover:border-[#be185d]"
            >
              بلد نبودم <kbd className="ms-1 text-xs opacity-70">۲</kbd>
            </button>
          </>
        ) : (
          <button
            type="button"
            autoFocus
            onClick={() => setFlippedId(current.id)}
            className="flex-1 rounded-full bg-[#be185d] px-5 py-3 text-white hover:bg-[#9d174d]"
          >
            نشانم بده <kbd className="ms-1 text-xs opacity-80">Space</kbd>
          </button>
        )}
      </div>
    </section>
  );
}
