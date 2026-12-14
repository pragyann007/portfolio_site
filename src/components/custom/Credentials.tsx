"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Credentials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-edu-strip]", {
        y: 12,
        opacity: 0,
        duration: 0.4,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="bg-[#F3EFE6]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
        <div
          data-edu-strip
          className="flex flex-wrap items-baseline justify-between gap-3 pb-2.5 mb-5 border-b-2 border-[#121212]"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#8F1D1D] font-semibold">
              SECTION VI
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#121212]">
              Education
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#63625D]">
            Academic Record
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#121212]">
          <div
            data-edu-strip
            className="p-4 sm:p-5 border-r border-b border-[#121212] bg-[#F3EFE6] flex items-baseline justify-between gap-4"
          >
            <div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#121212]">
                Amrit Science Campus (ASCOL), Kathmandu
              </h3>
              <p className="text-sm text-[#3A3A38]">
                B.Sc. CSIT, 1st Semester
              </p>
            </div>
            <span className="font-mono text-xs text-[#63625D] shrink-0">
              Age 18
            </span>
          </div>

          <div
            data-edu-strip
            className="p-4 sm:p-5 border-r border-b border-[#121212] bg-[#EAE4D7]/55 flex items-baseline justify-between gap-4"
          >
            <div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#121212]">
                NAMI International School, Kathmandu
              </h3>
              <p className="text-sm text-[#3A3A38]">Class 12, Science</p>
            </div>
            <span className="font-mono text-xs font-semibold text-[#8F1D1D] shrink-0">
              3.92 GPA
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
