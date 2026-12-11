"use client";

import data from '@/data/portfolio.json';
import { SocialSidebar } from '@/components/SocialSidebar';
import { motion } from 'framer-motion';

export default function Skills() {
  const skills = data.skills as Record<string, string[]>;

  return (
    <section className="min-h-screen px-5 sm:px-8 md:pl-12 md:pr-20 lg:px-32 pt-24 sm:pt-28 pb-20 bg-background text-foreground">
      <div className="max-w-6xl mx-auto">
        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold mb-2">Skills</h2>
          <p className="text-sm sm:text-base text-muted-foreground">An opinionated, interactive showcase of technologies.</p>
        </motion.header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <motion.div key={category} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-surface/50 border border-border/30 rounded-xl p-6">
              <h3 className="font-heading font-semibold mb-3">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((tech) => (
                  <div key={tech} className="group relative">
                    <div className="px-3 py-1 bg-muted/10 text-muted rounded text-sm transition-transform transform group-hover:scale-105">
                      {tech}
                    </div>
                    <div className="pointer-events-none absolute left-0 top-full mt-2 scale-0 group-hover:scale-100 transition-transform origin-top bg-surface/70 border border-border/20 text-xs text-muted p-3 rounded shadow-sm w-52">
                      <strong className="text-foreground">{tech}</strong>
                      <p className="text-muted-foreground mt-1">Experienced in {tech} — used it in production-grade systems and open-source components.</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <SocialSidebar />
    </section>
  );
}
