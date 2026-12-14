"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-lead-stagger]", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-b-2 border-[#121212] bg-[#F3EFE6]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0">
          {/* Lead Story (8 cols) */}
          <div className="lg:col-span-8 lg:pr-8 lg:border-r lg:border-[#121212]">
            <div
              data-lead-stagger
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8F1D1D] font-semibold mb-3"
            >
              <span className="w-2 h-2 rounded-full bg-[#8F1D1D]" />
              <span>FRONT PAGE DISPATCH • BACKEND, AI &amp; FDE</span>
            </div>

            <h2
              data-lead-stagger
              className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-[#121212] leading-[1.07] mb-5"
            >
              Shipping Production Backends, AI Systems &amp; Applied Software
            </h2>

            <p
              data-lead-stagger
              className="text-base sm:text-[17px] text-[#3A3A38] leading-relaxed mb-6 max-w-2xl first-letter:float-left first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.82] first-letter:mr-2.5 first-letter:mt-1 first-letter:text-[#121212]"
            >
              Backend and AI-focused engineer building reliable APIs, RAG &amp;
              agentic workflows, real-time systems, and end-to-end products.
              Built for high-ownership execution—from backend internals and data
              pipelines to applied AI and hands-on problem solving.
            </p>

            {/* Broadsheet Action & Wire Links */}
            <div
              data-lead-stagger
              className="pt-4 border-t border-[#C5BFB2] flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs"
            >
              <a
                href="https://github.com/pragyann007"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#121212] hover:text-[#8F1D1D] underline decoration-[#121212]/40 underline-offset-4 transition-colors editorial-focus rounded-sm"
              >
                <span>GitHub (@pragyann007)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-[#C5BFB2]">·</span>
              <a
                href="https://leetcode.com/u/pragyann007/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#121212] hover:text-[#8F1D1D] underline decoration-[#121212]/40 underline-offset-4 transition-colors editorial-focus rounded-sm"
              >
                <span>LeetCode (125+ Qs)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-[#C5BFB2]">·</span>
              <a
                href="https://np.linkedin.com/in/pragyan-thapaliya-26480731b"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#121212] hover:text-[#8F1D1D] underline decoration-[#121212]/40 underline-offset-4 transition-colors editorial-focus rounded-sm"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-[#C5BFB2]">·</span>
              <a
                href="mailto:pragyanthapaliya027@gmail.com"
                className="text-[#3A3A38] hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm"
              >
                pragyanthapaliya027@gmail.com
              </a>
              <span className="text-[#C5BFB2]">·</span>
              <a
                href="tel:+9779766525631"
                className="text-[#3A3A38] hover:text-[#8F1D1D] transition-colors editorial-focus rounded-sm"
              >
                +977-9766525631
              </a>
            </div>
          </div>

          {/* Right Column Box: IN BRIEF — CURRENT DESK (4 cols) */}
          <aside
            data-lead-stagger
            className="lg:col-span-4 lg:pl-8 flex flex-col justify-between"
          >
            <div className="border-2 border-[#121212] bg-[#EAE4D7] p-5 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2.5 mb-4 border-b border-[#121212]">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#121212]">
                    IN BRIEF — CURRENT DESK
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#8F1D1D] font-semibold">
                    BULLETIN
                  </span>
                </div>

                <ul className="space-y-3 text-sm text-[#121212] mb-5">
                  <li className="pb-2.5 border-b border-[#C5BFB2]">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#63625D] block mb-0.5">
                      Current Backend Role
                    </span>
                    <strong className="font-semibold">Cagtu (Nepal)</strong>
                  </li>

                  <li className="pb-2.5 border-b border-[#C5BFB2]">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#63625D] block mb-0.5">
                      Building Now
                    </span>
                    <a
                      href="https://flivix.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-[#8F1D1D]/60 hover:text-[#8F1D1D] inline-flex items-center gap-0.5"
                    >
                      <span>Flivix AI SaaS</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </li>

                  <li>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#63625D] block mb-0.5">
                      NASA Space Apps (Local)
                    </span>
                    <span className="text-[#3A3A38] text-[13px] leading-snug block">
                      Top 12 overall; Top 5 among top 4 selected teams with
                      Judge Honourable Mention —{" "}
                      <a
                        href="https://projectastra.earth/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#121212] underline decoration-[#8F1D1D]/60 hover:text-[#8F1D1D] inline-flex items-center gap-0.5"
                      >
                        <span>Project Astra</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-3 border-t border-[#121212]">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#63625D] block mb-1">
                  Profile
                </span>
                <p className="text-xs sm:text-[13px] text-[#121212] leading-snug">
                  Age 18 · B.Sc. CSIT 1st Sem at{" "}
                  <strong className="font-semibold">ASCOL</strong> · Class 12
                  Science (<strong className="font-mono">3.92 GPA</strong>)
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
