"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Skills3DCanvas, { SkillCategoryKey } from "./Skills3DCanvas";

gsap.registerPlugin(ScrollTrigger);

interface SkillGroup {
  key: SkillCategoryKey;
  title: string;
  items: string[];
}

const skillGroups: SkillGroup[] = [
  {
    key: "backend",
    title: "Backend & Core Infra",
    items: [
      "Node.js",
      "Express",
      "NestJS",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "WebRTC",
      "Docker",
      "Linux",
      "Git / GitHub Actions",
    ],
  },
  {
    key: "ai",
    title: "AI",
    items: [
      "AI Agents",
      "RAG",
      "Advanced RAG",
      "Guardrails",
      "Evals",
      "LangChain",
      "LangGraph",
      "LangSmith",
      "n8n",
      "OpenAI / LLM Workflows",
    ],
  },
  {
    key: "frontend",
    title: "Frontend",
    items: ["TypeScript", "React", "Next.js", "GSAP", "Tailwind CSS"],
  },
  {
    key: "blockchain",
    title: "Blockchain",
    items: ["Solidity", "EVM", "Ethereum", "Ethers.js"],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<SkillCategoryKey | null>(
    null
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-cap-reveal]", {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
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

  const handleToggle = (key: SkillCategoryKey) => {
    setActiveCategory((prev) => (prev === key ? null : key));
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="border-b-2 border-[#121212] bg-[#F3EFE6]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-12">
        {/* Section Header */}
        <div
          data-cap-reveal
          className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-6 border-b-2 border-[#121212]"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#8F1D1D] font-semibold">
              SECTION III
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]">
              Capabilities &amp; Spatial Node Box
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#63625D]">
            Core Engineering Stack
          </span>
        </div>

        {/* 12-Column Broadsheet Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Ruled Capability Columns */}
          <div className="lg:col-span-7 border-t border-l border-[#121212] grid grid-cols-1 sm:grid-cols-2">
            {skillGroups.map((group) => {
              const isActive = activeCategory === group.key;
              return (
                <div
                  key={group.key}
                  data-cap-reveal
                  onMouseEnter={() => setActiveCategory(group.key)}
                  onMouseLeave={() => setActiveCategory(null)}
                  onClick={() => handleToggle(group.key)}
                  className={`p-4 border-r border-b border-[#121212] transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#EAE4D7]"
                      : "bg-[#F3EFE6] hover:bg-[#EAE4D7]/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-[#C5BFB2]">
                    <h3 className="font-serif text-base font-bold text-[#121212] flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full transition-colors ${
                          isActive ? "bg-[#8F1D1D]" : "bg-[#C5BFB2]"
                        }`}
                      />
                      <span>{group.title}</span>
                    </h3>
                    <span className="font-mono text-[10px] uppercase text-[#63625D]">
                      {group.items.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className={`px-2 py-0.5 text-[11px] font-mono border transition-colors ${
                          isActive
                            ? "bg-[#F3EFE6] border-[#8F1D1D]/60 text-[#121212]"
                            : "bg-[#EAE4D7]/70 border-[#C5BFB2] text-[#121212]"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Interactive 3D Box */}
          <div data-cap-reveal className="lg:col-span-5">
            <Skills3DCanvas
              activeCategory={activeCategory}
              onSelectCategory={handleToggle}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
