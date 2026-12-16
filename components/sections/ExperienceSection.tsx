"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Award } from "lucide-react";
import data from '@/data/portfolio.json';
import { SocialSidebar } from '@/components/SocialSidebar';

interface ExperienceSectionProps {
  id?: string;
  showSidebar?: boolean;
  embedded?: boolean;
}

export const ExperienceSection = ({ id = 'experience', showSidebar = false, embedded = false }: ExperienceSectionProps) => {
  const experience = data.experience;
  const certifications = data.certifications;

  return (
    <section
      id={id}
      className={`relative w-full min-h-screen bg-[#050506] dot-grid overflow-x-hidden flex flex-col scroll-mt-20 ${
        embedded ? 'border-t border-white/10' : ''
      }`}
    >
      <div
        className={`flex-1 relative z-10 px-5 sm:px-10 md:pl-14 md:pr-20 lg:px-32 ${
          embedded ? 'py-20 sm:py-28' : 'pt-24 sm:pt-28 pb-16 sm:pb-28'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between border-b border-white/5 pb-10 sm:pb-16 mb-14 sm:mb-24 gap-6 sm:gap-8">
            <div className="flex flex-col">
              <span className="text-gray-500 font-mono text-xs tracking-[0.2em] uppercase mb-5 sm:mb-8">
                /02 — CAREER
              </span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold tracking-tight text-white leading-[0.95]"
              >
                Experience
              </motion.h2>
            </div>
            <div className="max-w-xs pb-1 sm:pb-3">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-gray-400 text-sm leading-relaxed"
              >
                Companies I've worked with, products I've helped build, and the impact I've delivered through engineering.
              </motion.p>
            </div>
          </div>

          {/* Experience List */}
          <div className="flex flex-col space-y-16 sm:space-y-24 lg:space-y-32">
            {experience.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col lg:flex-row gap-6 sm:gap-10 lg:gap-16"
              >
                {/* Left: Duration */}
                <div className="lg:w-32 shrink-0 pt-1 sm:pt-2">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-gray-500 whitespace-pre-line leading-relaxed uppercase">
                    {exp.duration}
                  </div>
                </div>

                {/* Middle: Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-2">
                    <h3 className="text-2xl sm:text-4xl md:text-5xl font-heading text-white tracking-tight">{exp.company}</h3>
                    {exp.type && (
                      <span className="border border-white/10 text-gray-400 text-[9px] font-mono tracking-[0.2em] px-2.5 py-1 uppercase rounded-sm">
                        {exp.type}
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg text-gray-300 mb-1">{exp.role}</h4>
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
                <div className="lg:w-72 shrink-0 mt-6 lg:mt-0 pt-6 lg:pt-2 border-t border-white/5 lg:border-t-0 lg:border-l lg:border-white/5 lg:pl-12">
                  {exp.stats && exp.stats.length > 0 ? (
                    <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:gap-y-12">
                      {exp.stats.map((stat, i) => (
                        <div key={i} className="flex flex-col">
                          <span className="text-2xl sm:text-3xl font-heading text-white mb-1 sm:mb-2">{stat.value}</span>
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

          {/* Certifications & Achievements Subsection */}
          <div className="border-t border-white/10 mt-20 sm:mt-28 lg:mt-32 pt-14 sm:pt-20">
            <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between border-b border-white/5 pb-10 sm:pb-12 mb-12 sm:mb-16 gap-6">
              <div className="flex flex-col">
                <span className="text-[#a5b4fc] font-mono text-xs tracking-[0.2em] uppercase mb-4 sm:mb-6 inline-flex items-center gap-2">
                  <Award className="w-3.5 h-3.5" />
                  <span>/02B — HONORS &amp; CREDENTIALS</span>
                </span>
                <h2 className="text-3xl sm:text-4xl font-heading font-extrabold tracking-tight text-white leading-[0.98]">
                  Certifications &amp; Hackathons
                </h2>
              </div>
              <p className="max-w-xs text-gray-400 text-sm leading-relaxed">
                Verified hackathon participation credentials and innovation recognitions.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
              {certifications.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col border-b border-white/10 pb-8"
                >
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${cert.title} certificate`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-[#08080a] border border-white/10 group-hover:border-[#a5b4fc]/50 transition-colors duration-300 mb-6"
                  >
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </a>

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#a5b4fc]">
                      {cert.badge}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-gray-500">
                      {cert.date} · {cert.location}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white tracking-tight mb-2 group-hover:text-[#a5b4fc] transition-colors">
                    {cert.title}
                  </h3>

                  <p className="font-mono text-[11px] text-gray-500 mb-3">
                    {cert.issuer}
                  </p>

                  <p className="text-sm text-gray-400 leading-relaxed mb-6 flex-1">
                    {cert.description}
                  </p>

                  <div className="pt-2">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-heading font-bold text-xs tracking-[0.2em] uppercase text-white hover:text-[#a5b4fc] transition-colors"
                    >
                      <span>View Certificate</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#a5b4fc] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showSidebar && (
        <div className="pb-10 md:pb-0">
          <SocialSidebar />
        </div>
      )}
    </section>
  );
};
