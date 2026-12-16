"use client";

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import data from '@/data/portfolio.json';
import { SocialSidebar } from '@/components/SocialSidebar';
import { ProjectExhibit, type ExhibitionProject } from '@/components/ProjectExhibit';
import { ProjectLightbox } from '@/components/ProjectLightbox';

type DisciplineFilter = 'all' | 'fullstack' | 'ai' | 'impact';

const FILTERS: { key: DisciplineFilter; label: string }[] = [
  { key: 'all', label: 'All Exhibits' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'ai', label: 'AI & ML' },
  { key: 'impact', label: 'Impact & Care' },
];

interface ProjectsSectionProps {
  id?: string;
  showSidebar?: boolean;
  embedded?: boolean;
}

export const ProjectsSection = ({ id = 'projects', showSidebar = false, embedded = false }: ProjectsSectionProps) => {
  const projects = data.projects as ExhibitionProject[];
  const [activeFilter, setActiveFilter] = useState<DisciplineFilter>('all');
  const [previewProject, setPreviewProject] = useState<ExhibitionProject | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    if (activeFilter === 'ai') {
      return projects.filter((p) =>
        p.tags.some((t) => ['AI', 'ML Engineer', 'Recommendation System', 'Search'].includes(t))
      );
    }
    if (activeFilter === 'impact') {
      return projects.filter((p) =>
        p.tags.some((t) => ['NGO', 'Well-Being', 'Healing-First', 'Safety'].includes(t))
      );
    }
    return projects.filter((p) =>
      p.tags.some((t) => ['Next.js', 'TypeScript', 'Node.js', 'Express.js', 'Express', 'MongoDB'].includes(t))
    );
  }, [activeFilter, projects]);

  const scrollToExhibit = (exhibitId: string) => {
    const el = document.getElementById(`exhibit-${exhibitId}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id={id}
      className={`relative w-full min-h-screen bg-[#050506] text-[#f4f4f5] dot-grid overflow-x-hidden scroll-mt-20 ${
        embedded ? 'border-t border-white/10' : 'pb-12 md:pb-0'
      }`}
    >
      <div
        className={`relative z-10 px-5 sm:px-10 md:pl-14 md:pr-20 lg:px-28 xl:px-32 ${
          embedded ? 'py-20 sm:py-28' : 'pt-24 sm:pt-28 pb-20 sm:pb-28'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          {/* Swiss Editorial Masthead */}
          <header className="pb-10 sm:pb-14">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
              <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#a5b4fc]">
                /01 — PRODUCT EXHIBITION
              </span>
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717a]">
                {String(visibleProjects.length).padStart(2, '0')} Curated Works
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7 text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight text-white leading-[0.95]"
              >
                Featured <br className="hidden sm:block" />
                <span className="text-[#a5b4fc]">Projects</span>
              </motion.h2>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: 0.15, duration: 0.75 }}
                className="lg:col-span-5 space-y-5"
              >
                <p className="text-sm sm:text-base text-[#94a3b8] leading-relaxed">
                  An asymmetric exhibition of engineered products—spanning full-stack commerce, social-impact web platforms, well-being tools, and applied machine learning.
                </p>

                {/* Minimal Editorial Discipline Filter */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4">
                  {FILTERS.map((filter) => {
                    const active = activeFilter === filter.key;
                    return (
                      <button
                        key={filter.key}
                        type="button"
                        onClick={() => setActiveFilter(filter.key)}
                        className={`relative pb-1 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                          active ? 'text-white' : 'text-[#71717a] hover:text-[#a1a1aa]'
                        }`}
                      >
                        {filter.label}
                        {active && (
                          <motion.span
                            layoutId="exhibition-filter-line"
                            className="absolute left-0 right-0 bottom-0 h-px bg-[#a5b4fc]"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Interactive Curatorial Quick-Index Strip */}
            <nav
              aria-label="Project exhibition index"
              className="mt-10 pt-4 border-t border-white/10 flex items-center gap-6 overflow-x-auto no-scrollbar"
            >
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#71717a] shrink-0">
                Index
              </span>
              {visibleProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => scrollToExhibit(project.id)}
                  className="group inline-flex items-baseline gap-2 shrink-0 py-1 text-left cursor-pointer"
                >
                  <span className="font-mono text-[10px] text-[#a5b4fc] group-hover:text-white transition-colors">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-heading text-xs tracking-wide text-[#a1a1aa] group-hover:text-white transition-colors whitespace-nowrap">
                    {project.title.split('—')[0].trim()}
                  </span>
                </button>
              ))}
            </nav>
          </header>

          {/* Editorial Project Plates */}
          <div className="space-y-16 sm:space-y-24 lg:space-y-28">
            {visibleProjects.map((project, idx) => (
              <ProjectExhibit
                key={project.id}
                project={project}
                index={idx}
                onPreview={setPreviewProject}
              />
            ))}
          </div>
        </div>
      </div>

      {showSidebar && <SocialSidebar />}

      <ProjectLightbox
        project={previewProject}
        projects={visibleProjects}
        onClose={() => setPreviewProject(null)}
        onSelect={setPreviewProject}
      />
    </section>
  );
};
