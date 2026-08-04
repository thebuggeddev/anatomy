import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
});

const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 675,
  alt: "An anatomical heart specimen floating above a plinth, beside the Anatomy Atelier wordmark",
};

/**
 * Absolute URLs for og:image and friends. Resolved per host so a preview
 * deployment does not advertise another origin's assets:
 *   1. NEXT_PUBLIC_SITE_URL — explicit override, wins everywhere
 *   2. VERCEL_PROJECT_PRODUCTION_URL — the project's stable production domain
 *   3. the original Cloudflare/OpenAI host
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://anatomy-atelier.openai.site");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Anatomy Atelier — Learn anatomy like an artist",
  description:
    "Explore medically detailed 3D organs — heart, brain, lungs, liver, kidneys, eye, intestine, pancreas, and skin — through an elegant, interactive anatomy atelier.",
  applicationName: "Anatomy Atelier",
  keywords: ["anatomy", "3D anatomy", "human body", "medical education", "interactive learning", "organs"],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.svg",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  openGraph: {
    type: "website",
    siteName: "Anatomy Atelier",
    title: "Anatomy Atelier — Learn anatomy like an artist",
    description: "Learn anatomy like an artist through immersive, medically detailed 3D specimens.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anatomy Atelier — Learn anatomy like an artist",
    description: "Learn anatomy like an artist through immersive, medically detailed 3D specimens.",
    images: [OG_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f0e7",
};

/**
 * Applies the persisted language to <html lang/dir> before first paint, so an
 * Arabic reader never sees a left-to-right flash on load. The provider takes
 * over once React hydrates. Kept in sync with LOCALE_STORAGE_KEY / RTL_LOCALES.
 */
const LOCALE_BOOTSTRAP = `(function(){try{var l=localStorage.getItem("anatomy-locale");if(l&&["en","ar","de","fr","it"].indexOf(l)>-1){document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LOCALE_BOOTSTRAP }} />
      </head>
      <body
        className={`${sans.variable} ${serif.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
