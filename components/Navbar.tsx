"use client";

import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const navItems = [
  { name: 'HOME', href: '/' },
  { name: 'ABOUT', href: '/about' },
  { name: 'PROJECTS', href: '/projects' },
  { name: 'EXPERIENCE', href: '/experience' },
  { name: 'CONTACT', href: '/contact' },
];

export const Navbar = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by waiting for mount
  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-6 bg-transparent"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Brand logo */}
      <Link href="/" className="text-lg font-heading font-bold tracking-widest text-white hover:opacity-80 transition-opacity">
        BT
      </Link>

      {/* Center Navigation Links */}
      <ul className="hidden md:flex space-x-10 text-xs font-heading font-medium tracking-widest text-[#a1a1aa]">
        {navItems.map((item) => (
          <li key={item.name}>
            <Link
              href={item.href}
              className="hover:text-white transition-colors duration-300"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Right Actions */}
      <div className="flex items-center space-x-6">
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="p-2 rounded-full hover:bg-white/5 transition-colors text-[#a1a1aa] hover:text-white"
        >
          <span className="sr-only">Toggle theme</span>
          {mounted && (theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />)}
        </button>
        <Link href="/contact" passHref>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-2.5 bg-primary text-primary-foreground font-heading font-bold text-xs tracking-widest rounded-sm hover:opacity-90 transition-opacity duration-300"
          >
            LET'S TALK
          </motion.button>
        </Link>
      </div>
    </motion.nav>
  );
};
