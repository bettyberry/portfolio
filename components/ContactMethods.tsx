import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const methods = [
  { label: 'Email', value: 'betelhemtekle2021@gmail.com', href: 'mailto:betelhemtekle2021@gmail.com' },
  { label: 'LinkedIn', value: '/in/betelhem-tekle-0717b4248', href: 'https://www.linkedin.com/in/betelhem-tekle-0717b4248/' },
  { label: 'GitHub', value: '/bettyberry', href: 'https://github.com/bettyberry' },
  { label: 'Telegram', value: '@Z_Saintgebriel', href: 'https://t.me/Z_Saintgebriel' },
  { label: 'Resume', value: 'Download', href: '/Betelhem_Tekle_CV.pdf' },
];

export const ContactMethods: React.FC = () => (
  <motion.ul
    initial="hidden"
    animate="visible"
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.08 } },
    }}
    className="flex flex-col gap-4 mt-6"
    aria-label="Contact methods"
  >
    {methods.map((m, i) => (
      <motion.li
        key={i}
        variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}
        whileHover={{ x: 4 }}
        className="group"
      >
        <a
          href={m.href}
          download={m.href.endsWith('.pdf') ? 'Betelhem_Tekle_CV.pdf' : undefined}
          target={m.href.startsWith('http') ? '_blank' : undefined}
          rel={m.href.startsWith('http') ? 'noopener noreferrer' : undefined}
          className="inline-flex items-center space-x-2 text-lg font-heading text-gray-300 hover:text-white transition-colors"
        >
          <span>{m.label}:</span>
          <span className="font-medium text-foreground group-hover:underline">{m.value}</span>
          <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
        </a>
      </motion.li>
    ))}
  </motion.ul>
);
