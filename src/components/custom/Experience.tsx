"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ExperienceEntry {
  role: string;
  organization: string;
  timeframe: string;
  current?: boolean;
  link?: { label: string; href: string };
  bullets: string[];
}

const experienceEntries: ExperienceEntry[] = [
  {
    role: "Backend Developer",
    organization: "Cagtu (Nepal)",
    timeframe: "Current",
    current: true,
    bullets: [
      "Building backend services, APIs, reporting/analytics, caching, and database optimizations.",
    ],
  },
  {
    role: "Builder",
    organization: "Flivix AI SaaS",
    timeframe: "Current",
    current: true,
    link: { label: "flivix.vercel.app", href: "https://flivix.vercel.app/" },
    bullets: [
      "Building an AI SaaS product (flivix.vercel.app) with practical AI workflows and full-stack architecture.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    organization: "Scodus (On-Site)",
    timeframe: "1.5 Months",
    bullets: [
      "Built internal automation tools for Finora Restaurant and Finora Finance, including AI-powered menu extraction, finance data extraction, and automated document workflows.",
      "Handled on-site POS setup, printer configuration, and operational troubleshooting across software and hardware.",
    ],
  },
  {
    role: "Freelance Full Stack Developer",
    organization: "Remote Client Work",
    timeframe: "2024–Present",
    bullets: [
      "Built and shipped full-stack web apps, authentication flows, database schemas, and APIs for clients.",
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-exp-col]", {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-b-2 border-[#121212] bg-[#F3EFE6]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-6 border-b-2 border-[#121212]">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#8F1D1D] font-semibold">
              SECTION I
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]">
              Experience Ledger
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#63625D]">
            Production • Applied AI • On-Site FDE
          </span>
        </div>

        {/* 2-Column Broadsheet Ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#121212]">
          {experienceEntries.map((item) => (
            <article
              key={`${item.organization}-${item.role}`}
              data-exp-col
              className="p-5 sm:p-6 border-r border-b border-[#121212] bg-[#F3EFE6] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-[#C5BFB2]">
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      item.current
                        ? "text-[#8F1D1D] font-semibold"
                        : "text-[#63625D]"
                    }`}
                  >
                    {item.current ? "● CURRENT" : item.timeframe}
                  </span>
                  {item.current && (
                    <span className="font-mono text-[11px] text-[#63625D]">
                      {item.timeframe}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl font-bold text-[#121212] leading-snug">
                  {item.role} —{" "}
                  <span className="font-normal text-[#3A3A38]">
                    {item.organization}
                  </span>
                </h3>

                <ul className="mt-3 space-y-2">
                  {item.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-[#3A3A38] leading-relaxed flex items-start gap-2"
                    >
                      <span className="font-mono text-xs text-[#121212] mt-1 select-none">
                        —
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {item.link && (
                <div className="mt-4 pt-2.5 border-t border-[#C5BFB2]">
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#121212] hover:text-[#8F1D1D] underline decoration-[#C5BFB2] underline-offset-2 transition-colors editorial-focus rounded-sm"
                  >
                    <span>{item.link.label}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
