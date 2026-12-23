import type { Metadata } from "next";
import { Noto_Sans_Thai, Inter, Fira_Code } from "next/font/google";
import { OG_IMAGE } from "@/lib/seo";
import LikeButton from "@/components/LikeButton";
import Navbar from "@/components/Navbar";
import Providers from "@/components/Providers";
import "./globals.css";

const thai = Noto_Sans_Thai({ subsets: ["thai", "latin"], weight: ["400", "500", "600"], variable: "--font-thai" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fira = Fira_Code({ subsets: ["latin"], variable: "--font-fira" });

const description = "ปฏิภาณ เรืองยงค์ — Frontend / Mobile / Full-Stack Developer · Next.js, React, Kotlin, Rust · ผลงานจริงทั้งงานบริษัท แอปบน Google Play และ open source · เปิดรับงานฟรีแลนซ์";

export const metadata: Metadata = {
  metadataBase: new URL("https://devpatipan.github.io/"),
  title: { default: "Patipan Rueangyong (ปฏิภาณ เรืองยงค์) — Frontend & Mobile Developer", template: "%s | Patipan.dev" },
  description,
  openGraph: { type: "website", locale: "th_TH", siteName: "Patipan.dev", description, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${thai.variable} ${inter.variable} ${fira.variable}`}>
      <body className="font-sans text-fg bg-page">
        <Providers>
          <Navbar />
          {children}
          <footer className="border-t border-fg/8 text-fg-3 py-8 text-sm flex flex-col items-center gap-4">
            <LikeButton />
            <span>&copy; {new Date().getFullYear()} Patipan Rueangyong · Built with Next.js + Tailwind</span>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
