"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ExperienceItem {
  role: string;
  organization: string;
  timeframe: string;
  current?: boolean;
  link?: { label: string; href: string };
  bullets: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: "Backend Developer",
    organization: "Cagtu (Nepal)",
    timeframe: "Current",
    current: true,
    bullets: [
      "Building backend services, APIs, reporting/analytics, caching, and database optimizations for wholesale/commerce systems.",
    ],
  },
  {
    role: "Builder",
    organization: "Flivix AI SaaS",
    timeframe: "Current",
    current: true,
    link: { label: "flivix.vercel.app", href: "https://flivix.vercel.app/" },
    bullets: [
      "Building an AI-powered SaaS product (flivix.vercel.app) end-to-end with practical AI workflows and full-stack architecture.",
    ],
  },
  {
    role: "Full Stack Developer (Internship)",
    organization: "Scodus (On-Site)",
    timeframe: "1.5 Months",
    bullets: [
      "Built internal automation tools for Finora Restaurant and Finora Finance, including AI-powered menu extraction, financial document/data extraction, and automated workflows.",
      "Handled on-site POS system setup, printer configuration, and real-world operational troubleshooting bridging software and hardware.",
    ],
  },
  {
    role: "Full Stack Developer",
    organization: "Freelance (Remote)",
    timeframe: "2024–Present",
    bullets: [
      "Architected and shipped full-stack applications, authentication flows, databases, and API integrations for clients with focus on reliability and clean architecture.",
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
      gsap.from("[data-exp-row]", {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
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
      className="border-b border-[#E4E2DC] bg-[#FBFBF9]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        {/* Section Header */}
        <div className="flex items-baseline justify-between gap-4 pb-5 mb-2 border-b border-[#E4E2DC]">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[#52525B]">01</span>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111111]">
              Experience
            </h2>
          </div>
          <span className="font-mono text-xs text-[#52525B]">
            Production &amp; Client Work
          </span>
        </div>

        {/* Dossier Rows */}
        <div className="divide-y divide-[#E4E2DC]">
          {experiences.map((item) => (
            <div
              key={`${item.organization}-${item.role}`}
              data-exp-row
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8"
            >
              {/* Left Column: Timeframe + Status */}
              <div className="md:col-span-4 flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  {item.current && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#15803D]"
                      aria-label="Current role"
                    />
                  )}
                  <span
                    className={`font-mono text-xs ${
                      item.current
                        ? "text-[#15803D] font-medium"
                        : "text-[#52525B]"
                    }`}
                  >
                    {item.timeframe}
                  </span>
                </div>
                <div className="text-sm font-medium text-[#111111]">
                  {item.organization}
                </div>
                {item.link && (
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#15803D] hover:underline w-fit mt-0.5 editorial-focus rounded-sm"
                  >
                    <span>{item.link.label}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>

              {/* Right Column: Role + Impact Bullets */}
              <div className="md:col-span-8">
                <h3 className="text-base sm:text-lg font-semibold text-[#111111] tracking-tight mb-2">
                  {item.role}
                </h3>
                <ul className="space-y-1.5">
                  {item.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="text-sm sm:text-[15px] text-[#52525B] leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="text-[#111111] font-mono text-xs mt-1 select-none">
                        —
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
