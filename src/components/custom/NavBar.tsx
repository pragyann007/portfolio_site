"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Menu, X } from "lucide-react";

const EMAIL = "pragyanthapaliya027@gmail.com";

const navItems = [
  { label: "Front Page", href: "/", external: false },
  { label: "Experience", href: "/#experience", external: false },
  { label: "Projects", href: "/#projects", external: false },
  { label: "Capabilities", href: "/#skills", external: false },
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
    <header className="bg-[#F4F1EA] border-b border-[#141413]">
      {/* Top Dateline Strip */}
      <div className="border-b border-[#C9C4B8] bg-[#ECE7DC]/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] font-mono text-[#3F3F3C]">
          <span className="tracking-wide uppercase">
            VOL. 2026 • KATHMANDU, NEPAL • BACKEND, AI &amp; SYSTEMS EDITION
          </span>
          <span className="hidden lg:inline font-semibold text-[#141413] tracking-widest uppercase">
            PRAGYAN THAPALIYA
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              title="Copy email address"
              className="inline-flex items-center gap-1 hover:text-[#991B1B] transition-colors cursor-pointer editorial-focus rounded-sm"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-[#991B1B]" />
                  <span className="text-[#991B1B]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>{EMAIL}</span>
                </>
              )}
            </button>
            <span className="text-[#C9C4B8]">•</span>
            <a
              href="tel:+9779766525631"
              className="hover:text-[#991B1B] transition-colors editorial-focus rounded-sm"
            >
              +977-9766525631
            </a>
          </div>
        </div>
      </div>

      {/* Newspaper Masthead */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-5 pb-4 text-center relative">
        <div className="flex items-center justify-between md:justify-center">
          <Link href="/" className="editorial-focus rounded-sm inline-block">
            <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#991B1B] mb-1">
              PRAGYAN THAPALIYA — SYSTEMS &amp; AI DISPATCH
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-[#141413] leading-none">
              THE ENGINEERING CHRONICLE
            </h1>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden p-2 border border-[#141413] bg-[#ECE7DC] text-[#141413] editorial-focus"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Double-Ruled Navigation Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pb-2">
        <nav
          aria-label="Primary broadsheet sections"
          className="hidden md:flex items-center justify-center gap-7 py-2 border-y-2 border-[#141413]"
        >
          {navItems.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-wider text-[#141413] hover:text-[#991B1B] transition-colors editorial-focus rounded-sm"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="font-mono text-xs uppercase tracking-wider text-[#141413] hover:text-[#991B1B] transition-colors editorial-focus rounded-sm"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <nav className="md:hidden border-y-2 border-[#141413] py-3 space-y-2 bg-[#ECE7DC]/60 px-3">
            {navItems.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="block font-mono text-xs uppercase tracking-wider text-[#141413] hover:text-[#991B1B] py-1.5 border-b border-[#C9C4B8] last:border-b-0"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block font-mono text-xs uppercase tracking-wider text-[#141413] hover:text-[#991B1B] py-1.5 border-b border-[#C9C4B8] last:border-b-0"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
