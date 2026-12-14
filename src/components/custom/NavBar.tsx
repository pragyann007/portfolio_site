"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Menu, X } from "lucide-react";

const EMAIL = "pragyanthapaliya027@gmail.com";

const editionIndex = [
  { label: "FRONT PAGE", href: "/", external: false },
  { label: "EXPERIENCE", href: "/#experience", external: false },
  { label: "PROJECTS", href: "/#projects", external: false },
  { label: "CAPABILITIES", href: "/#skills", external: false },
  { label: "LEARNING", href: "/#learning", external: false },
  { label: "EXTRAS", href: "/#extras", external: false },
  { label: "LEETCODE & GITHUB ↗", href: "https://github.com/pragyann007", external: true },
];

export default function NavBar() {
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <header className="bg-[#F3EFE6] border-b border-[#121212]">
      {/* Top Folio Bar */}
      <div className="border-b border-[#C5BFB2] bg-[#EAE4D7]/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[10px] sm:text-[11px] font-mono text-[#3A3A38]">
          <span className="tracking-wider uppercase">
            VOL. IV • NO. 12 • KATHMANDU EDITION • DEC 2026
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              title="Copy email address"
              className="inline-flex items-center gap-1 hover:text-[#8F1D1D] transition-colors cursor-pointer editorial-focus rounded-sm"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-[#8F1D1D]" />
                  <span className="text-[#8F1D1D]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>{EMAIL}</span>
                </>
              )}
            </button>
            <span className="text-[#C5BFB2]">•</span>
            <a
              href="tel:+9779766525631"
              className="hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm"
            >
              +977-9766525631
            </a>
            <span className="text-[#C5BFB2] hidden sm:inline">•</span>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline font-semibold text-[#121212] hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm"
            >
              RESUME ↗
            </a>
          </div>
        </div>
      </div>

      {/* Newspaper Masthead */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-5 pb-4 text-center">
        <div className="flex items-center justify-between md:justify-center">
          <Link href="/" className="editorial-focus rounded-sm inline-block">
            <div className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#8F1D1D] font-semibold mb-1">
              KATHMANDU SYSTEMS CHRONICLE • PRAGYAN THAPALIYA
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-[#121212] leading-none">
              THE PRAGYAN DISPATCH
            </h1>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle edition index"
            aria-expanded={mobileOpen}
            className="md:hidden p-2 border border-[#121212] bg-[#EAE4D7] text-[#121212] editorial-focus"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Double-Ruled Quick-Jump Edition Index */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pb-2">
        <nav
          aria-label="Edition index"
          className="hidden md:flex items-center justify-center gap-6 py-2 border-t-2 border-b border-[#121212]"
        >
          {editionIndex.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] uppercase tracking-wider text-[#121212] hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm whitespace-nowrap"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-wider text-[#121212] hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm whitespace-nowrap"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile Edition Index Drawer */}
        {mobileOpen && (
          <nav className="md:hidden border-t-2 border-b border-[#121212] py-2.5 space-y-1.5 bg-[#EAE4D7]/70 px-3">
            {editionIndex.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="block font-mono text-xs uppercase tracking-wider text-[#121212] hover:text-[#8F1D1D] py-1.5 border-b border-[#C5BFB2] last:border-b-0"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block font-mono text-xs uppercase tracking-wider text-[#121212] hover:text-[#8F1D1D] py-1.5 border-b border-[#C5BFB2] last:border-b-0"
                >
                  {item.label}
                </Link>
              )
            )}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="block font-mono text-xs uppercase tracking-wider text-[#8F1D1D] font-semibold py-1.5"
            >
              RESUME ↗
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
