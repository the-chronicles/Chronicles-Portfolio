import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "lenis/dist/lenis.css";
import "./globals.css";
import { site } from "@/data/content";

const description =
  "Oluwaseun Akeredolu (Chronicles): frontend and mobile engineer building React, Next.js and React Native products, from first screen to the App Store.";

export const metadata: Metadata = {
  title: `${site.brand} — ${site.name}, frontend & mobile engineer`,
  description,
  openGraph: {
    type: "website",
    title: `${site.brand} — ${site.name}`,
    description,
  },
  twitter: { card: "summary_large_image", title: `${site.brand} — ${site.name}`, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f4f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0d" },
  ],
};

// Runs before first paint: marks JS as available and restores the saved theme and accent.
const bootScript = `(function(){var r=document.documentElement;r.classList.add('js');try{var t=localStorage.getItem('ch-theme');if(t)r.dataset.theme=t;var a=['#2f5bff','#ff4f1f','#0f9d6b','#d6336c'][+localStorage.getItem('ch-accent')||0];if(a)r.style.setProperty('--accent',a)}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
