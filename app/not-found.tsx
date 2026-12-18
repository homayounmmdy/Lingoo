import Link from "next/link";
import SiteHeader from "./components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 pt-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">این اصطلاح اینجا نیست</h1>
        <p className="mt-3 text-gray-600">شاید هنوز اضافه نشده؛ از صفحهٔ اصلی جست‌وجو کن.</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-[#be185d] px-5 py-2 text-white hover:bg-[#9d174d]">
          صفحهٔ اصلی
        </Link>
      </main>
    </>
  );
}
