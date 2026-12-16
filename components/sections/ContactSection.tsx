"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SocialSidebar } from '@/components/SocialSidebar';
import { ArrowUpRight, CheckCircle } from 'lucide-react';

const contactLinks = [
  { label: 'Email', value: 'betelhemtekle2021@gmail.com', href: 'mailto:betelhemtekle2021@gmail.com' },
  { label: 'LinkedIn', value: '/in/betelhem-tekle', href: 'https://www.linkedin.com/in/betelhem-tekle-0717b4248/' },
  { label: 'GitHub', value: '/bettyberry', href: 'https://github.com/bettyberry' },
  { label: 'Telegram', value: '@Z_Saintgebriel', href: 'https://t.me/Z_Saintgebriel' },
  { label: 'Resume', value: 'Download PDF', href: '/Betelhem_Tekle_CV.pdf' },
];

interface ContactSectionProps {
  id?: string;
  showSidebar?: boolean;
  embedded?: boolean;
}

export const ContactSection = ({ id = 'contact', showSidebar = false, embedded = false }: ContactSectionProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return setStatus('error');
    setStatus('sending');
    try {
      await new Promise((r) => setTimeout(r, 900));
      setStatus('sent');
      setName(''); setEmail(''); setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id={id}
      className={`relative w-full min-h-screen bg-[#050506] dot-grid overflow-x-hidden pb-10 md:pb-0 scroll-mt-20 ${
        embedded ? 'border-t border-white/10' : ''
      }`}
    >
      <div
        className={`relative z-10 px-5 sm:px-10 md:pl-14 md:pr-20 lg:px-32 ${
          embedded ? 'py-20 sm:py-28' : 'pt-24 sm:pt-28 pb-16 sm:pb-32'
        }`}
      >
        <div className="max-w-6xl mx-auto">

          {/* ── Header ── */}
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between border-b border-white/5 pb-10 sm:pb-16 mb-12 sm:mb-20 gap-6 sm:gap-8">
            <div className="flex flex-col">
              <span className="text-gray-500 font-mono text-xs tracking-[0.2em] uppercase mb-4 sm:mb-6">
                /03 — CONTACT
              </span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold tracking-tight text-white leading-[0.95]"
              >
                Let's Work<br />Together
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="max-w-xs text-gray-400 text-sm leading-relaxed pb-1"
            >
              Open to full-time roles, freelance projects, open-source collabs, and AI work. If you have an idea — let's talk.
            </motion.p>
          </div>

          {/* ── Body: two columns ── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 xl:gap-32">

            {/* Left — links + availability */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="flex flex-col gap-12"
            >
              {/* Availability */}
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-gray-500 uppercase mb-5 block">
                  Availability
                </span>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-white text-sm font-heading font-medium">Open to opportunities</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {['Full-Time', 'Freelance', 'Remote', 'Open Source', 'AI Projects'].map((tag) => (
                    <span key={tag} className="border border-white/8 text-gray-400 font-mono text-[9px] tracking-[0.15em] px-2.5 py-1 uppercase rounded-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact links */}
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-gray-500 uppercase mb-5 block">
                  Direct
                </span>
                <ul className="flex flex-col divide-y divide-white/5">
                  {contactLinks.map((m, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ delay: 0.1 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <a
                        href={m.href}
                        download={m.href.endsWith('.pdf') ? 'Betelhem_Tekle_CV.pdf' : undefined}
                        target={m.href.startsWith('http') ? '_blank' : undefined}
                        rel={m.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="group flex items-center justify-between gap-2 py-4 text-gray-400 hover:text-white transition-colors duration-200"
                      >
                        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-gray-500 w-16 sm:w-20 shrink-0">{m.label}</span>
                        <span className="text-xs sm:text-sm font-heading flex-1 min-w-0 text-right break-all sm:break-normal group-hover:text-white transition-colors">{m.value}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 ml-1 sm:ml-3 opacity-70 sm:opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right — form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-gray-500 uppercase mb-8 block">
                Send a Message
              </span>
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-[0.2em] uppercase text-gray-500">Name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors duration-200"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-[0.2em] uppercase text-gray-500">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors duration-200"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] tracking-[0.2em] uppercase text-gray-500">Message</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full bg-transparent border-b border-white/10 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors duration-200 resize-none"
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-3 bg-white text-black font-heading font-bold text-xs tracking-widest uppercase rounded-sm hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send Message'}
                  </motion.button>

                  <AnimatePresence>
                    {status === 'sent' && (
                      <motion.div
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-emerald-400 text-sm"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span>Sent!</span>
                      </motion.div>
                    )}
                    {status === 'error' && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-xs font-mono">
                        Fill in all fields.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </motion.div>

          </div>
        </div>
      </div>

      {showSidebar && <SocialSidebar />}
    </section>
  );
};
