import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4E2DC] bg-[#F6F5F0]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
            <span className="text-xs font-mono text-[#111111]">
              Pragyan Thapaliya — Kathmandu, Nepal
            </span>
          </div>
          <p className="text-xs font-mono text-[#52525B]">
            © {year} • Backend, AI &amp; Real-Time Systems
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#52525B]">
          <a
            href="mailto:pragyanthapaliya027@gmail.com"
            className="hover:text-[#15803D] transition-colors editorial-focus rounded-sm"
          >
            pragyanthapaliya027@gmail.com
          </a>
          <a
            href="tel:+9779766525631"
            className="hover:text-[#15803D] transition-colors editorial-focus rounded-sm"
          >
            +977-9766525631
          </a>
          <a
            href="https://github.com/pragyann007"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 hover:text-[#111111] transition-colors editorial-focus rounded-sm"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href="https://np.linkedin.com/in/pragyan-thapaliya-26480731b"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 hover:text-[#111111] transition-colors editorial-focus rounded-sm"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href="https://flivix.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 hover:text-[#111111] transition-colors editorial-focus rounded-sm"
          >
            <span>Flivix</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
