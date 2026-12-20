import { SiteNav } from "@/components/SiteNav";
import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://mahasahay.vercel.app"),
  title: {
    default: "BharatSahay — 5,680+ Indian Government Schemes Portal",
    template: "%s | BharatSahay",
  },
  description:
    "Search and discover 5,680+ Central and State Government of India schemes across agriculture, education, startups, MSME, health, housing, banking, women welfare, and skills in 12 Indian languages.",
  keywords: [
    "BharatSahay",
    "Government schemes India",
    "Central government schemes",
    "State government schemes",
    "myScheme alternative",
    "PM Kisan",
    "PMAY",
    "scholarships India",
    "MSME schemes",
    "sarkari yojana",
  ],
  alternates: {
    canonical: "https://mahasahay.vercel.app",
  },
  openGraph: {
    title: "BharatSahay — National Government Schemes Discovery Portal",
    description:
      "Browse 5,680+ verified Central & State Government schemes in 12 Indian languages with direct official portal links.",
    url: "https://mahasahay.vercel.app",
    siteName: "BharatSahay",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BharatSahay — 5,680+ Indian Government Schemes",
    description:
      "Discover Central & State Government of India schemes with direct official portal links.",
  },
  verification: {
    google: "XtRD5fTM6EUTwyW6eGhQZJXrtOPBAUXvyDnlxzLIaaI",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="mx-auto max-w-5xl px-4 py-8"><SiteNav />
        {children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
