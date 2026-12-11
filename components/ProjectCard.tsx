"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';

type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
};

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const { id, title, description, image, tags, liveUrl, githubUrl } = project;

  return (
    <motion.article
      className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-xl flex flex-col h-full"
      whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(255,255,255,0.2)' }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="relative h-48 w-full shrink-0">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover opacity-90 group-hover:opacity-100 transition-opacity"
        />
      </div>
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <h3 className="text-lg sm:text-xl font-heading font-semibold text-white mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground flex-1 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-heading uppercase text-primary bg-primary/10 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-3">
          {liveUrl && (
            <Link href={liveUrl} target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-sm font-heading text-xs transition-colors"
              >
                Live Demo
              </motion.button>
            </Link>
          )}
          {githubUrl && (
            <Link href={githubUrl} target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 border border-primary/30 text-primary rounded-sm font-heading text-xs transition-colors"
              >
                GitHub
              </motion.button>
            </Link>
          )}
          {!liveUrl && !githubUrl && (
            <Link href={`/projects/${id}`}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 border border-primary/30 text-primary rounded-sm font-heading text-xs transition-colors"
              >
                View Details
              </motion.button>
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
};
