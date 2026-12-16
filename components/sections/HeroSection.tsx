"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SocialSidebar } from "@/components/SocialSidebar";
import { useState, useEffect } from "react";
import { ArrowDown } from "lucide-react";

const ROLES = ["FULL STACK SOFTWARE DEVELOPER", "ML ENTHUSIAST", "UI/UX DESIGNER"];

interface HeroSectionProps {
  id?: string;
  showSidebar?: boolean;
  onScrollDown?: () => void;
}

export const HeroSection = ({ id = "home", showSidebar = false, onScrollDown }: HeroSectionProps) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const textVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as any,
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: ["easeOut"] as any } },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.08 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as any,
      },
    },
  };

  return (
    <motion.section
      id={id}
      className="relative w-full min-h-screen bg-[#050506] overflow-x-hidden flex flex-col justify-between pb-8 md:pb-0 scroll-mt-20"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen w-full">
        {/* Left Side: Content & Grid Background */}
        <div className="relative flex flex-col justify-center px-5 sm:px-10 md:px-10 lg:px-16 xl:px-24 pt-28 pb-12 md:pt-24 md:pb-8 dot-grid overflow-hidden md:border-r border-white/5 bg-[#08080a]">
          {/* Watermark outlined background text */}
          <div className="select-none pointer-events-none absolute left-8 top-1/2 -translate-y-1/2 text-[12vw] font-heading font-extrabold text-transparent tracking-widest leading-none opacity-[0.02]" style={{ WebkitTextStroke: "1px rgba(255, 255, 255, 0.8)" }}>
            ENGINEER
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 flex flex-col space-y-8"
          >
            <motion.div variants={textVariants} className="overflow-hidden h-5">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-xs font-heading font-semibold tracking-[0.3em] text-[#a5b4fc]/80 uppercase"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.h1
              variants={textVariants}
              className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-extrabold tracking-tight text-white leading-[0.95]"
            >
              BETELHEM <br className="hidden md:inline" />TEKLE
            </motion.h1>

            <motion.p
              variants={textVariants}
              className="text-sm sm:text-base text-[#94a3b8] max-w-md leading-relaxed font-sans"
            >
              Computer Science graduate building performant web applications with React, Next.js and AI-powered solutions that solve real-world problems.. Specialized in high performance architectures and editorial UI design.
            </motion.p>
            {/* CTAs */}
            <motion.div
              variants={textVariants}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-4"
            >
              {/* Primary CTA */}
              <Link href="/#projects" passHref>
                <motion.button
                  whileHover={{ scale: 1.04, y: -2, boxShadow: "0 0 32px rgba(139,92,246,0.35)" }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-3.5 bg-primary text-primary-foreground font-heading font-bold text-xs tracking-widest rounded-sm shadow-xl hover:opacity-90 transition-all duration-300 uppercase cursor-pointer"
                >
                  VIEW PROJECTS
                </motion.button>
              </Link>
              {/* Secondary CTA — intentionally smaller and quieter */}
              <motion.a
                href="/Betelhem_Tekle_CV.pdf"
                download="Betelhem_Tekle_CV.pdf"
                whileHover={{ scale: 1.03, borderColor: "rgba(255,255,255,0.55)" }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2.5 border border-white/25 text-white/70 hover:text-white font-heading font-semibold text-[10px] tracking-widest rounded-sm transition-all duration-300 uppercase"
              >
                ↓ Download Resume
              </motion.a>
            </motion.div>
          </motion.div>

          {onScrollDown && (
            <button
              type="button"
              onClick={onScrollDown}
              aria-label="Scroll to About section"
              className="hidden md:inline-flex items-center gap-2 absolute bottom-8 left-10 lg:left-16 xl:left-24 font-mono text-[10px] tracking-[0.22em] uppercase text-[#71717a] hover:text-[#a5b4fc] transition-colors cursor-pointer"
            >
              <span>Scroll</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </button>
          )}
        </div>

        {/* Right Side: Portrait Image */}
        <div className="relative w-full min-h-[420px] h-[52vh] sm:h-[58vh] md:h-screen px-5 sm:px-10 md:pl-8 md:pr-20 lg:pl-12 lg:pr-24 pt-4 pb-4 md:pt-20 md:pb-6 bg-black flex items-center justify-center">
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="relative w-full max-w-[360px] sm:max-w-[420px] md:max-w-[440px] lg:max-w-[480px] h-[88%] md:h-[78%] rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_28px_120px_rgba(0,0,0,0.25)]"
          >
            <Image
              src="/portrait.png"
              alt="Betelhem Tekle Portrait"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "cover", objectPosition: "center top" }}
              className="grayscale brightness-90 contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </div>

      {showSidebar && <SocialSidebar />}
    </motion.section>
  );
};
