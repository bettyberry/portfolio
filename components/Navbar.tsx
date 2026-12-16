"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navItems = [
  { name: 'HOME', href: '/#home', sectionId: 'home', route: '/' },
  { name: 'ABOUT', href: '/#about', sectionId: 'about', route: '/about' },
  { name: 'PROJECTS', href: '/#projects', sectionId: 'projects', route: '/projects' },
  { name: 'EXPERIENCE', href: '/#experience', sectionId: 'experience', route: '/experience' },
  { name: 'CONTACT', href: '/#contact', sectionId: 'contact', route: '/contact' },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Scroll-spy for the single-page sections on `/`
  useEffect(() => {
    if (pathname !== '/') return;

    const sectionIds = navItems.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          // Pick the section closest to the top of the viewport
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent, sectionId: string) => {
    setMobileOpen(false);
    if (pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        e.preventDefault();
        setActiveSection(sectionId);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const isActive = (item: (typeof navItems)[number]) => {
    if (pathname === '/') return activeSection === item.sectionId;
    if (item.route === '/') return false;
    return pathname.startsWith(item.route);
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
        <Link
          href="/#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center shrink-0 hover:brightness-110 transition-all"
          aria-label="Betelhem Tekle Home"
        >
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
            const active = isActive(item);
            return (
              <li key={item.name} className="relative">
                <Link
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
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
          <Link href="/#contact" onClick={(e) => handleNavClick(e, 'contact')}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-4 sm:px-6 py-2 sm:py-2.5 bg-primary text-primary-foreground font-heading font-bold text-[11px] sm:text-xs tracking-widest rounded-sm hover:opacity-90 transition-opacity duration-300 whitespace-nowrap cursor-pointer"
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
                const active = isActive(item);
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.sectionId)}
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
