"use client";

import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SocialSidebar } from "@/components/SocialSidebar";

export default function Home() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative w-full bg-[#050506] pb-10 md:pb-0">
      <HeroSection id="home" onScrollDown={scrollToAbout} />
      <AboutSection id="about" embedded />
      <ProjectsSection id="projects" embedded />
      <ExperienceSection id="experience" embedded />
      <ContactSection id="contact" embedded />
      <SocialSidebar />
    </div>
  );
}
