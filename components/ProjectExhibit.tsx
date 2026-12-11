"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Maximize2 } from 'lucide-react';

export type ExhibitionProject = {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
};

export type ExhibitMeta = {
  discipline: string;
  role: string;
  glow: string;
};

export const EXHIBIT_META: Record<string, ExhibitMeta> = {
  melad: {
    discipline: 'E-Commerce / Publishing',
    role: 'Full-Stack Developer',
    glow: 'rgba(165, 180, 252, 0.14)',
  },
  bona: {
    discipline: 'Nonprofit / Outreach',
    role: 'Web Developer',
    glow: 'rgba(52, 211, 153, 0.11)',
  },
  'pms-pmdd': {
    discipline: 'Health / Emotional Care',
    role: 'Product Developer',
    glow: 'rgba(192, 132, 252, 0.13)',
  },
  emye: {
    discipline: 'Safety / Healing-First',
    role: 'Contributor',
    glow: 'rgba(167, 139, 250, 0.14)',
  },
  'collab-research': {
    discipline: 'Academic / ML Systems',
    role: 'Frontend & ML Engineer',
    glow: 'rgba(129, 140, 248, 0.15)',
  },
  irs: {
    discipline: 'Search / Information Retrieval',
    role: 'System Developer',
    glow: 'rgba(165, 180, 252, 0.14)',
  },
  attendance: {
    discipline: 'Education / Operations',
    role: 'Frontend Developer',
    glow: 'rgba(45, 212, 191, 0.11)',
  },
};

type LayoutVariant = 'monograph' | 'reversed' | 'broadsheet' | 'offset';

const LAYOUT_ROTATION: LayoutVariant[] = [
  'monograph',
  'reversed',
  'broadsheet',
  'offset',
];

interface ProjectExhibitProps {
  project: ExhibitionProject;
  index: number;
  onPreview: (project: ExhibitionProject) => void;
}

/**
 * Renders a single unboxed editorial project exhibit in an alternating
 * Swiss-grid layout with oversized typography and interactive image preview.
 */
