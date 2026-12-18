"use client";

import { toggleSaved, useHydrated, useSaved } from "@/app/lib/store";

interface Props {
  id: string;
  english: string;
  /** `icon` for result rows, `full` with a label for the idiom page. */
  variant?: "icon" | "full";
}

const Bookmark = ({ filled }: { filled: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
    <path d="M6 3h12v18l-6-4-6 4z" />
  </svg>
);

/** Saves the idiom to this browser's list (localStorage), or removes it. */
export default function SaveButton({ id, english, variant = "full" }: Props) {
  const hydrated = useHydrated();
  const saved = useSaved().includes(id);

  const label = saved ? "ذخیره شد" : "ذخیره";
  const common =
    "inline-flex items-center justify-center gap-1.5 rounded-full border text-sm transition disabled:opacity-60 " +
    (saved
      ? "border-[#be185d] bg-[#be185d] text-white hover:bg-[#9d174d]"
      : "border-black/15 bg-white text-gray-700 hover:border-[#be185d] hover:text-[#be185d]");

  return (
    <button
      type="button"
      onClick={() => toggleSaved(id)}
      disabled={!hydrated}
      aria-pressed={saved}
      aria-label={variant === "icon" ? `${saved ? "حذف از ذخیره‌ها" : "ذخیره"}: ${english}` : undefined}
      title={saved ? "حذف از ذخیره‌ها" : "ذخیره برای مرور"}
      className={variant === "icon" ? `${common} h-10 w-10 shrink-0` : `${common} px-4 py-2`}
    >
      <Bookmark filled={saved} />
      {variant === "full" && label}
    </button>
  );
}
