import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-[#121212] bg-[#EAE4D7]/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="font-serif text-base font-bold text-[#121212]">
            The Pragyan Dispatch · Kathmandu Systems Chronicle
          </div>
          <p className="font-mono text-[11px] text-[#63625D]">
            © {year} Pragyan Thapaliya • Kathmandu, Nepal • Backend, AI &amp;
            Applied Systems
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-[#3A3A38]">
          <a
            href="mailto:pragyanthapaliya027@gmail.com"
            className="hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm"
          >
            pragyanthapaliya027@gmail.com
          </a>
          <a
            href="tel:+9779766525631"
            className="hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm"
          >
            +977-9766525631
          </a>
          <a
            href="https://gooflow.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm"
          >
            <span>GoFlow</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href="https://projectastra.earth/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm"
          >
            <span>Project Astra</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href="https://flivix.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm"
          >
            <span>Flivix</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href="https://leetcode.com/u/pragyann007/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm"
          >
            <span>LeetCode</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href="https://github.com/pragyann007"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href="https://np.linkedin.com/in/pragyan-thapaliya-26480731b"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
