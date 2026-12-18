import type { Metadata } from "next";
import Review from "@/app/components/Review";
import SiteHeader from "@/app/components/SiteHeader";
import { getAllIdioms } from "@/app/lib/idioms";

export const metadata: Metadata = {
  title: "مرور",
  description: "مرور اصطلاح‌های ذخیره‌شده با روش لایتنر.",
  robots: { index: false },
};

export default function ReviewPage() {
  const items = getAllIdioms().map(({ id, english, phonetic, persianEquivalents, meaning, example, exampleTranslation }) => ({
    id,
    english,
    phonetic,
    persianEquivalents,
    meaning,
    example,
    exampleTranslation,
  }));
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pt-10">
        <h1 className="text-2xl font-bold text-gray-900">مرور</h1>
        <p className="mt-2 mb-6 text-gray-600">
          اصطلاح را ببین و به خاطر بیاور، بعد برگردان. هرچه بهتر بلد باشی، دیرتر برمی‌گردد (۱، ۲، ۴، ۸ و ۱۶ روز).
        </p>
        <Review items={items} />
      </main>
    </>
  );
}
