import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const mono = localFont({
  src: "./fonts/JetBrainsMono-variable.ttf",
  weight: "100 800",
  variable: "--font-mono",
  display: "swap",
});

const typewriter = localFont({
  src: "./fonts/SpecialElite-Regular.ttf",
  weight: "400",
  variable: "--font-typewriter",
  display: "swap",
  preload: false,
});

// Space Grotesk is the opening's title font (so it loads early); Fraunces (italic) for the experience title.
const grotesk = localFont({
  src: "./fonts/SpaceGrotesk-variable.ttf",
  weight: "300 700",
  variable: "--font-grotesk",
  display: "swap",
});

const serif = localFont({
  src: [
    { path: "./fonts/Fraunces-normal-600.ttf", weight: "600", style: "normal" },
    { path: "./fonts/Fraunces-italic-400.ttf", weight: "400", style: "italic" },
    { path: "./fonts/Fraunces-italic-600.ttf", weight: "600", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Hew Jia Jing — Portfolio",
  description:
    "Computer Science Fresh Graduate from Monash University",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${mono.variable} ${typewriter.variable} ${grotesk.variable} ${serif.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
