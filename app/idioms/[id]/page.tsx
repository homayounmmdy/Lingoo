import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShareActions from "@/app/components/ShareActions";
import SaveButton from "@/app/components/SaveButton";
import SiteHeader from "@/app/components/SiteHeader";
import SpeakButton from "@/app/components/SpeakButton";
import AppConfig from "@/app/config/app";
import { highlight } from "@/app/lib/highlight";
import { REGISTER_LABELS, TAG_LABELS, getAllIdioms, getIdiom, getRelated } from "@/app/lib/idioms";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllIdioms().map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const idiom = getIdiom(id);
  if (!idiom) return {};
  const fa = idiom.persianEquivalents[0];
  const title = fa ? `${idiom.english} به فارسی: «${fa}»` : `${idiom.english} یعنی چه؟`;
  const description = `${idiom.english}: ${idiom.meaning}${fa ? ` معادل فارسی: ${idiom.persianEquivalents.join("، ")}.` : ""} با مثال و تلفظ.`;
  return {
    title,
    description,
    alternates: { canonical: `/idioms/${idiom.id}` },
    openGraph: { title, description, url: `/idioms/${idiom.id}`, type: "article" },
  };
}

export default async function IdiomPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const idiom = getIdiom(id);
  if (!idiom) notFound();

  const related = getRelated(idiom);
  const [before, match, after] = highlight(idiom.example, idiom);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: idiom.english,
    alternateName: idiom.persianEquivalents,
    description: idiom.meaning,
    inDefinedTermSet: AppConfig.url,
    url: `${AppConfig.url}/idioms/${idiom.id}`,
  };

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pt-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Link href="/" className="text-sm text-[#1d6fc4] hover:underline">
          → همهٔ اصطلاحات
        </Link>

        <article className="mt-4 rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
          <header dir="ltr" lang="en" className="text-left">
            <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">{idiom.english}</h1>
            <p className="mt-2 font-mono text-gray-600">{idiom.phonetic}</p>
            {idiom.variants.length > 0 && (
              <p className="mt-1 text-sm text-gray-600">also: {idiom.variants.join(" · ")}</p>
            )}
          </header>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <SpeakButton text={idiom.english} />
            <SaveButton id={idiom.id} english={idiom.english} />
          </div>

          <section className="mt-8" aria-labelledby="eq">
            <h2 id="eq" className="text-sm font-medium text-gray-600">
              معادل فارسی
            </h2>
            {idiom.persianEquivalents.length ? (
              <ul className="mt-2 space-y-1">
                {idiom.persianEquivalents.map((p) => (
                  <li key={p} className="text-2xl font-bold text-[#be185d]">
                    {p}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-gray-600">ضرب‌المثل هم‌معنای جاافتاده‌ای ندارد؛ معنی‌اش را ببین.</p>
            )}
          </section>

          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-gray-600">معنی</dt>
              <dd className="mt-1 leading-relaxed text-gray-800">{idiom.meaning}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-600">ترجمهٔ تحت‌اللفظی</dt>
              <dd className="mt-1 leading-relaxed text-gray-800">{idiom.literal}</dd>
            </div>
          </dl>

          <section className="mt-8 rounded-2xl bg-[#4097f2]/5 p-5" aria-labelledby="ex">
            <h2 id="ex" className="text-sm font-medium text-gray-600">
              مثال
            </h2>
            <p dir="ltr" lang="en" className="mt-2 text-left text-lg leading-relaxed text-gray-900">
              {before}
              {match && <mark className="rounded bg-[#ffe073]/70 px-0.5">{match}</mark>}
              {after}
            </p>
            <p className="mt-2 leading-relaxed text-gray-700">{idiom.exampleTranslation}</p>
          </section>

          <footer className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-600">{REGISTER_LABELS[idiom.register]}</span>
              {idiom.tags.map((t) => (
                <span key={t} className="rounded-full bg-[#f74697]/10 px-3 py-1 text-[#be185d]">
                  {TAG_LABELS[t]}
                </span>
              ))}
              {!idiom.reviewed && (
                <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-700" title="هنوز یک فارسی‌زبان آن را بازبینی نکرده">
                  در انتظار بازبینی
                </span>
              )}
            </div>
            <ShareActions id={idiom.id} english={idiom.english} persian={idiom.persianEquivalents[0] ?? idiom.meaning} />
          </footer>
        </article>

        {related.length > 0 && (
          <section className="mt-10" aria-labelledby="rel">
            <h2 id="rel" className="font-bold text-gray-900">
              اصطلاحات مرتبط
            </h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.id}>
                  <Link href={`/idioms/${r.id}`} className="block rounded-2xl border border-black/5 bg-white px-4 py-3 hover:border-[#f74697]/40">
                    <span dir="ltr" lang="en" className="block text-right font-semibold text-gray-900">
                      {r.english}
                    </span>
                    <span className="text-sm text-gray-600">{r.persianEquivalents[0] ?? r.meaning}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </>
  );
}
