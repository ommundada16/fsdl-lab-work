import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Om Mundada — AI/ML & Full-Stack Developer",
  description:
    "Final-year B.Tech Computer Engineering student at PCCOE, Pune. Building AI-powered applications, RAG systems, and full-stack products. Open to roles in AI/ML and full-stack engineering.",
  keywords: [
    "Om Mundada",
    "AI/ML developer",
    "full-stack developer",
    "RAG",
    "LLM",
    "Next.js",
    "Python",
    "React",
    "PCCOE Pune",
  ],
  authors: [{ name: "Om Mundada" }],
  creator: "Om Mundada",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ommundada.dev",
    title: "Om Mundada — AI/ML & Full-Stack Developer",
    description:
      "Final-year B.Tech Computer Engineering student building AI-powered applications, RAG systems, and full-stack products.",
    siteName: "Om Mundada Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Om Mundada — AI/ML & Full-Stack Developer",
    description:
      "Final-year B.Tech Computer Engineering student building AI-powered applications, RAG systems, and full-stack products.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`light ${inter.variable} ${outfit.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="font-sans bg-slate-50 text-slate-900" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
