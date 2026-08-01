import React from 'react';
import { motion } from 'framer-motion';

type Experience = {
  company: string;
  role: string;
  duration: string;
  location?: string;
  achievements: string[];
  tech?: string[];
};

interface ExperienceDetailProps {
  experience: Experience;
}

export const ExperienceDetail: React.FC<ExperienceDetailProps> = ({ experience }) => {
  return (
    <motion.article
      key={experience.company}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="flex-1 prose prose-invert max-w-none"
    >
      <header className="mb-6">
        <h3 className="font-heading text-3xl text-white mb-2">{experience.role}</h3>
        <p className="text-sm text-gray-400">
          {experience.company} · {experience.duration}
          {experience.location ? ` · ${experience.location}` : ''}
        </p>
      </header>

      {experience.tech && experience.tech.length > 0 && (
        <div className="mb-4 text-sm text-gray-300">
          <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-heading">
            {experience.tech.join(' • ')}
          </span>
        </div>
      )}

      <ul className="list-disc space-y-2 text-gray-300 text-base">
        {experience.achievements.map((ach, i) => (
          <li key={i}>{ach}</li>
        ))}
      </ul>
    </motion.article>
  );
};
