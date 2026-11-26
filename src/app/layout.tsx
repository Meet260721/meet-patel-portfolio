import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import { asset, siteUrl } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/RevealObserver";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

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
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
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
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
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
