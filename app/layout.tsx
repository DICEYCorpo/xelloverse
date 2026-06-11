import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Tanzir — AI Engineer | xelloverse",
  description:
    "AI engineer building agents, RAG pipelines, and automation systems that work in production. 80+ projects delivered, top-rated on Upwork.",
  keywords: [
    "AI Engineer",
    "LangChain",
    "LangGraph",
    "RAG",
    "Multi-agent systems",
    "Automation",
    "Sydney",
  ],
  openGraph: {
    title: "Tanzir — AI Engineer | xelloverse",
    description:
      "AI engineer building agents, RAG pipelines, and automation systems that work in production. Interview my AI twin — see if I'm the right fit.",
    type: "website",
    images: [{ url: "/hero.jpeg", width: 1200, height: 630, alt: "Tanzir — AI Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanzir — AI Engineer | xelloverse",
    description:
      "AI engineer building agents, RAG pipelines, and automation systems that work in production.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
