import type { Metadata } from "next";
import "./globals.css";
import { SITE } from "../lib/url-registry";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.origin),
  title: { default: `Attract Birds to Your Backyard | ${SITE.brand}`, template: `%s | ${SITE.brand}` },
  description: "Find the right native plants, food, feeders, and shelter to attract birds where you live.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg", apple: "/logo.png" },
  openGraph: { type: "website", siteName: SITE.brand, title: "Bring more birds to your backyard", description: "Local, practical guidance for building a backyard birds will return to.", images: [{ url: "/og.png", width: 1200, height: 630, alt: `${SITE.brand} — Bring more birds to your backyard` }] },
  twitter: { card: "summary_large_image", title: "Bring more birds to your backyard", description: "Local, practical guidance for building a backyard birds will return to.", images: ["/og.png"] },
  other: { "saashub-verification": "w9f33jre8m5l" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head>
        <script defer src="https://stats.anysites.app/script.js" data-website-id="560545cd-566c-40b2-bc82-faea43c6cb2a" />
      </head>
      <body>{children}</body></html>;
}
