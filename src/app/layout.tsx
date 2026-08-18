import type { Metadata } from "next";
import { Inter, Newsreader, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono-data",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.taperead.academy"),
  title: {
    default: "Taperead Academy — Professional Financial Markets Education",
    template: "%s | Taperead Academy",
  },
  description:
    "Structured, practitioner-led education for professionals building the knowledge and confidence to move into financial markets.",
  openGraph: {
    title: "Taperead Academy — Professional Financial Markets Education",
    description:
      "Structured, practitioner-led education for professionals building the knowledge and confidence to move into financial markets.",
    siteName: "Taperead Academy",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-cream text-navy antialiased">
        {children}
      </body>
    </html>
  );
}
