import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tanzir | xelloverse — AI Engineer",
  description:
    "AI automation engineer. 80+ projects, $70K+ Upwork revenue, top-rated. Building multi-agent systems, RAG pipelines, and full-stack AI products.",
  openGraph: {
    title: "Tanzir | xelloverse — AI Engineer",
    description: "AI automation engineer. Interview me, see if I'm the right fit.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
