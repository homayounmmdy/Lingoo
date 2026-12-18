import Link from "next/link";
import AppConfig from "../config/app";
import { getAllIdioms } from "../lib/idioms";
import NavLinks from "./NavLinks";

const ids = getAllIdioms().map((i) => i.id);

const SiteHeader = () => (
  <header className="border-b border-black/5 bg-white/70 backdrop-blur">
    <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
      <Link href="/" className="flex items-baseline gap-2" aria-label={`${AppConfig.name}، صفحهٔ اصلی`}>
        <span dir="ltr" lang="en" className="text-xl font-bold tracking-tight text-gray-900">
          ling<span className="text-[#be185d]">00</span>
        </span>
        <span className="hidden text-sm text-gray-600 md:inline">{AppConfig.tagline}</span>
      </Link>
      <div className="flex items-center gap-1">
        <NavLinks ids={ids} />
        <a
          href={AppConfig.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full px-3 py-1.5 text-sm text-gray-600 hover:bg-black/5 hover:text-gray-900 sm:inline-flex"
        >
          گیت‌هاب
        </a>
      </div>
    </div>
  </header>
);

export default SiteHeader;
