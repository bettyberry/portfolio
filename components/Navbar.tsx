"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navItems = [
  { name: 'HOME', href: '/' },
  { name: 'ABOUT', href: '/about' },
  { name: 'PROJECTS', href: '/projects' },
  { name: 'EXPERIENCE', href: '/experience' },
  { name: 'CONTACT', href: '/contact' },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Determine the active nav item (exact match for /, prefix match for others)
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 bg-[#050506]/95 backdrop-blur-md border-b border-white/5"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center justify-between px-5 sm:px-8 lg:px-12 py-3.5 sm:py-4">
        {/* Brand logo */}
        <Link href="/" className="flex items-center shrink-0 hover:brightness-110 transition-all" aria-label="Betelhem Tekle Home">
          <Image
            src="/logo.png"
            alt="BT Logo"
            width={56}
            height={56}
            priority
            unoptimized
            className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 object-contain contrast-125 brightness-105 mix-blend-screen"
          />
        </Link>

        {/* Center Navigation Links */}
        <ul className="hidden md:flex md:space-x-6 lg:space-x-10 text-xs font-heading font-medium tracking-widest text-[#a1a1aa]">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.name} className="relative">
                <Link
                  href={item.href}
                  className={`relative block py-1 transition-colors duration-300 ${
                    active ? 'text-white' : 'hover:text-white/80'
                  }`}
                >
                  {item.name}

                  {/* Animated sliding underline — shared layoutId makes it glide between items */}
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-primary"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-4 sm:px-6 py-2 sm:py-2.5 bg-primary text-primary-foreground font-heading font-bold text-[11px] sm:text-xs tracking-widest rounded-sm hover:opacity-90 transition-opacity duration-300 whitespace-nowrap"
            >
              LET&apos;S TALK
            </motion.button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-sm border border-white/10 text-white/80 hover:text-white hover:border-white/25 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-white/5 bg-[#050506]"
          >
            <ul className="flex flex-col px-5 py-4 space-y-1">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between py-3 px-3 rounded-md text-xs font-heading font-semibold tracking-widest transition-colors ${
                        active
                          ? 'bg-primary/10 text-primary'
                          : 'text-[#a1a1aa] hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{item.name}</span>
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
