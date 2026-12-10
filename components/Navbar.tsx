"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'HOME', href: '/' },
  { name: 'ABOUT', href: '/about' },
  { name: 'PROJECTS', href: '/projects' },
  { name: 'EXPERIENCE', href: '/experience' },
  { name: 'CONTACT', href: '/contact' },
];

export const Navbar = () => {
  const pathname = usePathname();

  // Determine the active nav item (exact match for /, prefix match for others)
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-12 py-4 bg-[#050506] border-b border-white/5"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Brand logo */}
      <Link href="/" className="flex items-center shrink-0 hover:brightness-110 transition-all" aria-label="Betelhem Tekle Home">
        <Image
          src="/logo.png"
          alt="BT Logo"
          width={56}
          height={56}
          priority
          unoptimized
          className="h-12 w-12 shrink-0 object-contain contrast-125 brightness-105 mix-blend-screen"
        />
      </Link>

      {/* Center Navigation Links */}
      <ul className="hidden md:flex space-x-10 text-xs font-heading font-medium tracking-widest text-[#a1a1aa]">
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <li key={item.name} className="relative">
              <Link
                href={item.href}
                className={`relative block py-1 transition-colors duration-300 ${active ? 'text-white' : 'hover:text-white/80'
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
      <div className="flex items-center space-x-6">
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
