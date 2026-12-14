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
      gsap.from("[data-honors-col]", {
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
      className="bg-[#F4F1EA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-12">
        {/* Section Header */}
        <div
          data-honors-col
          className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-6 border-b-2 border-[#141413]"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#991B1B] font-semibold">
              SECTION IV
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#141413]">
              Honors &amp; Academic Record
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#686762]">
            Verified Credentials
          </span>
        </div>

        {/* Two-Column Ruled Broadsheet Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-l border-[#141413]">
          {/* Achievements (7 cols) */}
          <div
            data-honors-col
            className="lg:col-span-7 p-5 border-r border-b border-[#141413] bg-[#F4F1EA]"
          >
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#991B1B] font-semibold pb-2.5 mb-4 border-b border-[#141413]">
              Achievements &amp; Hackathons
            </h3>

            <ul className="space-y-4">
              <li className="pb-4 border-b border-[#C9C4B8]">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <strong className="font-serif text-base font-bold text-[#141413]">
                    NASA Space Apps Challenge (Local Level)
                  </strong>
                  <span className="font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 border border-[#991B1B] text-[#991B1B] bg-[#ECE7DC]/70">
                    Top 12 • Top 5 • Honourable Mention
                  </span>
                </div>
                <p className="text-sm text-[#3F3F3C] leading-relaxed">
                  Finished in <strong className="text-[#141413]">Top 12</strong>
                  , and from the top 4 selected teams secured{" "}
                  <strong className="text-[#141413]">Top 5</strong> with a{" "}
                  <strong className="text-[#141413]">
                    Judge Honourable Mention
                  </strong>{" "}
                  for{" "}
                  <a
                    href="https://projectastra.earth/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-semibold text-[#141413] underline decoration-[#991B1B]/60 hover:text-[#991B1B]"
                  >
                    <span>Project Astra</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  , a Mars astronaut map visualization (
                  <span className="font-mono text-xs">OpenLayers</span>) and
                  resource-efficient path simulation platform.
                </p>
              </li>

              <li className="pb-3 border-b border-[#C9C4B8] flex items-baseline justify-between gap-4">
                <div>
                  <strong className="font-serif text-base font-bold text-[#141413]">
                    Cyber Utsav Hackathon
                  </strong>
                  <p className="text-xs text-[#686762]">
                    National software engineering competition
                  </p>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 border border-[#141413] bg-[#ECE7DC] text-[#141413] shrink-0">
                  1st Runner-up
                </span>
              </li>

              <li className="flex items-baseline justify-between gap-4">
                <div>
                  <strong className="font-serif text-base font-bold text-[#141413]">
                    100x Hackathon
                  </strong>
                  <p className="text-xs text-[#686762]">
                    Rapid AI &amp; product engineering sprint
                  </p>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 border border-[#C9C4B8] text-[#3F3F3C] shrink-0">
                  Participant / Builder
                </span>
              </li>
            </ul>
          </div>

          {/* Education (5 cols) */}
          <div
            data-honors-col
            className="lg:col-span-5 p-5 border-r border-b border-[#141413] bg-[#ECE7DC]/55 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#141413] font-semibold pb-2.5 mb-4 border-b border-[#141413]">
                Academic Record
              </h3>

              <ul className="space-y-5">
                <li className="pb-4 border-b border-[#C9C4B8]">
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <strong className="font-serif text-base font-bold text-[#141413]">
                      Amrit Science Campus (ASCOL), Kathmandu
                    </strong>
                    <span className="font-mono text-[11px] text-[#686762] shrink-0">
                      Age 18
                    </span>
                  </div>
                  <p className="text-sm text-[#3F3F3C]">
                    B.Sc. CSIT, 1st Semester
                  </p>
                </li>

                <li>
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <strong className="font-serif text-base font-bold text-[#141413]">
                      NAMI International School, Kathmandu
                    </strong>
                    <span className="font-mono text-[11px] font-semibold text-[#991B1B] shrink-0">
                      3.92 GPA
                    </span>
                  </div>
                  <p className="text-sm text-[#3F3F3C]">Class 12, Science</p>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-3 border-t border-[#C9C4B8] font-mono text-[11px] text-[#686762]">
              PUBLISHED FROM KATHMANDU, NEPAL • AVAILABLE FOR BACKEND, AI &amp;
              FDE ROLES
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
