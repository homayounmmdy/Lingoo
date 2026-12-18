"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { pickDaily, utcDay } from "@/app/lib/daily";
import type { SearchItem } from "@/app/lib/search";

const noop = () => () => {};

/**
 * "Idiom of the day". The page is static, so the browser picks it from
 * today's UTC date; the server renders an empty card of the same size, so
 * nothing jumps when it fills in.
 */
export default function DailyIdiom({ idioms }: { idioms: SearchItem[] }) {
  const day = useSyncExternalStore(
    noop,
    () => utcDay(new Date()),
    () => null
  );
  const idiom = day ? pickDaily(idioms, day) : undefined;

  return (
    <section
      aria-labelledby="daily"
      className="mb-8 min-h-[8.5rem] rounded-3xl border border-[#be185d]/15 bg-white p-5 shadow-sm sm:p-6"
    >
      <h2 id="daily" className="text-sm font-medium text-[#be185d]">
        اصطلاح امروز
      </h2>
      {idiom ? (
        <Link href={`/idioms/${idiom.id}`} className="group mt-2 block">
          <span dir="ltr" lang="en" className="block text-right text-xl font-bold text-gray-900 group-hover:underline sm:text-2xl">
            {idiom.english}
          </span>
          <span className="mt-1 block text-lg text-gray-700">{idiom.persianEquivalents[0] ?? idiom.meaning}</span>
          <span className="mt-2 block text-sm text-[#1d6fc4]">معنی، مثال و تلفظ ←</span>
        </Link>
      ) : (
        <div aria-hidden className="mt-2 space-y-2">
          <div className="h-7 w-2/3 rounded bg-gray-100" />
          <div className="h-6 w-1/2 rounded bg-gray-100" />
        </div>
      )}
    </section>
  );
}
