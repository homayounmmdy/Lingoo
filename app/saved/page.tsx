import type { Metadata } from "next";
import SavedList from "@/app/components/SavedList";
import SiteHeader from "@/app/components/SiteHeader";
import { getAllIdioms } from "@/app/lib/idioms";
import { toSearchItem } from "@/app/lib/search";

export const metadata: Metadata = {
  title: "ذخیره‌ها",
  description: "اصطلاح‌هایی که در این مرورگر ذخیره کرده‌ای.",
  robots: { index: false },
};

export default function SavedPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pt-10">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">ذخیره‌ها</h1>
        <SavedList idioms={getAllIdioms().map(toSearchItem)} />
      </main>
    </>
  );
}
