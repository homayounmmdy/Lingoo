"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useDueIds, useKnownSaved } from "@/app/lib/store";

const fa = (n: number) => n.toLocaleString("fa-IR");

/** "Saved" and "Review" links with their counts, read from this browser. */
export default function NavLinks({ ids }: { ids: string[] }) {
  const known = useMemo(() => new Set(ids), [ids]);
  const saved = useKnownSaved(known).length;
  const due = useDueIds(known).length;

  const link = "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-gray-700 hover:bg-black/5";
  const badge = "min-w-5 rounded-full px-1.5 text-center text-xs leading-5";

  return (
    <nav aria-label="فهرست من" className="flex items-center gap-1">
      <Link href="/saved" className={link}>
        ذخیره‌ها
        <span className={`${badge} bg-gray-100 text-gray-700`} aria-label={`${fa(saved)} اصطلاح`}>
          {fa(saved)}
        </span>
      </Link>
      <Link href="/review" className={link}>
        مرور
        <span
          className={`${badge} ${due ? "bg-[#be185d] text-white" : "bg-gray-100 text-gray-700"}`}
          aria-label={`${fa(due)} کارت برای امروز`}
        >
          {fa(due)}
        </span>
      </Link>
    </nav>
  );
}
