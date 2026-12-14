"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Menu, X } from "lucide-react";

const EMAIL = "pragyanthapaliya027@gmail.com";

const navItems = [
  { label: "Experience", href: "/#experience", external: false },
  { label: "Projects", href: "/#projects", external: false },
  { label: "Skills", href: "/#skills", external: false },
  { label: "GitHub ↗", href: "https://github.com/pragyann007", external: true },
  { label: "Resume ↗", href: "/resume.pdf", external: true },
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
    <header className="sticky top-0 z-50 bg-[#FBFBF9]/95 backdrop-blur-sm border-b border-[#E4E2DC]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        {/* Left: Identity */}
        <Link
          href="/"
          className="flex items-baseline gap-2.5 group editorial-focus rounded-sm"
        >
          <span className="font-semibold tracking-tight text-[#111111] text-[15px] whitespace-nowrap">
            Pragyan Thapaliya
          </span>
          <span className="hidden sm:inline-block font-mono text-xs text-[#52525B] border-l border-[#E4E2DC] pl-2.5 whitespace-nowrap">
            Backend &amp; AI Engineer
          </span>
        </Link>

        {/* Right: Desktop Navigation + Email Copy */}
        <nav className="hidden md:flex items-center gap-5">
          {navItems.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-[#52525B] hover:text-[#111111] transition-colors editorial-focus rounded-sm whitespace-nowrap"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="text-xs font-mono text-[#52525B] hover:text-[#111111] transition-colors editorial-focus rounded-sm whitespace-nowrap"
              >
                {item.label}
              </Link>
            )
          )}

          <button
            type="button"
            onClick={handleCopyEmail}
            title="Copy email address"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono bg-[#F6F5F0] hover:bg-[#EFECE4] border border-[#E4E2DC] text-[#111111] rounded-sm transition-colors cursor-pointer editorial-focus whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-[#15803D]" />
                <span className="text-[#15803D]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-[#52525B]" />
                <span>{EMAIL}</span>
              </>
            )}
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="md:hidden p-1.5 text-[#111111] border border-[#E4E2DC] rounded-sm bg-[#F6F5F0] editorial-focus"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4E2DC] bg-[#FBFBF9] px-5 py-4 space-y-3">
          <div className="font-mono text-[11px] text-[#52525B] uppercase tracking-wider">
            Backend &amp; AI Engineer
          </div>
          <div className="flex flex-col gap-2.5">
            {navItems.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-mono text-[#111111] hover:text-[#15803D] py-1 border-b border-[#E4E2DC]/60"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-mono text-[#111111] hover:text-[#15803D] py-1 border-b border-[#E4E2DC]/60"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="w-full inline-flex items-center justify-between px-3 py-2 text-xs font-mono bg-[#F6F5F0] border border-[#E4E2DC] text-[#111111] rounded-sm"
          >
            <span>{copied ? "Copied to clipboard" : EMAIL}</span>
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#15803D]" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#52525B]" />
            )}
          </button>
        </div>
      )}
    </header>
  );
}
