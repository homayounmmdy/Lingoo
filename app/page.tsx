import DailyIdiom from "./components/DailyIdiom";
import IdiomSearch from "./components/IdiomSearch";
import SiteHeader from "./components/SiteHeader";
import { getAllIdioms, usedTags } from "./lib/idioms";
import { toSearchItem } from "./lib/search";

export default function HomePage() {
  const idioms = getAllIdioms().map(toSearchItem);
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pt-8">
        <DailyIdiom idioms={idioms} />
        <h1 className="text-2xl font-bold leading-relaxed text-gray-900 sm:text-3xl">
          اصطلاح انگلیسی یا ضرب‌المثل فارسی را بنویس
        </h1>
        <p className="mt-2 mb-6 text-gray-700">
          معادلش را در زبان دیگر، با معنی، مثال و تلفظ ببین.
        </p>
        <IdiomSearch idioms={idioms} tags={usedTags()} />
      </main>
    </>
  );
}
