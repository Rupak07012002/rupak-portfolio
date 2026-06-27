import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE_URL = "https://rupak-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Rupak Narayana Sohan — Data Scientist & AI Engineer",
  description:
    "Data Scientist and AI/Analytics professional. MS in Business Analytics & AI (Summa Cum Laude) at UT Dallas. Turning complex data into business decisions — machine learning, deep learning, data engineering, and published research.",
  keywords: [
    "Rupak Narayana Sohan",
    "Data Scientist",
    "Machine Learning Engineer",
    "AI Engineer",
    "Data Engineer",
    "Business Analytics",
    "Deep Learning",
    "Computer Vision",
    "Portfolio",
  ],
  authors: [{ name: "Rupak Narayana Sohan" }],
  openGraph: {
    title: "Rupak Narayana Sohan — Data Scientist & AI Engineer",
    description:
      "Turning complex data into business decisions. ML, deep learning, data engineering & published research.",
    type: "website",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Rupak Narayana Sohan — Data Scientist & AI Engineer",
    description:
      "Turning complex data into business decisions. ML, deep learning, data engineering & published research.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="grain">{children}</body>
    </html>
  );
}
