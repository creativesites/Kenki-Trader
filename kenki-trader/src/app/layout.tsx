import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/lib/constants";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { AnalyticsTracker } from "@/components/analytics/AnalyticsTracker";
import { KenkiChat } from "@/components/chat/KenkiChat";
import { AdminPageGuard } from "@/components/layout/AdminPageGuard";
import { VisitorTracker } from "@/components/analytics/VisitorTracker";
import { NuqsAdapter } from "nuqs/adapters/next/app";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700", "800", "900"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kenkitrader.com"),
  title: {
    default: `${COMPANY.name} | ${COMPANY.tagline}`,
    template: `%s | ${COMPANY.name}`,
  },
  description: COMPANY.description,
  keywords: [
    "construction machinery Japan",
    "used excavators export",
    "heavy equipment Japan",
    "Komatsu used machinery",
    "Caterpillar Japan export",
    "Hitachi excavator",
    "Japanese construction equipment",
    "bulldozers for sale",
    "wheel loaders Japan",
    "crane export Japan",
  ],
  authors: [{ name: COMPANY.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: COMPANY.name,
    title: `${COMPANY.name} | ${COMPANY.tagline}`,
    description: COMPANY.description,
  },
  twitter: {
    card: "summary_large_image",
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased">
        {/* Skip link — WCAG 2.1 SC 2.4.1 (Bypass Blocks) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[400] focus:rounded-md focus:bg-amber-500 focus:px-4 focus:py-2 focus:text-navy-950 focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>

        <NuqsAdapter>
          <AdminPageGuard>
            <Header />
          </AdminPageGuard>

          <main id="main-content">
            {children}
          </main>

          <AdminPageGuard>
            <Footer />
          </AdminPageGuard>
        </NuqsAdapter>

        {/* Floating elements — hidden on admin */}
        <AdminPageGuard>
          {/* <WhatsAppButton /> */}
          <KenkiChat />
        </AdminPageGuard>

        {/* Analytics — always active */}
        <Suspense fallback={null}>
          <AnalyticsTracker />
          <VisitorTracker />
        </Suspense>
      </body>
    </html>
  );
}
