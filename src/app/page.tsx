import React from "react";
import Hero from "@/components/custom/Hero";
import Experience from "@/components/custom/Experience";
import Projects from "@/components/custom/Projects";
import Skills from "@/components/custom/Skills";
import Credentials from "@/components/custom/Credentials";

export default function HomePage() {
  return (
    <div className="bg-[#FBFBF9] text-[#111111]">
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <Credentials />
    </div>
  );
}
