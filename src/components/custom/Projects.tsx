"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type ProjectFilter =
  | "All"
  | "Backend & Systems"
  | "AI & Simulation"
  | "Real-Time & Full-Stack";

interface ProjectDispatch {
  id: string;
  number: string;
  title: string;
  year?: string;
  category: Exclude<ProjectFilter, "All">;
  featured?: boolean;
  stack: string[];
  summary: string;
  link?: { label: string; href: string };
}

const projectDispatches: ProjectDispatch[] = [
  {
    id: "goflow",
    number: "01",
    title: "GoFlow — Workflow & Automation Engine",
    year: "2026",
    category: "Backend & Systems",
    featured: true,
    stack: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "BullMQ",
      "Redis",
      "Docker",
      "Socket.IO",
      "Next.js",
    ],
    summary:
      'Open-source workflow automation tool ("40 products in 40 weeks"). Custom DAG execution engine using Kahn\'s algorithm for parallel dependency resolution, BullMQ + Upstash Redis background queues, live Socket.IO execution streaming, and reusable node registry.',
    link: { label: "gooflow.vercel.app", href: "https://gooflow.vercel.app/" },
  },
  {
    id: "project-astra",
    number: "02",
    title: "Project Astra — Mars Astronaut Routing & Simulation",
    year: "2026",
    category: "AI & Simulation",
    featured: true,
    stack: [
      "OpenLayers",
      "Map Visualization",
      "Simulation",
      "Web / AI Systems",
    ],
    summary:
      "Built for the NASA Space Apps Challenge (finished Top 12 locally and Top 5 among selected teams with a Judge Honourable Mention). Provides interactive map visualization via OpenLayers and simulation logic recommending efficient paths with minimal resource consumption based on astronaut conditions.",
    link: { label: "projectastra.earth", href: "https://projectastra.earth/" },
  },
  {
    id: "flivix",
    number: "03",
    title: "Flivix — AI SaaS Platform",
    year: "Current",
    category: "AI & Simulation",
    featured: true,
    stack: ["AI Workflows", "Full-Stack", "Web App"],
    summary:
      "Active AI SaaS product focused on practical AI-driven generation and workflows.",
    link: { label: "flivix.vercel.app", href: "https://flivix.vercel.app/" },
  },
  {
    id: "dns-sinkhole",
    number: "04",
    title: "Real-Time DNS Sinkhole & Ad-Blocking Engine",
    year: "2026",
    category: "Backend & Systems",
    stack: ["Node.js", "UDP", "DNS", "React", "Socket.IO"],
    summary:
      "Custom UDP DNS server intercepting queries, filtering ~80K domains via fast lookups, and forwarding allowed traffic to Cloudflare (1.1.1.1) with real-time monitoring.",
    link: {
      label: "Demo Dispatch",
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7500764692206731264/",
    },
  },
  {
    id: "baatchit",
    number: "05",
    title: "BaatChit — Peer-to-Peer Video Calling Platform",
    year: "2026",
    category: "Real-Time & Full-Stack",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "WebRTC"],
    summary:
      "Peer-to-peer random video calling platform built with native WebRTC APIs and a custom Socket.IO signaling server for matchmaking, SDP exchange, and ICE negotiation.",
    link: {
      label: "baattchitt.netlify.app",
      href: "https://baattchitt.netlify.app/",
    },
  },
  {
    id: "galaxio",
    number: "06",
    title: "Galaxio AI Builder",
    year: "2025",
    category: "AI & Simulation",
    stack: ["React", "Node.js", "Express", "MongoDB", "OpenAI"],
    summary:
      "AI-assisted website/component generation platform built on MERN with OpenAI integration.",
    link: {
      label: "GitHub Repo",
      href: "https://github.com/pragyann007/galaxio-ai-builder",
    },
  },
  {
    id: "durbar-physics",
    number: "07",
    title: "Durbar Physics Platform",
    year: "2025",
    category: "Real-Time & Full-Stack",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    summary:
      "Full-stack MERN learning platform supporting 40+ active users across 100+ physics topics.",
    link: { label: "durbarphysics.com", href: "https://durbarphysics.com/" },
  },
  {
    id: "lms-platform",
    number: "08",
    title: "LMS Platform — MERN Stack",
    year: "Production",
    category: "Real-Time & Full-Stack",
    stack: ["MongoDB", "Express", "React", "Node.js", "JWT", "RBAC"],
    summary:
      "Production learning system used by 100+ active users with course/enrollment workflows, RBAC, payment tracking, and email notifications.",
    link: { label: "GitHub Profile", href: "https://github.com/pragyann007" },
  },
];

