"use client";

import { motion } from "framer-motion";
import data from '@/data/portfolio.json';
import { SocialSidebar } from '@/components/SocialSidebar';

export default function Experience() {
  const experience = data.experience;

  return (
    <section className="relative w-full min-h-screen bg-[#050506] dot-grid overflow-hidden flex">
      <div className="flex-1 overflow-y-auto no-scrollbar relative z-10 px-8 sm:px-12 md:px-20 lg:px-32 pt-28 pb-32">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between border-b border-white/5 pb-16 mb-24 gap-8">
            <div className="flex flex-col">
              <span className="text-gray-500 font-mono text-xs tracking-[0.2em] uppercase mb-8">
                /02 — CAREER
              </span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl md:text-5xl font-heading font-extrabold tracking-tight text-white leading-[0.9]"
              >
                Experience
              </motion.h1>
            </div>
            <div className="max-w-xs pb-3">
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-gray-400 text-sm leading-relaxed"
              >
                Companies I've worked with, products I've helped build, and the impact I've delivered through engineering.
              </motion.p>
            </div>
          </div>

          {/* Experience List */}
          <div className="flex flex-col space-y-32">
            {experience.map((exp, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col lg:flex-row gap-12 lg:gap-16"
              >
                {/* Left: Duration */}
                <div className="lg:w-32 shrink-0 pt-2">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-gray-500 whitespace-pre-line leading-relaxed uppercase">
                    {exp.duration}
                  </div>
                </div>

                {/* Middle: Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-4 mb-2">
                    <h2 className="text-4xl md:text-5xl font-heading text-white tracking-tight">{exp.company}</h2>
                    {exp.type && (
                      <span className="border border-white/10 text-gray-400 text-[9px] font-mono tracking-[0.2em] px-2.5 py-1 uppercase rounded-sm">
                        {exp.type}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg text-gray-300 mb-1">{exp.role}</h3>
                  {exp.location && (
                    <div className="text-gray-500 text-sm mb-8">{exp.location}</div>
                  )}

                  <ul className="space-y-4 mb-12 max-w-2xl">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="text-gray-400 text-sm flex gap-4 leading-relaxed">
                        <span className="text-gray-600 mt-1">•</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.tech && exp.tech.length > 0 && (
                    <div className="flex flex-wrap gap-x-5 gap-y-3">
                      {exp.tech.map((t, i) => (
                        <span key={i} className="text-gray-500 font-mono text-[9px] tracking-[0.2em] uppercase">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: Stats */}
                <div className="lg:w-72 shrink-0 mt-8 lg:mt-0 pt-2 border-t border-white/5 lg:border-t-0 lg:border-l lg:border-white/5 lg:pl-12">
                  {exp.stats && exp.stats.length > 0 ? (
                    <div className="grid grid-cols-2 gap-x-6 gap-y-12">
                      {exp.stats.map((stat, i) => (
                        <div key={i} className="flex flex-col">
                          <span className="text-3xl font-heading text-white mb-2">{stat.value}</span>
                          <span className="font-mono text-[9px] tracking-[0.2em] text-gray-500 uppercase whitespace-pre-line leading-relaxed">
                            {stat.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <SocialSidebar />
    </section>
  );
}
