"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import data from '@/data/portfolio.json';
import { SocialSidebar } from '@/components/SocialSidebar';
import { EXHIBIT_META, type ExhibitionProject } from '@/components/ProjectExhibit';

export default function ProjectDetail() {
  const params = useParams<{ id: string }>();
  const projects = data.projects as ExhibitionProject[];
  const currentIndex = projects.findIndex((p) => p.id === params?.id);
  const project = currentIndex >= 0 ? projects[currentIndex] : undefined;

  if (!project) {
    return (
      <section className="min-h-screen bg-[#050506] text-[#f4f4f5] dot-grid flex flex-col items-center justify-center gap-4 px-6">
        <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#a5b4fc]">404 — ARCHIVE</span>
        <h1 className="text-2xl font-heading font-bold text-white">Exhibit not found.</h1>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#a5b4fc] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Exhibition</span>
        </Link>
      </section>
    );
  }

  const plateNumber = String(currentIndex + 1).padStart(2, '0');
  const meta = EXHIBIT_META[project.id] ?? {
    discipline: 'Software Engineering',
    role: 'Developer',
    glow: 'rgba(165, 180, 252, 0.12)',
  };

  return (
    <section className="relative min-h-screen bg-[#050506] text-[#f4f4f5] dot-grid overflow-x-hidden pb-12 md:pb-0">
      <div className="px-5 sm:px-10 md:pl-14 md:pr-20 lg:px-28 pt-24 sm:pt-28 pb-20">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-[#a1a1aa] hover:text-[#a5b4fc] transition-colors mb-10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Exhibition</span>
          </Link>

          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-white/10 pb-8 mb-10"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-4">
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#a5b4fc]">
                Plate {plateNumber} — {meta.discipline}
              </span>
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#71717a]">
                {meta.role}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold tracking-tight text-white leading-[1.02]">
              {project.title}
            </h1>
          </motion.header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-8">
              <div
                className="relative aspect-[4/3] w-full overflow-hidden border border-white/10"
                style={{ backgroundColor: meta.frameBg ?? '#08080a' }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  unoptimized
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className={`${meta.contain ? 'object-contain p-4' : 'object-cover'} object-center`}
                />
              </div>

              <div className="border-t border-white/10 pt-6 space-y-4">
                <h2 className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#a5b4fc]">
                  Overview
                </h2>
                <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
                  {project.description}
                </p>
                {project.longDescription && (
                  <p className="text-sm text-[#94a3b8] leading-relaxed border-l border-[#a5b4fc]/40 pl-4">
                    {project.longDescription}
                  </p>
                )}
              </div>

              {(project.liveUrl || project.githubUrl) && (
                <div className="flex flex-wrap gap-4 border-t border-white/10 pt-6">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-sm font-heading font-bold text-xs tracking-widest uppercase hover:opacity-90 transition-opacity"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 border border-primary/30 text-primary rounded-sm font-heading font-bold text-xs tracking-widest uppercase hover:bg-primary/10 transition-colors"
                    >
                      <span>Repository</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-6 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8">
              <div>
                <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#71717a] mb-2">
                  Discipline
                </h3>
                <p className="font-heading text-sm text-white">{meta.discipline}</p>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#71717a] mb-2">
                  Contribution
                </h3>
                <p className="font-heading text-sm text-white">{meta.role}</p>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#71717a] mb-3">
                  Technologies
                </h3>
                <ul className="space-y-1.5 font-mono text-xs text-[#a5b4fc]">
                  {project.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
      <SocialSidebar />
    </section>
  );
}
