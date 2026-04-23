import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stroved — The Premium Focus Timer",
  description:
    "A minimalist focus timer crafted for deep work. Beautiful sessions, ambient sound, and quiet progress — on iPhone, iPad, and Mac.",
  openGraph: {
    title: "Stroved — The Premium Focus Timer",
    description:
      "A minimalist focus timer crafted for deep work. Beautiful sessions, ambient sound, and quiet progress.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body className="grain bg-cream-50 text-ink-900 antialiased">
        {children}
      </body>
    </html>
  );
}
