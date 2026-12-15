import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/portfolio";
import { MotionProvider } from "@/components/MotionProvider";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const resolvedSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  process.env.URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(resolvedSiteUrl),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: [
    "Suhas C",
    "Full Stack Developer",
    "Freelance Developer",
    "AI ML Developer",
    "Salesforce Developer",
    "Java Programmer",
    "React Developer",
    "Next.js Portfolio",
    "Chennai Institute of Technology",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    locale: "en_US",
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
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#030712] text-slate-50 antialiased selection:bg-blue-500/30">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
