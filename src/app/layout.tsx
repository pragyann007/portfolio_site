import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { ViewTransitions } from "next-view-transitions";
import NavBar from "@/components/custom/NavBar";
import Footer from "@/components/custom/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Pragyan Thapaliya — Backend & AI Engineer",
  description:
    "Software developer in Kathmandu, Nepal focused on production backends, AI agents/RAG, distributed & real-time systems, and shipping practical products from zero to production.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} bg-[#FBFBF9] text-[#111111] antialiased min-h-screen flex flex-col`}
      >
        <ViewTransitions>
          <NavBar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ViewTransitions>
      </body>
    </html>
  );
}
