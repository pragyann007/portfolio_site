"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";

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
      className="border-b-2 border-[#141413] bg-[#F4F1EA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-11">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0">
          {/* Left Lead Column (Wide) */}
          <div className="lg:col-span-8 lg:pr-8 lg:border-r lg:border-[#141413]">
            <div
              data-lead-stagger
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#991B1B] font-semibold mb-3"
            >
              <span className="w-2 h-2 rounded-full bg-[#991B1B]" />
              <span>LEAD DISPATCH • BACKEND, AI &amp; FDE</span>
            </div>

            <h2
              data-lead-stagger
              className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-[#141413] leading-[1.08] mb-5"
            >
              Building Production Backends, AI Workflows &amp; Applied Systems
            </h2>

            <p
              data-lead-stagger
              className="text-base sm:text-[17px] text-[#3F3F3C] leading-relaxed mb-6 max-w-2xl"
            >
              Backend &amp; AI-focused engineer building high-throughput APIs,
              agentic/RAG workflows, real-time systems, and applied software.
              Focused on shipping working systems fast—from backend internals
              and data pipelines to applied AI and on-the-ground problem
              solving.
            </p>

            {/* Action Row */}
            <div
              data-lead-stagger
              className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#C9C4B8]"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider bg-[#141413] text-[#F4F1EA] hover:bg-[#991B1B] transition-colors editorial-focus"
              >
                <span>Read Project Dispatches</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://github.com/pragyann007"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono uppercase tracking-wider border border-[#141413] bg-[#ECE7DC] hover:bg-[#141413] hover:text-[#F4F1EA] text-[#141413] transition-colors editorial-focus"
              >
                <span>GitHub (@pragyann007)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://np.linkedin.com/in/pragyan-thapaliya-26480731b"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono uppercase tracking-wider border border-[#141413] bg-[#F4F1EA] hover:bg-[#141413] hover:text-[#F4F1EA] text-[#141413] transition-colors editorial-focus"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Side Column: Ruled Box — "At a Glance" */}
          <aside
            data-lead-stagger
            className="lg:col-span-4 lg:pl-8 flex flex-col justify-between"
          >
            <div className="border border-[#141413] bg-[#ECE7DC]/75 p-5 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2.5 mb-4 border-b border-[#141413]">
                  <span className="font-serif text-lg font-bold text-[#141413]">
                    At a Glance
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#991B1B] font-semibold">
                    BRIEFING
                  </span>
                </div>

                <div className="mb-5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#686762] mb-2.5">
                    Current Roles &amp; Builds
                  </div>
                  <ul className="space-y-3 text-sm text-[#141413]">
                    <li className="pb-2.5 border-b border-[#C9C4B8]">
                      <span className="text-[#3F3F3C]">Backend Role — </span>
                      <strong className="font-semibold">Cagtu (Nepal)</strong>
                    </li>
                    <li className="pb-2.5 border-b border-[#C9C4B8]">
                      <span className="text-[#3F3F3C]">Building — </span>
                      <a
                        href="https://flivix.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline decoration-[#991B1B]/60 hover:text-[#991B1B] inline-flex items-center gap-0.5"
                      >
                        <span>Flivix AI SaaS</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </li>
                    <li>
                      <span className="text-[#3F3F3C]">
                        NASA Space Apps Local Top 12 / Top 5 Judge Honourable
                        Mention —{" "}
                      </span>
                      <a
                        href="https://projectastra.earth/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline decoration-[#991B1B]/60 hover:text-[#991B1B] inline-flex items-center gap-0.5"
                      >
                        <span>Project Astra</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-[#141413]">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#686762] mb-1">
                  Education &amp; Age
                </div>
                <p className="text-xs sm:text-sm text-[#141413] leading-snug">
                  18 yrs old • B.Sc. CSIT 1st Sem at{" "}
                  <strong className="font-semibold">ASCOL</strong> • Class 12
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