const filters: ProjectFilter[] = [
  "All",
  "Backend & Systems",
  "AI & Simulation",
  "Real-Time & Full-Stack",
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [selectedId, setSelectedId] = useState<string>("goflow");

  const filtered = useMemo(() => {
    if (activeFilter === "All") return projectDispatches;
    return projectDispatches.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const staged = useMemo(() => {
    return filtered.find((p) => p.id === selectedId) ?? filtered[0];
  }, [filtered, selectedId]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-proj-section]", {
        y: 16,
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

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !gridRef.current) return;

    const items = gridRef.current.querySelectorAll("[data-dispatch-card]");
    if (!items.length) return;

    gsap.fromTo(
      items,
      { y: 8, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.3,
        stagger: 0.04,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
  }, [activeFilter]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !spotlightRef.current) return;

    gsap.fromTo(
      spotlightRef.current,
      { opacity: 0.45, y: 5 },
      {
        opacity: 1,
        y: 0,
        duration: 0.28,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
  }, [staged?.id]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="border-b-2 border-[#141413] bg-[#F4F1EA]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-12">
        {/* Section Header + Broadsheet Filter Tabs */}
        <div
          data-proj-section
          className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 pb-3 mb-6 border-b-2 border-[#141413]"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#991B1B] font-semibold">
              SECTION II
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#141413]">
              Featured Engineering &amp; AI Projects
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter project dispatches"
          >
            {filters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer editorial-focus ${
                    active
                      ? "bg-[#141413] text-[#F4F1EA] border-[#141413]"
                      : "bg-[#ECE7DC] text-[#3F3F3C] border-[#C9C4B8] hover:border-[#141413] hover:text-[#141413]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Staged Featured Dispatch */}
        {staged && (
          <div
            ref={spotlightRef}
            data-proj-section
            className="border-2 border-[#141413] bg-[#ECE7DC]/70 p-5 sm:p-6 mb-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 mb-4 border-b border-[#141413]">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider text-[#991B1B] font-semibold mb-1.5">
                  <span>FEATURED DISPATCH #{staged.number}</span>
                  <span className="text-[#C9C4B8]">•</span>
                  <span className="text-[#3F3F3C]">{staged.category}</span>
                  {staged.year && (
                    <>
                      <span className="text-[#C9C4B8]">•</span>
                      <span className="text-[#686762]">{staged.year}</span>
                    </>
                  )}
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#141413] tracking-tight">
                  {staged.title}
                </h3>
              </div>

              {staged.link && (
                <a
                  href={staged.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono uppercase tracking-wider bg-[#141413] text-[#F4F1EA] hover:bg-[#991B1B] transition-colors shrink-0 editorial-focus"
                >
                  <span>{staged.link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <p className="lg:col-span-8 text-sm sm:text-[15px] text-[#141413] leading-relaxed">
                {staged.summary}
              </p>
              <div className="lg:col-span-4">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#686762] mb-2">
                  Stack &amp; Architecture
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {staged.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[11px] font-mono bg-[#F4F1EA] border border-[#141413]/40 text-[#141413]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Multi-Column Newspaper Dispatch Grid */}
        <div
          ref={gridRef}
          data-proj-section
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#141413] mb-6"
        >
          {filtered.map((project) => {
            const isSelected = staged?.id === project.id;
            return (
              <div
                key={project.id}
                data-dispatch-card
                onClick={() => setSelectedId(project.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(project.id);
                  }
                }}
                className={`p-4 border-r border-b border-[#141413] flex flex-col justify-between transition-colors cursor-pointer editorial-focus ${
                  isSelected
                    ? "bg-[#ECE7DC]"
                    : "bg-[#F4F1EA] hover:bg-[#ECE7DC]/55"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#C9C4B8]">
                    <span className="font-mono text-[11px] text-[#686762]">
                      NO. {project.number}
                      {project.year ? ` • ${project.year}` : ""}
                    </span>
                    {project.featured && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#991B1B] font-semibold">
                        LEAD
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-base font-bold text-[#141413] leading-snug mb-2">
                    {project.title}
                  </h3>

                  <p className="text-xs text-[#3F3F3C] leading-relaxed mb-3 line-clamp-4">
                    {project.summary}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-1.5 py-0.5 text-[10px] font-mono bg-[#F4F1EA] border border-[#C9C4B8] text-[#3F3F3C]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="px-1.5 py-0.5 text-[10px] font-mono text-[#686762]">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="pt-2 border-t border-[#C9C4B8] flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span
                      className={
                        isSelected
                          ? "text-[#991B1B] font-semibold"
                          : "text-[#686762]"
                      }
                    >
                      {isSelected ? "● Inspecting" : "Inspect →"}
                    </span>
                    {project.link && (
                      <a
                        href={project.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-0.5 text-[#141413] hover:text-[#991B1B] underline decoration-[#C9C4B8] underline-offset-2"
                      >
                        <span>Open</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Item 09: Compact Broadsheet Row for Developer Tools & Clones */}
        <div
          data-proj-section
          className="border border-[#141413] bg-[#ECE7DC]/55 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="space-y-1 max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#686762]">
              DISPATCH #09 • DEVELOPER TOOLS &amp; CLONES
            </div>
            <h3 className="font-serif text-base sm:text-lg font-bold text-[#141413]">
              Seal Editor, ExpressCreatePragyan, Manage My Tabs &amp; K72
              Animation Clone
            </h3>
            <p className="text-xs sm:text-sm text-[#3F3F3C] leading-relaxed">
              Browser code editor (Seal Editor), Express CLI scaffolding
              (ExpressCreatePragyan), one-click session manager (Manage My
              Tabs), and GSAP animation study (K72 Clone).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 lg:justify-end shrink-0">
            {[
              "Node.js",
              "Express",
              "React",
              "GSAP",
              "Chrome Extension API",
              "JavaScript",
            ].map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-[11px] font-mono bg-[#F4F1EA] border border-[#C9C4B8] text-[#141413]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
