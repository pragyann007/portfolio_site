"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Credentials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-cred-reveal]", {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="credentials"
      ref={sectionRef}
      className="bg-[#FBFBF9]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        {/* Section Header */}
        <div
          data-cred-reveal
          className="flex items-baseline justify-between gap-4 pb-5 mb-8 border-b border-[#E4E2DC]"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[#52525B]">04</span>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111111]">
              Achievements &amp; Education
            </h2>
          </div>
          <span className="font-mono text-xs text-[#52525B]">
            Credentials
          </span>
        </div>

        {/* Two-Column Compact Dossier */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Achievements */}
          <div data-cred-reveal>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#52525B] pb-3 mb-4 border-b border-[#E4E2DC]">
              Achievements
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm sm:text-[15px] font-medium text-[#111111]">
                    Cyber Utsav Hackathon
                  </div>
                  <div className="text-xs text-[#52525B]">
                    National hackathon competition
                  </div>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 bg-[#F6F5F0] border border-[#E4E2DC] text-[#15803D] rounded-sm shrink-0">
                  1st Runner-up
                </span>
              </li>

              <li className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm sm:text-[15px] font-medium text-[#111111]">
                    100x Hackathon
                  </div>
                  <div className="text-xs text-[#52525B]">
                    Rapid product engineering sprint
                  </div>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 bg-[#F6F5F0] border border-[#E4E2DC] text-[#52525B] rounded-sm shrink-0">
                  Competitor
                </span>
              </li>

              <li className="flex items-start justify-between gap-4">
                <div>
                  <a
                    href="https://youtube.com/@codeghar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm sm:text-[15px] font-medium text-[#111111] hover:text-[#15803D] transition-colors editorial-focus rounded-sm"
                  >
                    <span>CodeGhar YouTube Channel</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#52525B]" />
                  </a>
                  <div className="text-xs text-[#52525B]">
                    Tutor &amp; Content Creator
                  </div>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 bg-[#F6F5F0] border border-[#E4E2DC] text-[#52525B] rounded-sm shrink-0">
                  Educator
                </span>
              </li>
            </ul>
          </div>

          {/* Education */}
          <div data-cred-reveal>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#52525B] pb-3 mb-4 border-b border-[#E4E2DC]">
              Education
            </h3>
            <ul className="space-y-4">
              <li className="pb-4 border-b border-[#E4E2DC]/70">
                <div className="flex items-baseline justify-between gap-2 mb-0.5">
                  <span className="text-sm sm:text-[15px] font-medium text-[#111111]">
                    Amrit Science Campus (ASCOL), Kathmandu
                  </span>
                  <span className="font-mono text-xs text-[#52525B] shrink-0">
                    2026–2030
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-[#52525B]">
                  B.Sc. CSIT — <span className="italic">First Year</span>
                </div>
              </li>

              <li>
                <div className="flex items-baseline justify-between gap-2 mb-0.5">
                  <span className="text-sm sm:text-[15px] font-medium text-[#111111]">
                    NAMI International School, Kathmandu
                  </span>
                  <span className="font-mono text-xs text-[#52525B] shrink-0">
                    2024–2026
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-[#52525B]">
                  Class 12, Science —{" "}
                  <span className="font-mono text-[#111111]">3.92 GPA</span>,
                  Top 3 in batch
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
