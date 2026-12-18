import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShareActions from "@/app/components/ShareActions";
import SiteHeader from "@/app/components/SiteHeader";
import SpeakButton from "@/app/components/SpeakButton";
import AppConfig from "@/app/config/app";
import { REGISTER_LABELS, TAG_LABELS, getAllIdioms, getIdiom, getRelated, type Idiom } from "@/app/lib/idioms";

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

const IRREGULAR: Record<string, string> = {
  be: "be|is|are|am|was|were|been|being",
  have: "have|has|had|having",
  do: "do|does|did|done|doing",
  go: "go|goes|went|gone|going",
  get: "get|gets|got|gotten|getting",
  take: "take|takes|took|taken|taking",
  make: "make|makes|made|making",
  keep: "keep|keeps|kept|keeping",
  give: "give|gives|gave|given|giving",
  bite: "bite|bites|bit|bitten|biting",
  break: "break|breaks|broke|broken|breaking",
  hit: "hit|hits|hitting",
  let: "let|lets|letting",
  put: "put|puts|putting",
  fly: "fly|flies|flew|flown|flying",
  fall: "fall|falls|fell|fallen|falling",
  feel: "feel|feels|felt|feeling",
  see: "see|sees|saw|seen|seeing",
  come: "come|comes|came|coming",
  throw: "throw|throws|threw|thrown|throwing",
  pay: "pay|pays|paid|paying",
  tie: "tie|ties|tied|tying",
  hear: "hear|hears|heard|hearing",
  pull: "pull|pulls|pulled|pulling",
  cry: "cry|cries|cried|crying",
  bury: "bury|buries|buried|burying",
  cut: "cut|cuts|cutting",
};

const escape = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** A loose pattern for an idiom: verbs may be inflected, "someone"/"one's" stand for any word. */
function idiomPattern(phrase: string): RegExp | null {
  const words = phrase.toLowerCase().replace(/^(a|an|the)\s+/, "").split(/\s+/).filter(Boolean);
  if (!words.length) return null;
  const parts = words.map((w, i) => {
    if (w === "oneself") return "\\w+sel(?:f|ves)";
    if (/^(someone|something|somebody)$/.test(w)) return "[\\w'’-]+(?:\\s[\\w'’-]+){0,2}";
    if (/^(one's|someone's)$/.test(w)) return "[\\w'’]+";
    if (i === 0 && IRREGULAR[w]) return `(?:${IRREGULAR[w]})`;
    return i === 0 ? `${escape(w).replace(/e$/, "")}\\w*` : escape(w);
  });
  return new RegExp(`\\b${parts.join("\\s+")}\\b`, "i");
}

/** Splits the example around the idiom so it can be highlighted, inflected forms included. */
function highlight(example: string, idiom: Idiom): [string, string, string] {
  const phrases = [idiom.english, ...idiom.variants];
  // Try the whole idiom first, then without its verb for unusual tenses.
  const tries = [...phrases, ...phrases.map((p) => p.split(/\s+/).slice(1).join(" ")).filter((p) => p.split(" ").length >= 2)];
  for (const phrase of tries) {
    const m = idiomPattern(phrase)?.exec(example);
    if (m) return [example.slice(0, m.index), m[0], example.slice(m.index + m[0].length)];
  }
  return [example, "", ""];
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
        <Link href="/" className="text-sm text-[#4097f2] hover:underline">
          → همهٔ اصطلاحات
        </Link>

        <article className="mt-4 rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
          <header dir="ltr" className="text-left">
            <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">{idiom.english}</h1>
            <p className="mt-2 font-mono text-gray-500">{idiom.phonetic}</p>
            {idiom.variants.length > 0 && (
              <p className="mt-1 text-sm text-gray-500">also: {idiom.variants.join(" · ")}</p>
            )}
          </header>

          <div className="mt-4">
            <SpeakButton text={idiom.english} />
          </div>

          <section className="mt-8" aria-labelledby="eq">
            <h2 id="eq" className="text-sm font-medium text-gray-500">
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
              <dt className="text-sm font-medium text-gray-500">معنی</dt>
              <dd className="mt-1 leading-relaxed text-gray-800">{idiom.meaning}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">ترجمهٔ تحت‌اللفظی</dt>
              <dd className="mt-1 leading-relaxed text-gray-800">{idiom.literal}</dd>
            </div>
          </dl>

          <section className="mt-8 rounded-2xl bg-[#4097f2]/5 p-5" aria-labelledby="ex">
            <h2 id="ex" className="text-sm font-medium text-gray-500">
              مثال
            </h2>
            <p dir="ltr" className="mt-2 text-left text-lg leading-relaxed text-gray-900">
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
                    <span dir="ltr" className="block text-right font-semibold text-gray-900">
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