export const ProjectExhibit = ({ project, index, onPreview }: ProjectExhibitProps) => {
  const variant = LAYOUT_ROTATION[index % LAYOUT_ROTATION.length];
  const plateNumber = String(index + 1).padStart(2, '0');
  const meta = EXHIBIT_META[project.id] ?? {
    discipline: 'Software Engineering',
    role: 'Developer',
    glow: 'rgba(165, 180, 252, 0.12)',
  };

  const visualBlock = (aspectClass: string) => (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      {/* Restrained per-exhibit ambient glow */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-sm blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{ background: `radial-gradient(circle at center, ${meta.glow}, transparent 70%)` }}
      />

      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#08080a] border border-white/10 group-hover:border-[#a5b4fc]/40 transition-colors duration-500`}>
        <Link href={`/projects/${project.id}`} className="block relative w-full h-full">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority={index === 0}
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506]/65 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
        </Link>

        {/* Minimal exhibition plate caption overlay */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 bg-[#050506]/85 border border-white/10 font-mono text-[10px] tracking-[0.2em] uppercase text-[#a1a1aa]">
            Plate {plateNumber} — {project.id}
          </span>

          <button
            type="button"
            onClick={() => onPreview(project)}
            aria-label={`Expand ${project.title} preview`}
            className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#050506]/85 border border-white/15 hover:border-[#a5b4fc]/60 text-white hover:text-[#a5b4fc] font-mono text-[10px] tracking-[0.18em] uppercase transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3 h-3" />
            <span className="hidden sm:inline">Preview</span>
          </button>
        </div>
      </div>
    </motion.div>
  );

  const actionRow = (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
      <Link
        href={`/projects/${project.id}`}
        className="group/link inline-flex items-center gap-2 font-heading font-bold text-xs tracking-[0.2em] uppercase text-white hover:text-[#a5b4fc] transition-colors"
      >
        <span className="relative">
          Examine Case Study
          <span className="absolute left-0 -bottom-1 h-px w-full bg-[#a5b4fc]/50 scale-x-0 group-hover/link:scale-x-100 origin-left transition-transform duration-300" />
        </span>
        <ArrowUpRight className="w-4 h-4 text-[#a5b4fc] transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
      </Link>

      <button
        type="button"
        onClick={() => onPreview(project)}
        className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#71717a] hover:text-white transition-colors cursor-pointer"
      >
        Full Plate ↗
      </button>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.18em] uppercase text-[#a5b4fc] hover:text-white transition-colors"
        >
          <span>Live</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.18em] uppercase text-[#a1a1aa] hover:text-white transition-colors"
        >
          <span>Source</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      )}
    </div>
  );

  const specLines = (
    <div className="border-t border-white/10 pt-4 space-y-2.5 text-xs">
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#71717a] shrink-0">
          Role
        </span>
        <span className="font-sans text-[#e4e4e7] text-right">{meta.role}</span>
      </div>
      <div className="flex items-baseline justify-between gap-4 border-t border-white/5 pt-2.5">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#71717a] shrink-0">
          Stack
        </span>
        <span className="font-mono text-[11px] text-[#a5b4fc] text-right">
          {project.tags.join(' · ')}
        </span>
      </div>
    </div>
  );

  if (variant === 'broadsheet') {
    return (
      <article id={`exhibit-${project.id}`} className="border-t border-white/10 pt-12 sm:pt-16 lg:pt-20">
        {/* Broadsheet Top Title Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-8 sm:mb-10"
        >
          <div className="lg:col-span-3 flex items-baseline gap-4 lg:block">
            <span
              className="block font-heading font-extrabold text-6xl sm:text-7xl lg:text-8xl tracking-tighter leading-none text-transparent select-none"
              style={{ WebkitTextStroke: '1px rgba(165, 180, 252, 0.45)' }}
            >
              {plateNumber}
            </span>
            <span className="block font-mono text-[10px] tracking-[0.22em] uppercase text-[#a5b4fc] lg:mt-3">
              {meta.discipline}
            </span>
          </div>

          <div className="lg:col-span-9">
            <Link href={`/projects/${project.id}`} className="group inline-block">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight text-white group-hover:text-[#a5b4fc] transition-colors leading-[1.02]">
                {project.title}
              </h2>
            </Link>
          </div>
        </motion.div>

        {/* Broadsheet Split Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8">
            {visualBlock('aspect-[4/3] sm:aspect-[16/11]')}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-6 lg:pt-2"
          >
            <p className="text-sm sm:text-base text-[#94a3b8] leading-relaxed">
              {project.description}
            </p>
            {project.longDescription && (
              <p className="text-xs sm:text-sm text-[#71717a] leading-relaxed border-l border-[#a5b4fc]/40 pl-4">
                {project.longDescription}
              </p>
            )}
            {specLines}
            {actionRow}
          </motion.div>
        </div>
      </article>
    );
  }

  if (variant === 'offset') {
    return (
      <article id={`exhibit-${project.id}`} className="border-t border-white/10 pt-12 sm:pt-16 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-start-2 lg:col-span-6">
            {visualBlock('aspect-[4/3] sm:aspect-[5/4]')}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-end justify-between gap-4">
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#a5b4fc]">
                {meta.discipline}
              </span>
              <span
                className="font-heading font-extrabold text-6xl sm:text-7xl tracking-tighter leading-none text-transparent select-none"
                style={{ WebkitTextStroke: '1px rgba(255, 255, 255, 0.22)' }}
              >
                {plateNumber}
              </span>
            </div>

            <Link href={`/projects/${project.id}`} className="group block">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold tracking-tight text-white group-hover:text-[#a5b4fc] transition-colors leading-[1.06]">
                {project.title}
              </h2>
            </Link>

            <p className="text-sm sm:text-base text-[#94a3b8] leading-relaxed">
              {project.description}
            </p>
            {project.longDescription && (
              <p className="text-xs sm:text-sm text-[#71717a] leading-relaxed border-l border-[#a5b4fc]/40 pl-4">
                {project.longDescription}
              </p>
            )}
            {specLines}
            {actionRow}
          </motion.div>
        </div>
      </article>
    );
  }

  const isReversed = variant === 'reversed';

  return (
    <article id={`exhibit-${project.id}`} className="border-t border-white/10 pt-12 sm:pt-16 lg:pt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Visual Showcase */}
        <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
          {visualBlock(isReversed ? 'aspect-[4/3] sm:aspect-[5/4]' : 'aspect-[4/3] sm:aspect-[16/11]')}
        </div>

        {/* Editorial Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`lg:col-span-5 space-y-6 ${isReversed ? 'lg:order-1 lg:pt-4' : 'lg:order-2 lg:pt-6'}`}
        >
          <div className="flex items-baseline justify-between gap-4">
            <span
              className="font-heading font-extrabold text-6xl sm:text-7xl lg:text-8xl tracking-tighter leading-none text-transparent select-none"
              style={{ WebkitTextStroke: '1px rgba(165, 180, 252, 0.45)' }}
            >
              {plateNumber}
            </span>
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#a5b4fc] text-right">
              {meta.discipline}
            </span>
          </div>

          <Link href={`/projects/${project.id}`} className="group block">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold tracking-tight text-white group-hover:text-[#a5b4fc] transition-colors leading-[1.06]">
              {project.title}
            </h2>
          </Link>

          <p className="text-sm sm:text-base text-[#94a3b8] leading-relaxed">
            {project.description}
          </p>

          {project.longDescription && (
            <p className="text-xs sm:text-sm text-[#71717a] leading-relaxed border-l border-[#a5b4fc]/40 pl-4">
              {project.longDescription}
            </p>
          )}

          {specLines}
          {actionRow}
        </motion.div>
      </div>
    </article>
  );
};
