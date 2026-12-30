import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "DND Shield India — Stop Spam Calls, Activate TRAI DND & Report Fraud",
  description:
    "India's privacy-first on-device guardian against spam calls and telemarketing fraud. Activate TRAI DND (1909) from setup, file guided Sanchar Saathi reports, and keep all analysis on your phone.",
  applicationName: "DND Shield India",
  keywords: [
    "DND Shield India",
    "TRAI DND",
    "1909",
    "stop spam calls India",
    "Sanchar Saathi",
    "block promotional calls",
    "spam call blocker Android",
  ],
  openGraph: {
    title: "DND Shield India — Your phone stays quiet. We speak up when it matters.",
    description:
      "Privacy-first on-device protection against spam calls. Activate TRAI DND (1909) in one tap and file guided Sanchar Saathi reports.",
    type: "website",
    siteName: "DND Shield India",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "DND Shield India — Privacy-first spam & scam protection",
    description:
      "Activate TRAI DND (1909), report spam on Sanchar Saathi, and keep call analysis 100% on your phone.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2563eb",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-slate-50 text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
