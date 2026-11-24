import type { Metadata, Viewport } from "next";
import { Archivo_Black, Source_Serif_4, DM_Sans } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  variable: "--font-archivo-black",
  display: "swap",
  weight: "400",
});

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif-4",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sharpboysplaybook.com"),
  title: {
    default: "SharpBoys Playbook — Think Sharp. Move Smart.",
    template: "%s | SharpBoys Playbook",
  },
  description: "An independent Kenyan-first digital knowledge publication covering AI, remote work, automation, digital skills, and practical online opportunities. Tested, dated, explained, and shared.",
  keywords: [
    "AI",
    "remote work",
    "automation",
    "digital skills",
    "Kenya",
    "online opportunities",
    "AI tools",
    "freelancing",
    "productivity",
  ],
  authors: [{ name: "SharpBoys Playbook" }],
  creator: "SharpBoys Playbook",
  publisher: "SharpBoys Playbook",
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
    url: "https://sharpboysplaybook.com",
    siteName: "SharpBoys Playbook",
    title: "SharpBoys Playbook — Think Sharp. Move Smart.",
    description: "An independent Kenyan-first digital knowledge publication covering AI, remote work, automation, digital skills, and practical online opportunities.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SharpBoys Playbook - Think Sharp. Move Smart.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SharpBoys Playbook",
    description: "Think Sharp. Move Smart. An independent Kenyan-first digital knowledge publication.",
    images: ["/og-image.jpg"],
    creator: "@sharpboysplaybook",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0F2A" },
  ],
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
      className={`${archivoBlack.variable} ${sourceSerif4.variable} ${dmSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}