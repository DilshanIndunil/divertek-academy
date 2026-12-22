import type { Metadata } from "next";
import React from "react";
import { Albert_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/site";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  BackToTop,
  GlobalMotionEngine,
  ScrollProgressBar,
  SmoothScrollEngine,
} from "@/components/SeraiaMotion";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-albert-sans",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: `${BRAND.name} Academy | Cybersecurity Training & IT Careers`,
  description:
    "Divertek Academy offers hands-on IT & cybersecurity training in Ottawa. Learn ethical hacking, penetration testing, and prepare for Cisco and CompTIA certifications with bilingual career guidance.",
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('divertek-theme');
    var dark = saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var root = document.documentElement;
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (dark) { root.classList.add('dark'); }
    else { root.classList.remove('dark'); }
    var isHome = window.location.pathname === '/';
    var y = window.scrollY || 0;
    root.setAttribute('data-nav', y <= 8 ? (isHome ? 'hero' : 'top') : 'solid');
    root.setAttribute('data-nav-hidden', 'false');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${albertSans.variable} ${cormorantGaramond.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=sentient@400,401,500,501&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <SmoothScrollEngine />
          <GlobalMotionEngine />
          <ScrollProgressBar />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
