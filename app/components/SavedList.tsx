"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { SearchItem } from "@/app/lib/search";
import { useHydrated, useKnownSaved } from "@/app/lib/store";
import SaveButton from "./SaveButton";

/** The idioms saved in this browser, newest first. */
export default function SavedList({ idioms }: { idioms: SearchItem[] }) {
  const byId = useMemo(() => new Map(idioms.map((i) => [i.id, i])), [idioms]);
  const known = useMemo(() => new Set(byId.keys()), [byId]);
  const hydrated = useHydrated();
  const saved = useKnownSaved(known);

  if (!hydrated) return <div className="min-h-40" aria-hidden />;

  if (!saved.length) {
    return (
      <div className="rounded-3xl border border-black/5 bg-white p-8 text-center">
        <p className="text-gray-700">هنوز چیزی ذخیره نکرده‌ای.</p>
        <p className="mt-2 text-sm text-gray-600">
          کنار هر اصطلاح دکمهٔ «ذخیره» هست؛ ذخیره‌ها هر روز در «مرور» برمی‌گردند.
        </p>
        <Link href="/" className="mt-5 inline-block rounded-full bg-[#be185d] px-5 py-2 text-sm text-white hover:bg-[#9d174d]">
          جست‌وجوی اصطلاح
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-600">{`${saved.length.toLocaleString("fa-IR")} اصطلاح، فقط در همین مرورگر`}</p>
        <Link href="/review" className="rounded-full bg-[#be185d] px-5 py-2 text-sm text-white hover:bg-[#9d174d]">
          مرور
        </Link>
      </div>
      <ul className="divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/5 bg-white">
        {saved.map((id) => {
          const idiom = byId.get(id)!;
          return (
            <li key={id} className="flex items-center gap-2 pe-3 transition hover:bg-[#f74697]/5">
              <Link href={`/idioms/${id}`} className="flex min-w-0 flex-1 flex-col gap-1 px-5 py-4">
                <span dir="ltr" lang="en" className="text-right font-semibold text-gray-900">
                  {idiom.english}
                </span>
                <span className="text-sm text-gray-600">{idiom.persianEquivalents[0] ?? idiom.meaning}</span>
              </Link>
              <SaveButton id={id} english={idiom.english} variant="icon" />
            </li>
          );
        })}
      </ul>
    </>
  );
}
