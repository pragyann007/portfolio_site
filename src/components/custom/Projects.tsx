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
      'Open-source workflow engine ("40 products in 40 weeks") with a custom DAG execution engine (Kahn\'s algorithm) for parallel dependency resolution, BullMQ + Upstash Redis queues, live Socket.IO execution streaming, and modular node registry.',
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
      "NASA Space Apps project (Local Top 12; Top 5 among top 4 selected teams + Judge Honourable Mention). Uses OpenLayers map visualization and simulation logic to recommend efficient routes with minimal resource consumption based on astronaut conditions.",
    link: { label: "projectastra.earth", href: "https://projectastra.earth/" },
  },
  {
    id: "flivix",
    number: "03",
    title: "Flivix — AI SaaS Platform",
    year: "Current",
    category: "AI & Simulation",
    featured: true,
    stack: ["AI SaaS", "LLM Workflows", "Full-Stack"],
    summary:
      "Active AI SaaS platform focused on practical AI generation and end-to-end workflows.",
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
      "Custom UDP DNS server filtering ~80K domains via fast lookups and forwarding allowed queries to Cloudflare (1.1.1.1) with real-time monitoring.",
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
      "Peer-to-peer video calling platform built with native WebRTC APIs and a custom Socket.IO signaling server for matchmaking, SDP exchange, and ICE negotiation.",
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
      "AI-powered website/component builder on MERN with OpenAI integration.",
    link: {
      label: "GitHub Repo",
      href: "https://github.com/pragyann007/galaxio-ai-builder",
    },
  },
  {
    id: "edtech-lms",
    number: "07",
    title: "Learning Management & EdTech Platform — Durbar Physics / MERN LMS",
    year: "2025",
    category: "Real-Time & Full-Stack",
    stack: ["MongoDB", "Express", "React", "Node.js", "JWT", "RBAC"],
    summary:
      "Unified full-stack learning platform used across physics exam prep (40+ active users, 100+ topics) and LMS workflows (100+ active users, course/enrollment management, RBAC, payment tracking, automated emails).",
    link: { label: "durbarphysics.com", href: "https://durbarphysics.com/" },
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
      className="border-b-2 border-[#121212] bg-[#F3EFE6]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-12">
        {/* Section Header + Broadsheet Filter Tabs */}
        <div
          data-proj-section
          className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 pb-3 mb-6 border-b-2 border-[#121212]"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-[#8F1D1D] font-semibold">
              SECTION II
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#121212]">
              Engineering Dispatches
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter engineering dispatches"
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
                      ? "bg-[#121212] text-[#F3EFE6] border-[#121212]"
                      : "bg-[#EAE4D7] text-[#3A3A38] border-[#C5BFB2] hover:border-[#121212] hover:text-[#121212]"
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
            className="border-2 border-[#121212] bg-[#EAE4D7]/80 p-5 sm:p-6 mb-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 mb-4 border-b border-[#121212]">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider text-[#8F1D1D] font-semibold mb-1.5">
                  <span>FEATURED DISPATCH #{staged.number}</span>
                  <span className="text-[#C5BFB2]">•</span>
                  <span className="text-[#3A3A38]">{staged.category}</span>
                  {staged.year && (
                    <>
                      <span className="text-[#C5BFB2]">•</span>
                      <span className="text-[#63625D]">{staged.year}</span>
                    </>
                  )}
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#121212] tracking-tight">
                  {staged.title}
                </h3>
              </div>

              {staged.link && (
                <a
                  href={staged.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono uppercase tracking-wider bg-[#121212] text-[#F3EFE6] hover:bg-[#8F1D1D] transition-colors shrink-0 editorial-focus"
                >
                  <span>{staged.link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <p className="lg:col-span-8 text-sm sm:text-[15px] text-[#121212] leading-relaxed">
                {staged.summary}
              </p>
              <div className="lg:col-span-4">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#63625D] mb-2">
                  Stack &amp; Architecture
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {staged.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[11px] font-mono bg-[#F3EFE6] border border-[#121212]/40 text-[#121212]"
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#121212] mb-6"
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
                className={`p-4 border-r border-b border-[#121212] flex flex-col justify-between transition-colors cursor-pointer editorial-focus ${
                  isSelected
                    ? "bg-[#EAE4D7]"
                    : "bg-[#F3EFE6] hover:bg-[#EAE4D7]/55"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#C5BFB2]">
                    <span className="font-mono text-[11px] text-[#63625D]">
                      NO. {project.number}
                      {project.year ? ` • ${project.year}` : ""}
                    </span>
                    {project.featured && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#8F1D1D] font-semibold">
                        LEAD
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-base font-bold text-[#121212] leading-snug mb-2">
                    {project.title}
                  </h3>

                  <p className="text-xs text-[#3A3A38] leading-relaxed mb-3 line-clamp-4">
                    {project.summary}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-1.5 py-0.5 text-[10px] font-mono bg-[#F3EFE6] border border-[#C5BFB2] text-[#3A3A38]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="px-1.5 py-0.5 text-[10px] font-mono text-[#63625D]">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="pt-2 border-t border-[#C5BFB2] flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span
                      className={
                        isSelected
                          ? "text-[#8F1D1D] font-semibold"
                          : "text-[#63625D]"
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
                        className="inline-flex items-center gap-0.5 text-[#121212] hover:text-[#8F1D1D] underline decoration-[#C5BFB2] underline-offset-2"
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

        {/* Item 08: Compact Dev Utilities */}
        <div
          data-proj-section
          className="border border-[#121212] bg-[#EAE4D7]/60 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="space-y-1 max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#63625D]">
              DISPATCH #08 • COMPACT DEV UTILITIES
            </div>
            <h3 className="font-serif text-base sm:text-lg font-bold text-[#121212]">
              Seal Editor, ExpressCreatePragyan, Manage My Tabs &amp; K72
              Animation Clone
            </h3>
            <p className="text-xs sm:text-sm text-[#3A3A38] leading-relaxed">
              Browser code playground, Express CLI scaffolding, one-click tab
              session manager, and GSAP animation study.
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
                className="px-2 py-0.5 text-[11px] font-mono bg-[#F3EFE6] border border-[#C5BFB2] text-[#121212]"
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
