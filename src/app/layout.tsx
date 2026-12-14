import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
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

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "The Pragyan Dispatch — Kathmandu Systems Chronicle | Backend & AI",
  description:
    "Physical broadsheet engineering dossier of Pragyan Thapaliya: production backends, AI agents & RAG, real-time systems, Rust, and applied FDE builds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} bg-[#F3EFE6] text-[#121212] newsprint-grain antialiased min-h-screen flex flex-col`}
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
