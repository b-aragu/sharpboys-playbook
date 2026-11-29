import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Source_Serif_4, Figtree } from "next/font/google";
import ScrollToTop from "@/components/layout/ScrollToTop";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-figtree",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sharpboysplaybook.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sharp Boys Playbook",
    template: "%s | Sharp Boys Playbook",
  },
  description:
    "A written record of what actually works in AI, remote work, and automation for Kenyans. Tried, dated, and kept here for anyone to read.",
  authors: [{ name: "Sharp Boys Playbook", url: `${siteUrl}/about` }],
  creator: "Sharp Boys Playbook",
  publisher: "Sharp Boys Playbook",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteUrl,
    siteName: "Sharp Boys Playbook",
    title: "Sharp Boys Playbook",
    description:
      "A written record of what actually works in AI, remote work, and automation for Kenyans.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Sharp Boys Playbook — Field notes on modern work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sharp Boys Playbook",
    description:
      "A written record of what actually works in AI, remote work, and automation for Kenyans.",
    images: ["/opengraph-image"],
    creator: "@sharpboysplaybook",
  },
  alternates: {
    types: {
      "application/rss+xml": `${siteUrl}/feed.xml`,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#F6EEE2",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-KE"
      className={`${sourceSerif.variable} ${figtree.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="min-h-dvh flex flex-col bg-paper text-ink font-sans">
        <Suspense fallback={null}>
          <ScrollToTop />
        </Suspense>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
