"use client";

import data from '@/data/portfolio.json';
import { SocialSidebar } from '@/components/SocialSidebar';
import { motion } from 'framer-motion';

export default function Experience() {
  const experience = data.experience;

  return (
    <section className="min-h-screen px-8 py-24 lg:px-32 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-foreground relative overflow-hidden">
      {/* Background glass effect */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm pointer-events-none" />
      <SocialSidebar />
      <div className="relative max-w-5xl mx-auto z-10">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h2 className="text-5xl font-heading font-extrabold text-white mb-4">Experience</h2>
          <p className="text-lg text-gray-300">Selected roles and impact highlights.</p>
        </motion.header>

        <div className="space-y-8">
          {experience.map((item) => (
            <motion.article
              key={item.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div>
                  <h3 className="font-heading font-semibold text-2xl text-white mb-1">{item.role}</h3>
                  <p className="text-sm text-gray-400">
                    {item.company} · {item.duration}{item.location ? ` · ${item.location}` : ''}
                  </p>
                </div>
                {item.tech && item.tech.length > 0 && (
                  <div className="text-sm text-gray-300">
                    <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-heading">
                      {item.tech.join(' • ')}
                    </span>
                  </div>
                )}
              </div>
              <ul className="mt-4 list-disc list-inside space-y-2 text-gray-300 text-sm">
                {item.achievements.map((ach, i) => (
                  <li key={i}>{ach}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
