"use client";

import { motion } from 'framer-motion';
import { Mail, FileText } from 'lucide-react';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
    <path d="M12 1C6.48 1 2 5.48 2 11c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.61.07-.61 1 .07 1.53 1.04 1.53 1.04.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.28.1-2.67 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 5.8c.85.004 1.71.12 2.51.35 1.9-1.29 2.75-1.02 2.75-1.02.55 1.39.2 2.42.1 2.67.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.69.92.69 1.86 0 1.34-.01 2.42-.01 2.75 0 .26.18.57.69.48A9.01 9.01 0 0 0 22 11c0-5.52-4.48-10-10-10z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
    <path d="M6 9H2V21H6V9Z" />
    <path d="M4 3C5.66 3 7 4.34 7 6C7 7.66 5.66 9 4 9C2.34 9 1 7.66 1 6C1 4.34 2.34 3 4 3Z" />
    <path d="M10 21H14V14C14 11.79 15.79 10 18 10C20.21 10 22 11.79 22 14V21H26" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
    <path d="M22 4.01c-.77.34-1.6.57-2.46.68a4.28 4.28 0 0 0 1.88-2.36 8.53 8.53 0 0 1-2.7 1.03 4.24 4.24 0 0 0-7.22 3.86A12.03 12.03 0 0 1 3 3.72a4.24 4.24 0 0 0 1.31 5.66 4.2 4.2 0 0 1-1.92-.53v.05a4.24 4.24 0 0 0 3.4 4.16 4.24 4.24 0 0 1-1.91.07 4.25 4.25 0 0 0 3.96 2.95A8.5 8.5 0 0 1 2 19.54a12.03 12.03 0 0 0 6.52 1.91c7.82 0 12.1-6.48 12.1-12.1 0-.18 0-.35-.01-.52A8.6 8.6 0 0 0 22 4.01Z" />
  </svg>
);

const icons = [
  { icon: <GithubIcon />, label: 'GitHub', href: 'https://github.com/bettyberry' },
  { icon: <LinkedinIcon />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/betelhem-tekle-0717b4248/' },
  { icon: <TwitterIcon />, label: 'Twitter', href: 'https://twitter.com/betelhem' },
  { icon: <Mail size={15} />, label: 'Email', href: 'mailto:betelhemtekle2021@gmail.com' },
  { icon: <FileText size={15} />, label: 'Resume', href: '/Betelhem_Tekle_CV.pdf' },
];

/**
 * Social bar — renders as a centered horizontal pill on mobile (< md)
 * and a fixed vertical pill on the right edge on tablet/desktop (md+).
 */
export const SocialSidebar = () => (
  <motion.div
    className="relative z-30 mx-auto mt-8 w-fit flex flex-row items-center gap-1.5 px-3 py-2 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 shadow-xl md:mt-0 md:mx-0 md:fixed md:right-4 md:top-1/2 md:-translate-y-1/2 md:flex-col md:gap-1 md:px-2 md:py-3"
    initial={{ opacity: 0, x: 16 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.9, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
  >
    {/* "Connect" rotated label on desktop */}
    <span
      className="hidden md:block mb-1 text-[7px] tracking-[0.25em] uppercase font-heading text-white/20 select-none"
      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
    >
      Connect
    </span>

    {/* Divider */}
    <span className="hidden md:block w-px h-4 bg-white/10 mb-1" />

    {icons.map((item, i) => (
      <motion.a
        key={i}
        href={item.href}
        aria-label={item.label}
        download={item.href.endsWith('.pdf') ? 'Betelhem_Tekle_CV.pdf' : undefined}
        target={item.href.startsWith('http') ? '_blank' : undefined}
        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className="group relative flex items-center justify-center w-8 h-8 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200"
        whileHover={{ scale: 1.15, x: -2 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: 8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 + i * 0.07, duration: 0.35 }}
      >
        {item.icon}

        {/* Tooltip — appears to the left on desktop */}
        <span className="hidden md:block pointer-events-none absolute right-full mr-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-150 bg-black/90 border border-white/10 text-[9px] tracking-widest uppercase font-heading text-white py-1 px-2 rounded-sm whitespace-nowrap z-50">
          {item.label}
        </span>
      </motion.a>
    ))}
  </motion.div>
);
