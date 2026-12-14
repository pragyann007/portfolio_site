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
    title: "Backend & Infra",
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
      "Git/GitHub Actions",
    ],
  },
  {
    key: "ai",
    title: "AI",
    items: ["AI Agents", "RAG", "LangChain", "LangGraph", "LangSmith", "n8n"],
  },
  {
    key: "frontend",
    title: "Frontend",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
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
      gsap.from("[data-skills-reveal]", {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.07,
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
      className="border-b border-[#E4E2DC] bg-[#FBFBF9]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        {/* Section Header */}
        <div
          data-skills-reveal
          className="flex items-baseline justify-between gap-4 pb-5 mb-8 border-b border-[#E4E2DC]"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[#52525B]">03</span>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111111]">
              Technical Capabilities
            </h2>
          </div>
          <span className="font-mono text-xs text-[#52525B]">
            Core Production Stack
          </span>
        </div>

        {/* 12-Column Grid: Concise Categories + 3D Constellation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Categorized Skill Matrix */}
          <div className="lg:col-span-7 divide-y divide-[#E4E2DC] border-y border-[#E4E2DC]">
            {skillGroups.map((group) => {
              const isActive = activeCategory === group.key;
              return (
                <div
                  key={group.key}
                  data-skills-reveal
                  onMouseEnter={() => setActiveCategory(group.key)}
                  onMouseLeave={() => setActiveCategory(null)}
                  onClick={() => handleToggle(group.key)}
                  className={`py-4 px-3 -mx-3 rounded-sm transition-colors cursor-pointer ${
                    isActive ? "bg-[#F6F5F0]" : "hover:bg-[#F6F5F0]/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <h3 className="text-sm font-semibold text-[#111111] tracking-tight flex items-center gap-2">
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          isActive ? "bg-[#15803D]" : "bg-[#E4E2DC]"
                        }`}
                      />
                      <span>{group.title}</span>
                    </h3>
                    <span className="font-mono text-[11px] text-[#52525B]">
                      {group.items.length} tools
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className={`px-2 py-0.5 text-xs font-mono rounded-sm border transition-colors ${
                          isActive
                            ? "bg-[#FBFBF9] border-[#15803D]/50 text-[#111111]"
                            : "bg-[#F6F5F0] border-[#E4E2DC] text-[#111111]/90"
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

          {/* Right: Interactive 3D Spatial Graph */}
          <div data-skills-reveal className="lg:col-span-5">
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
