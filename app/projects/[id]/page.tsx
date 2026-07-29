"use client";

import data from '@/data/portfolio.json';
import Image from 'next/image';
import Link from 'next/link';
import { SocialSidebar } from '@/components/SocialSidebar';
import { motion } from 'framer-motion';

type Props = { params: { id: string } };

export default function ProjectDetail({ params }: Props) {
  const id = params.id;
  const project = data.projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">Project not found.</div>
    );
  }

  return (
    <section className="min-h-screen px-6 py-20 lg:px-28 bg-background text-foreground">
      <SocialSidebar />
      <div className="max-w-5xl mx-auto">
        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-3xl font-heading font-extrabold mb-1">{project.title}</h2>
          <p className="text-muted-foreground">{project.tags.join(' • ')}</p>
        </motion.header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="relative h-64 w-full rounded-xl overflow-hidden bg-surface/30 border border-border/20">
              <Image src={project.image} alt={project.title} fill style={{ objectFit: 'cover' }} />
            </div>

            <div className="bg-surface/50 border border-border/30 rounded-xl p-6">
              <h3 className="font-heading font-semibold text-lg mb-2">Overview</h3>
              <p className="text-sm text-muted-foreground">{project.longDescription || project.description}</p>
            </div>

            <div className="flex space-x-4">
              <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <button className="px-5 py-2 bg-primary text-primary-foreground rounded-sm font-heading text-sm">Live Demo</button>
              </Link>
              <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <button className="px-5 py-2 border border-primary/30 text-primary rounded-sm font-heading text-sm">Repository</button>
              </Link>
            </div>
          </div>

          <aside className="md:col-span-1 space-y-4">
            <div className="bg-surface/40 border border-border/20 rounded-xl p-5">
              <h4 className="font-heading font-semibold text-sm text-muted-foreground">Key Features</h4>
              <ul className="mt-3 text-sm text-muted-foreground list-disc list-inside space-y-2">
                <li>High-performance architecture</li>
                <li>Accessibility and responsive design</li>
                <li>Optimized build and image delivery</li>
              </ul>
            </div>

            <div className="bg-surface/40 border border-border/20 rounded-xl p-5">
              <h4 className="font-heading font-semibold text-sm text-muted-foreground">Tech Stack</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span key={t} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">{t}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
