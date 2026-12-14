"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Mail, Phone } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-stagger]", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="border-b border-[#E4E2DC] bg-[#FBFBF9]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-14 sm:pt-16 sm:pb-20">
        {/* Eyebrow */}
        <div
          data-hero-stagger
          className="inline-flex items-center gap-2.5 font-mono text-xs text-[#52525B] tracking-wide mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#15803D] opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#15803D]" />
          </span>
          <span>Kathmandu, Nepal • Backend, AI &amp; Systems</span>
        </div>

        {/* Headline */}
        <h1
          data-hero-stagger
          className="text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-[-0.03em] text-[#111111] leading-[1.08] max-w-4xl mb-6"
        >
          I build{" "}
          <span className="font-serif italic font-normal text-[#111111]">
            production backends
          </span>
          , AI workflows, and real-time systems—fast.
        </h1>

        {/* Concise 2-line intro */}
        <p
          data-hero-stagger
          className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-2xl mb-8"
        >
          Software developer focused on backend engineering, AI agents/RAG,
          distributed/real-time systems, and shipping practical products from
          zero to production.
        </p>

        {/* Primary CTAs & Direct Contact */}
        <div
          data-hero-stagger
          className="flex flex-wrap items-center gap-3 mb-7"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#111111] text-[#FBFBF9] hover:bg-[#15803D] transition-colors rounded-sm editorial-focus"
          >
            <span>Explore Projects</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <a
            href="https://github.com/pragyann007"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-mono bg-[#F6F5F0] hover:bg-[#EFECE4] border border-[#E4E2DC] text-[#111111] transition-colors rounded-sm editorial-focus"
          >
            <span>GitHub (pragyann007)</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#52525B]" />
          </a>

          <a
            href="https://np.linkedin.com/in/pragyan-thapaliya-26480731b"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-mono bg-[#F6F5F0] hover:bg-[#EFECE4] border border-[#E4E2DC] text-[#111111] transition-colors rounded-sm editorial-focus"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#52525B]" />
          </a>
        </div>

        {/* Direct Dossier Contact Strip */}
        <div
          data-hero-stagger
          className="pt-5 border-t border-[#E4E2DC] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#52525B]"
        >
          <a
            href="tel:+9779766525631"
            className="inline-flex items-center gap-1.5 hover:text-[#15803D] transition-colors editorial-focus rounded-sm"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>+977-9766525631</span>
          </a>
          <a
            href="mailto:pragyanthapaliya027@gmail.com"
            className="inline-flex items-center gap-1.5 hover:text-[#15803D] transition-colors editorial-focus rounded-sm"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>pragyanthapaliya027@gmail.com</span>
          </a>
        </div>
      </div>
    </section>
  );
}
