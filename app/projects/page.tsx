"use client";

import data from '@/data/portfolio.json';
import { SocialSidebar } from '@/components/SocialSidebar';
import { ProjectCard } from '@/components/ProjectCard';
import { motion } from 'framer-motion';

export default function Projects() {
  const projects = data.projects;

  return (
    <section className="min-h-screen px-6 pt-28 pb-20 lg:px-28 bg-background text-foreground">
      <SocialSidebar />
      <div className="max-w-7xl mx-auto">
        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-4xl font-heading font-extrabold mb-2">Featured Projects</h2>
          <p className="text-muted-foreground">Selected case studies and deliverables.</p>
        </motion.header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project as any} />
          ))}
        </div>
      </div>
    </section>
  );
}
