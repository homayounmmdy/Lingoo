import Link from "next/link";
import AppConfig from "../config/app";

const SiteHeader = () => (
  <header className="border-b border-black/5 bg-white/70 backdrop-blur">
    <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
      <Link href="/" className="flex items-baseline gap-2" aria-label={`${AppConfig.name}، صفحهٔ اصلی`}>
        <span dir="ltr" className="text-xl font-bold tracking-tight text-gray-900">
          ling<span className="text-[#f74697]">00</span>
        </span>
        <span className="hidden text-sm text-gray-500 sm:inline">{AppConfig.tagline}</span>
      </Link>
      <a
        href={AppConfig.repo}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-gray-500 hover:text-gray-900"
      >
        گیت‌هاب
      </a>
    </div>
  </header>
);

export default SiteHeader;
