import React from "react";
import Hero from "@/components/custom/Hero";
import Experience from "@/components/custom/Experience";
import Projects from "@/components/custom/Projects";
import Skills from "@/components/custom/Skills";
import LearningAndExtras from "@/components/custom/LearningAndExtras";
import Credentials from "@/components/custom/Credentials";

export default function HomePage() {
  return (
    <div className="bg-[#F3EFE6] text-[#121212]">
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <LearningAndExtras />
      <Credentials />
    </div>
  );
}
