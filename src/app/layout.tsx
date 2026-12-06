import type { Metadata, Viewport } from "next";
import { Noto_Sans } from "next/font/google";
import Link from "next/link";
import Disclaimer from "@/components/Disclaimer";
import HelpPanel from "@/components/HelpPanel";
import Nav from "@/components/Nav";
import UnofficialBanner from "@/components/UnofficialBanner";
import { calls, pathways, projects, schemes } from "@/lib/data";
import { REPO_URL, SITE_URL, formatDate } from "@/lib/labels";
import "./globals.css";

// Self-hosted Noto Sans, 2 weights + bold for headings, swap so text shows at once.
const noto = Noto_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap", variable: "--font-noto" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "SiliconSetu: India's chip ecosystem, in one place", template: "%s · SiliconSetu" },
  description:
    "An unofficial, open-source navigator for India's semiconductor ecosystem: fabs and packaging units on a map, government schemes in plain language, an eligibility checker and student pathways.",
  openGraph: { type: "website", siteName: "SiliconSetu" },
};

export const viewport: Viewport = { themeColor: "#4a2bc2" };

const lastReviewed = [...projects, ...schemes, ...pathways, ...calls].map((r) => r.last_checked).sort().at(-1) ?? null;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={noto.variable}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="bds-link sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[1200] focus:bg-surface focus:p-2">
          Skip to main content
        </a>
        <UnofficialBanner />
        <div className="sticky top-0 z-[1100]">
          <Nav />
        </div>
        <main id="main" className="bds-container w-full flex-1 py-8 sm:py-12">
          {children}
        </main>
        <div className="bds-container w-full pb-8">
          <HelpPanel />
        </div>
        <footer className="bds-footer">
          <div className="bds-container !px-0">
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/open-data">Open data</Link></li>
              <li><Link href="/numbers">Numbers that disagree</Link></li>
              <li><Link href="/students/colleges">Is my college in C2S?</Link></li>
              <li><a href="/feed.xml">RSS feed</a></li>
              <li><a href={REPO_URL} target="_blank" rel="noopener noreferrer">Contribute on GitHub</a></li>
            </ul>
            <Disclaimer />
            <p>Independent and open source · Data last reviewed {formatDate(lastReviewed)}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
