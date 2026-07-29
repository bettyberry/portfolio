"use client";

import { motion, type HTMLMotionProps } from 'framer-motion';
import { Mail, FileText } from 'lucide-react';
// import Link from 'next/link';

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

export const SocialSidebar = () => {
  const icons = [
    { icon: <GithubIcon />, label: 'GitHub', href: 'https://github.com/bettyberry' },
    { icon: <LinkedinIcon />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/betelhem-tekle-0717b4248/' },
    { icon: <TwitterIcon />, label: 'Twitter', href: 'https://twitter.com/betelhem' },
    { icon: <Mail size={18} />, label: 'Email', href: 'mailto:betelhemtekle2021@gmail.com' },
    { icon: <FileText size={18} />, label: 'Resume', href: '/Betelhem_Tekle_CV.pdf' },
  ];

  const iconVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden md:block overflow-visible">
      <motion.div
        className="flex flex-col items-center space-y-6 py-6 px-3 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl overflow-visible"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        {icons.map((item, index) => (
          <motion.div
            key={index}
            variants={iconVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.45, delay: 0.4 + index * 0.08 }}
            whileHover={{ y: -2, scale: 1.05 }}
            className="w-full"
          >
            <a
              href={item.href}
              aria-label={item.label}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center p-2.5 text-muted-foreground hover:text-white transition-colors duration-300 rounded-full hover:bg-white/5 overflow-visible"
            >
              {item.icon}
              <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-0 transition-all duration-200 origin-right bg-black/80 border border-white/10 text-[10px] tracking-widest uppercase font-heading text-white py-1 px-3 rounded-sm whitespace-nowrap pointer-events-none z-50">
                {item.label}
              </span>
            </a>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
