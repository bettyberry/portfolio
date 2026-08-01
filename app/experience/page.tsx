"use client";

import { useState } from "react";
import data from '@/data/portfolio.json';
import { SocialSidebar } from '@/components/SocialSidebar';
import { motion } from 'framer-motion';
import { ExperienceNav } from '@/components/ExperienceNav';
import { ExperienceDetail } from '@/components/ExperienceDetail';

export default function Experience() {
  const experience = data.experience;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeExp = experience[activeIndex];

  return (
    <section className="min-h-screen px-8 py-24 lg:px-32 bg-gray-950 text-foreground relative overflow-hidden">
      {/* Subtle radial background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-gray-950 to-gray-950 pointer-events-none" />
      <SocialSidebar />
      <div className="relative max-w-7xl mx-auto z-10 flex flex-col lg:flex-row gap-12 p-4">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center lg:text-left"
        >
          <h2 className="text-5xl font-heading font-extrabold text-white mb-4">
            Experience
          </h2>
          <p className="text-lg text-gray-300">
            A curated journey of impact and craftsmanship.
          </p>
        </motion.header>

        {/* Navigation rail */}
        <ExperienceNav
          items={experience.map((e) => ({ company: e.company, role: e.role }))}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
        />

        {/* Detail view */}
        <ExperienceDetail experience={activeExp} />
      </div>
    </section>
  );
}
