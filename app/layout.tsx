import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Borel } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

// Bubbly, rounded display font used only for the Hero greeting animation.
const bubblyFont = Borel({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bubbly",
});

export const metadata: Metadata = {
  title: "Syeda Munama Hassan — Software Engineer",
  description:
    "Final-year Computer Systems Engineering student building full-stack web apps and exploring Agentic AI. Node.js, MySQL, Python.",
  openGraph: {
    title: "Syeda Munama Hassan — Software Engineer",
    description:
      "Final-year Computer Systems Engineering student building full-stack web apps and exploring Agentic AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} ${bubblyFont.variable}`}
    >
      <body className="font-body bg-bg text-ink antialiased">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}