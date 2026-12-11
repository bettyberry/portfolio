"use client";

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { ExhibitionProject } from '@/components/ProjectExhibit';

interface ProjectLightboxProps {
  project: ExhibitionProject | null;
  projects: ExhibitionProject[];
  onClose: () => void;
  onSelect: (project: ExhibitionProject) => void;
}

/**
 * Full-screen editorial lightbox for inspecting uncropped project plates
 * with keyboard navigation (Escape, ArrowLeft, ArrowRight).
 */
export const ProjectLightbox = ({
  project,
  projects,
  onClose,
  onSelect,
}: ProjectLightboxProps) => {
  const currentIndex = project ? projects.findIndex((p) => p.id === project.id) : -1;

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && projects.length > 1) {
        onSelect(projects[(currentIndex + 1) % projects.length]);
      }
      if (e.key === 'ArrowLeft' && projects.length > 1) {
        onSelect(projects[(currentIndex - 1 + projects.length) % projects.length]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, currentIndex, projects, onClose, onSelect]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#050506]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 lg:p-10"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 border-b border-white/10 pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <span className="block font-mono text-[10px] tracking-[0.22em] uppercase text-[#a5b4fc]">
                Plate {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
              <h3 className="text-base sm:text-xl font-heading font-bold text-white truncate">
                {project.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="p-2 border border-white/15 hover:border-[#a5b4fc]/60 text-white hover:text-[#a5b4fc] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Center Image Stage */}
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex-1 w-full max-w-4xl mx-auto my-4 sm:my-6"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-contain"
            />
          </motion.div>

          {/* Bottom Controls */}
          <div
            className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onSelect(projects[(currentIndex - 1 + projects.length) % projects.length])}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 hover:border-[#a5b4fc]/60 font-mono text-[10px] tracking-[0.2em] uppercase text-white hover:text-[#a5b4fc] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => onSelect(projects[(currentIndex + 1) % projects.length])}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 hover:border-[#a5b4fc]/60 font-mono text-[10px] tracking-[0.2em] uppercase text-white hover:text-[#a5b4fc] transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <Link
              href={`/projects/${project.id}`}
              onClick={onClose}
              className="inline-flex items-center gap-2 font-heading font-bold text-xs tracking-[0.2em] uppercase text-[#a5b4fc] hover:text-white transition-colors"
            >
              <span>Open Case Study</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
