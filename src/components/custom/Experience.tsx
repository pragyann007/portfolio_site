"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface DispatchItem {
  role: string;
  organization: string;
  timeframe: string;
  current?: boolean;
  link?: { label: string; href: string };
  bullets: string[];
}

const dispatches: DispatchItem[] = [
  {
    role: "Backend Developer",
    organization: "Cagtu (Nepal)",
    timeframe: "Current",
    current: true,
    bullets: [
      "Building and maintaining backend services, APIs, reporting/analytics, caching, and database performance for commerce/wholesale workflows.",
    ],
  },
  {
    role: "Builder",
    organization: "Flivix AI SaaS",
    timeframe: "Current",
    current: true,
    link: { label: "flivix.vercel.app", href: "https://flivix.vercel.app/" },
    bullets: [
      "Building an AI-powered SaaS product (flivix.vercel.app) end-to-end with practical AI workflows and full-stack engineering.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    organization: "Scodus (On-Site)",
    timeframe: "1.5 Months",
    bullets: [
      "Built internal automation tools for Finora Restaurant and Finora Finance, including AI-powered menu extraction, financial data extraction, and document processing workflows.",
      "Handled on-site POS setup, printer configuration, and operational troubleshooting—bridging software systems with real-world business hardware.",
    ],
  },
  {
    role: "AI Automation",
    organization: "Zenera",
    timeframe: "Applied AI",
    bullets: [
      "Built AI agents and automated business workflows using n8n to turn manual operations into structured pipelines.",
    ],
  },
  {
    role: "Freelance Full Stack Developer",
    organization: "Remote Client Work",
    timeframe: "2024–Present",
    bullets: [
      "Delivered full-stack applications, backend APIs, authentication flows, and database integrations for clients.",
    ],
  },
  {
    role: "Teaching & Community",
    organization: "CodeGhar",
    timeframe: "Developer Initiative",
    link: { label: "youtube.com/@codeghar", href: "https://youtube.com/@codeghar" },
    bullets: [
      "Teaches programming and full-stack concepts as a developer-community / hobby initiative.",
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
      gsap.from("[data-dispatch-col]", {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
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
      className="border-b-2 border-[#141413] bg-[#F4F1EA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-6 border-b-2 border-[#141413]">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#991B1B] font-semibold">
              SECTION I
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#141413]">
              Experience &amp; Field Dispatches
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#686762]">
            Production • Applied AI • On-Site FDE
          </span>
        </div>

        {/* Ruled Broadsheet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#141413]">
          {dispatches.map((item) => (
            <article
              key={`${item.organization}-${item.role}`}
              data-dispatch-col
              className="p-5 border-r border-b border-[#141413] bg-[#F4F1EA] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-[#C9C4B8]">
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      item.current
                        ? "text-[#991B1B] font-semibold"
                        : "text-[#686762]"
                    }`}
                  >
                    {item.current ? "● CURRENT" : item.timeframe}
                  </span>
                  {item.current && (
                    <span className="font-mono text-[11px] text-[#686762]">
                      {item.timeframe}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-lg font-bold text-[#141413] leading-snug">
                  {item.role}
                </h3>
                <div className="font-mono text-xs text-[#3F3F3C] mb-3">
                  {item.organization}
                </div>

                <ul className="space-y-2 mb-4">
                  {item.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-[#3F3F3C] leading-relaxed"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

              {item.link && (
                <div className="pt-2.5 border-t border-[#C9C4B8]">
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#141413] hover:text-[#991B1B] underline decoration-[#C9C4B8] underline-offset-2 transition-colors editorial-focus rounded-sm"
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
