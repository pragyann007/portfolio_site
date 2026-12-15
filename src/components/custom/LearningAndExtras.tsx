"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function LearningAndExtras() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-learn-extra]", {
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
    <div ref={sectionRef}>
      {/* SECTION IV: CURRENTLY LEARNING */}
      <section
        id="learning"
        className="border-b-2 border-[#121212] bg-[#F3EFE6]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-12">
          <div
            data-learn-extra
            className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-6 border-b-2 border-[#121212]"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#8F1D1D] font-semibold">
                SECTION IV
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]">
                Currently Learning &amp; Active Practice
              </h2>
            </div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#63625D]">
              Systems • AI Reliability • Algorithms
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 border-t border-l border-[#121212]">
            {/* Prominent Rust Column (6 cols) */}
            <div
              data-learn-extra
              className="md:col-span-6 p-5 sm:p-6 border-r border-b border-[#121212] bg-[#EAE4D7]/75"
            >
              <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-[#121212]">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#8F1D1D] font-semibold">
                  ● PRIMARY FOCUS
                </span>
                <span className="font-mono text-[11px] text-[#63625D]">
                  SYSTEMS LANGUAGE
                </span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#121212] mb-2">
                Rust: Systems &amp; Inference Foundations
              </h3>
              <p className="text-sm text-[#3A3A38] leading-relaxed mb-4">
                Actively mastering Rust (ownership &amp; borrowing, zero-cost
                abstractions, and systems &amp; CLI/service foundations) with the
                goal of moving into high-performance systems and AI inference
                engineering.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Ownership & Borrowing",
                  "Systems & CLI/Service Foundations",
                  "Systems / Inference Engineering",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-[11px] font-mono bg-[#F3EFE6] border border-[#121212]/40 text-[#121212]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* AI Evals / Guardrails / Advanced RAG (3 cols) */}
            <div
              data-learn-extra
              className="md:col-span-3 p-5 border-r border-b border-[#121212] bg-[#F3EFE6] flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#63625D] pb-2 mb-3 border-b border-[#C5BFB2]">
                  APPLIED AI
                </div>
                <h3 className="font-serif text-lg font-bold text-[#121212] mb-2">
                  AI Evals, Guardrails &amp; Advanced RAG
                </h3>
                <p className="text-sm text-[#3A3A38] leading-relaxed">
                  Continuous practice in production RAG retrieval quality,
                  deterministic guardrails, and automated LLM evaluation
                  pipelines.
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-[#C5BFB2] font-mono text-[11px] text-[#63625D]">
                LangGraph • LangSmith • Evals
              </div>
            </div>

            {/* 125+ LeetCode Problems (3 cols) */}
            <div
              data-learn-extra
              className="md:col-span-3 p-5 border-r border-b border-[#121212] bg-[#F3EFE6] flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#63625D] pb-2 mb-3 border-b border-[#C5BFB2]">
                  ALGORITHMS &amp; DSA
                </div>
                <h3 className="font-serif text-lg font-bold text-[#121212] mb-2">
                  125+ LeetCode Problems Solved
                </h3>
                <p className="text-sm text-[#3A3A38] leading-relaxed">
                  Daily problem-solving across graphs, DAGs, dynamic
                  programming, and data structures to sharpen systems
                  execution.
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-[#C5BFB2]">
                <a
                  href="https://leetcode.com/u/pragyann007/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#121212] hover:text-[#8F1D1D] underline decoration-[#C5BFB2] underline-offset-2 editorial-focus rounded-sm"
                >
                  <span>leetcode.com/u/pragyann007</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION V: EXTRAS & SIDE DISPATCHES (CLASSIFIEDS) */}
      <section
        id="extras"
        className="border-b-2 border-[#121212] bg-[#F3EFE6]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-12">
          <div
            data-learn-extra
            className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-6 border-b-2 border-[#121212]"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#8F1D1D] font-semibold">
                SECTION V
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]">
                Extras &amp; Side Dispatches
              </h2>
            </div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#63625D]">
              Classifieds • Community • Scrappy Builds
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#121212]">
            {/* CodeGhar */}
            <div
              data-learn-extra
              className="p-4 sm:p-5 border-r border-b border-[#121212] bg-[#EAE4D7]/45 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#8F1D1D] font-semibold mb-1">
                  COMMUNITY / TEACHING
                </div>
                <h3 className="font-serif text-lg font-bold text-[#121212] mb-1.5">
                  CodeGhar
                </h3>
                <p className="text-sm text-[#3A3A38] leading-relaxed">
                  Teaching programming &amp; full-stack concepts as a developer
                  community / hobby initiative.
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-[#C5BFB2]">
                <a
                  href="https://www.youtube.com/@codegharnp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#121212] hover:text-[#8F1D1D] underline decoration-[#C5BFB2]"
                >
                  <span>https://www.youtube.com/@codegharnp</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Zenera */}
            <div
              data-learn-extra
              className="p-4 sm:p-5 border-r border-b border-[#121212] bg-[#EAE4D7]/45"
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#8F1D1D] font-semibold mb-1">
                AUTOMATION PIPELINES
              </div>
              <h3 className="font-serif text-lg font-bold text-[#121212] mb-1.5">
                Zenera
              </h3>
              <p className="text-sm text-[#3A3A38] leading-relaxed">
                Building AI agents and automated business workflows using{" "}
                <code className="font-mono text-xs bg-[#F3EFE6] px-1 border border-[#C5BFB2]">
                  n8n
                </code>
                .
              </p>
            </div>

            {/* Anurag Silwal Channel */}
            <div
              data-learn-extra
              className="p-4 sm:p-5 border-r border-b border-[#121212] bg-[#EAE4D7]/45"
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#63625D] font-semibold mb-1">
                GROWTH &amp; MEDIA
              </div>
              <h3 className="font-serif text-lg font-bold text-[#121212] mb-1.5">
                Anurag Silwal Channel
              </h3>
              <p className="text-sm text-[#3A3A38] leading-relaxed">
                Content research, creative direction, and channel growth
                support.
              </p>
            </div>

            {/* Dental Clinic Web & Local SEO */}
            <div
              data-learn-extra
              className="p-4 sm:p-5 border-r border-b border-[#121212] bg-[#EAE4D7]/45 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#63625D] font-semibold mb-1">
                  WEB &amp; SEARCH GROWTH
                </div>
                <h3 className="font-serif text-lg font-bold text-[#121212] mb-1.5">
                  Dental Clinic Web &amp; Local SEO
                </h3>
                <p className="text-sm text-[#3A3A38] leading-relaxed">
                  Built a clinic site and drove top search/local ranking results
                  through on-page &amp; local SEO.
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-[#C5BFB2]">
                <a
                  href="https://myeverestdentalclinic.info/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#121212] hover:text-[#8F1D1D] underline decoration-[#C5BFB2]"
                >
                  <span>myeverestdentalclinic.info</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Other Scrappy / Wild Builds & Hackathons (spans 2 cols on lg) */}
            <div
              data-learn-extra
              className="lg:col-span-2 p-4 sm:p-5 border-r border-b border-[#121212] bg-[#F3EFE6]"
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#8F1D1D] font-semibold mb-1">
                HIGH-AGENCY EXPERIMENTS &amp; HACKATHON RUNS
              </div>
              <h3 className="font-serif text-lg font-bold text-[#121212] mb-1.5">
                Other Scrappy / Wild Builds
              </h3>
              <p className="text-sm text-[#3A3A38] leading-relaxed">
                High-agency experiments like running a custom{" "}
                <strong className="text-[#121212]">
                  80K-domain UDP DNS sinkhole
                </strong>{" "}
                and{" "}
                <strong className="text-[#121212]">native WebRTC</strong>{" "}
                signaling from scratch, plus hackathon runs:{" "}
                <strong className="text-[#121212]">NASA Space Apps</strong>{" "}
                (Top 12 overall; Top 5 among top 4 selected teams + Judge
                Honourable Mention),{" "}
                <strong className="text-[#121212]">Cyber Utsav</strong> (1st
                Runner-up), and{" "}
                <strong className="text-[#121212]">100x Hackathon</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
