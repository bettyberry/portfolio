// components/Footer.tsx
"use client";
import Link from 'next/link';
import { ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer = () => {
  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface/70 backdrop-blur-sm border-t border-border/30 py-6 px-4 flex flex-col items-center text-center">
      <motion.div
        className="flex space-x-4 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link href="/" className="text-primary font-heading text-xl hover:underline">
          Betelhem Tekle
        </Link>
        <a href="/Betelhem_Tekle_CV.pdf" download="Betelhem_Tekle_CV.pdf" className="text-foreground hover:text-primary transition-colors">
          CV
        </a>
        <a href="mailto:betelhem@example.com" className="text-foreground hover:text-primary transition-colors">
          Email
        </a>
      </motion.div>
      <button
        onClick={backToTop}
        aria-label="Back to top"
        className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
      >
        <ChevronUp size={20} className="text-foreground" />
      </button>
      <p className="text-muted text-sm mt-4">
        © {new Date().getFullYear()} Betelhem Tekle. All rights reserved.
      </p>
    </footer>
  );
};
