import AppConfig from "../config/app";

const Footer = () => (
  <footer className="mt-16 border-t border-black/5 py-8 text-center text-sm text-gray-500">
    <p>
      {AppConfig.name} · {AppConfig.tagline}
    </p>
    <p className="mt-2 text-xs text-gray-400">
      متن‌باز است؛{" "}
      <a href={AppConfig.repo} className="underline decoration-dotted hover:text-[#f74697]" target="_blank" rel="noopener noreferrer">
        اصطلاح تازه یا اصلاح پیشنهاد کن
      </a>
    </p>
  </footer>
);

export default Footer;
