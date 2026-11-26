import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { profile } from "@/data/profile";
import { asset, siteUrl } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/RevealObserver";
import "./globals.css";

// Body: Geist · Headings: Space Grotesk · Labels/badges: JetBrains Mono (all self-hosted by next/font)
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  preload: false, // only used for small labels; don't compete with LCP
});

// Built from app/og-image.png/route.tsx. Absolute URL: siteUrl already includes any base path.
const ogImage = `${siteUrl}/og-image.png`;
const ogAlt = `${profile.name} — ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: profile.seo.title,
  description: profile.seo.description,
  keywords: profile.seo.keywords,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    type: "profile",
    url: `${siteUrl}/`,
    siteName: profile.name,
    title: profile.seo.title,
    description: profile.seo.description,
    locale: "en_US",
    images: [{ url: ogImage, width: 1200, height: 630, alt: ogAlt, type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: profile.seo.title,
    description: profile.seo.description,
    images: [{ url: ogImage, alt: ogAlt }],
  },
  icons: {
    icon: [{ url: asset("/favicon.png"), type: "image/png", sizes: "64x64" }],
    apple: [{ url: asset("/apple-touch-icon.png"), sizes: "180x180" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#070b14" },
  ],
};

/**
 * Runs before first paint: marks JS as available (enables reveal animations)
 * and applies the saved theme, or the OS preference, to avoid a flash.
 */
const themeScript = `(function(){var d=document.documentElement;d.classList.add("js");try{var m=window.matchMedia("(prefers-color-scheme: dark)");var t=localStorage.getItem("theme");d.setAttribute("data-theme",t||(m.matches?"dark":"light"));m.addEventListener("change",function(e){if(!localStorage.getItem("theme"))d.setAttribute("data-theme",e.matches?"dark":"light")})}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
