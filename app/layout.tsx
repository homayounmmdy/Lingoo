import type { Metadata, Viewport } from "next";
import "./globals.css";
import Footer from "./components/Footer";
import { Inter } from "next/font/google";
import AppConfig from "./config/app";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(AppConfig.url),
  title: {
    default: `${AppConfig.name} · ${AppConfig.tagline}`,
    template: `%s · ${AppConfig.name}`,
  },
  description: AppConfig.description,
  applicationName: AppConfig.name,
  openGraph: { siteName: AppConfig.name, locale: "fa_IR", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#be185d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl" className={inter.variable}
    >
      <body className="min-h-full flex flex-col bg-linear-to-br from-[#f74697]/5 to-[#4097f2]/5">
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
