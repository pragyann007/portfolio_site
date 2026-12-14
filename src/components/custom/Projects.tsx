"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Layers } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type ProjectCategory = "All" | "Systems & Infra" | "Real-Time" | "Full Stack";

interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  stack: string[];
  bullets: string[];
  highlight: string;
  links: { label: string; href: string }[];
}

const projectsData: ProjectItem[] = [
  {
    id: "go-flow",
    title: "Go-Flow",
    subtitle: "No-Code Workflow & Automation Engine",
    category: "Systems & Infra",
    highlight: "DAG Execution • Kahn's Algorithm",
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
    bullets: [
      'Open-source workflow automation tool built in the "40 products in 40 weeks" series.',
      "Custom DAG execution engine using Kahn's algorithm for parallel dependency resolution, BullMQ + Upstash Redis background queues, live Socket.IO execution streaming, and modular node registry deployed across Vercel and Render.",
    ],
    links: [
      { label: "GitHub Repo", href: "https://github.com/pragyann007" },
    ],
  },
  {
    id: "native-webrtc",
    title: "Native WebRTC Video Platform",
    subtitle: "Peer-to-Peer Video Calling & Matchmaking",
    category: "Real-Time",
    highlight: "Zero Third-Party Video SDKs",
    stack: ["React", "Socket.IO", "WebRTC", "Express"],
    bullets: [
      "Peer-to-peer video platform built directly on native WebRTC APIs without third-party video SDKs.",
      "Custom Socket.IO signaling server handling peer discovery, SDP exchange, ICE negotiation, and room/matchmaking logic.",
    ],
    links: [
      { label: "Live Build", href: "https://baattchitt.netlify.app/" },
    ],
  },
  {
    id: "lms-platform",
    title: "LMS Platform (MERN Stack)",
    subtitle: "Production Learning & Course Delivery System",
    category: "Full Stack",
    highlight: "100+ Active Users",
    stack: ["MongoDB", "Express", "React", "Node.js", "JWT", "RBAC"],
    bullets: [
      "Production learning platform serving 100+ active users with course/enrollment management, content delivery, progress tracking, RBAC, payment tracking, and automated emails.",
    ],
    links: [
      { label: "Live Platform", href: "https://durbarphysics.com/" },
    ],
  },
];

const categories: ProjectCategory[] = [
  "All",
  "Systems & Infra",
  "Real-Time",
  "Full Stack",
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedId, setSelectedId] = useState<string>(projectsData[0].id);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projectsData;
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const stagedProject = useMemo(() => {
    return (
      filteredProjects.find((p) => p.id === selectedId) ?? filteredProjects[0]
    );
  }, [filteredProjects, selectedId]);

  // Initial scroll reveal
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-proj-reveal]", {
        y: 18,
        opacity: 0,
        duration: 0.5,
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

  // Animate cards on category filter change
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !gridRef.current) return;

    const cards = gridRef.current.querySelectorAll("[data-proj-card]");
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      { y: 10, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
  }, [activeCategory]);

  // Animate staged detail panel on selection
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !stageRef.current) return;

    gsap.fromTo(
      stageRef.current,
      { y: 6, opacity: 0.5 },
      {
        y: 0,
        opacity: 1,
        duration: 0.3,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
  }, [stagedProject?.id]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="border-b border-[#E4E2DC] bg-[#FBFBF9]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        {/* Section Header & Filter Bar */}
        <div
          data-proj-reveal
          className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-5 mb-8 border-b border-[#E4E2DC]"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[#52525B]">02</span>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111111]">
              Selected Projects
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 py-1 text-xs font-mono rounded-sm border transition-colors cursor-pointer editorial-focus ${
                    active
                      ? "bg-[#111111] text-[#FBFBF9] border-[#111111]"
                      : "bg-[#F6F5F0] text-[#52525B] border-[#E4E2DC] hover:text-[#111111]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Project Cards Grid */}
        <div
          ref={gridRef}
          data-proj-reveal
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
        >
          {filteredProjects.map((project) => {
            const isSelected = stagedProject?.id === project.id;
            return (
              <button
                key={project.id}
                type="button"
                data-proj-card
                onClick={() => setSelectedId(project.id)}
                className={`text-left p-5 rounded-sm border transition-all cursor-pointer editorial-focus flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#F6F5F0] border-[#111111] shadow-[0_2px_0_0_#111111]"
                    : "bg-[#FBFBF9] border-[#E4E2DC] hover:border-[#111111]/40 hover:bg-[#F6F5F0]/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] text-[#52525B] uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isSelected ? "bg-[#15803D]" : "bg-[#E4E2DC]"
                      }`}
                    />
                  </div>

                  <h3 className="text-base font-semibold text-[#111111] tracking-tight mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#52525B] leading-snug mb-4">
                    {project.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E4E2DC] flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#15803D]">
                    {project.highlight}
                  </span>
                  <span className="font-mono text-[11px] text-[#52525B]">
                    {isSelected ? "Staged" : "Inspect →"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Staged Project Dossier Panel */}
        {stagedProject && (
          <div
            ref={stageRef}
            data-proj-reveal
            className="p-6 sm:p-8 bg-[#F6F5F0] border border-[#E4E2DC] rounded-sm mb-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 mb-5 border-b border-[#E4E2DC]">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#15803D] mb-2">
                  <Layers className="w-3.5 h-3.5" />
                  <span>
                    {stagedProject.category} • {stagedProject.highlight}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111111]">
                  {stagedProject.title}{" "}
                  <span className="font-normal text-[#52525B]">
                    — {stagedProject.subtitle}
                  </span>
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {stagedProject.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#111111] text-[#FBFBF9] hover:bg-[#15803D] transition-colors rounded-sm editorial-focus"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 space-y-2.5">
                {stagedProject.bullets.map((bullet, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-[15px] text-[#111111]/90 leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="font-mono text-xs text-[#52525B] mt-1 select-none">
                      —
                    </span>
                    <span>{bullet}</span>
                  </p>
                ))}
              </div>

              <div className="lg:col-span-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#52525B] mb-2.5">
                  Architecture &amp; Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {stagedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-mono bg-[#FBFBF9] border border-[#E4E2DC] text-[#111111] rounded-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Additional Builds & Repositories Strip */}
        <div
          data-proj-reveal
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 bg-[#FBFBF9] border border-[#E4E2DC] rounded-sm text-xs font-mono text-[#52525B]"
        >
          <span>
            More live builds &amp; open-source repositories:
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://flivix.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#111111] hover:text-[#15803D] transition-colors editorial-focus rounded-sm"
            >
              <span>Flivix AI SaaS (flivix.vercel.app)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/pragyann007"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#111111] hover:text-[#15803D] transition-colors editorial-focus rounded-sm"
            >
              <span>github.com/pragyann007</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
