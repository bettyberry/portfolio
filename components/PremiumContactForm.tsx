import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export const PremiumContactForm: React.FC = () => {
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
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  const fieldVariant = {
    hidden: { opacity: 0, y: 10 },
    visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08 } }),
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-6">
      <motion.div variants={fieldVariant} initial="hidden" animate="visible" custom={0}>
        <label className="block text-sm text-muted-foreground mb-2">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 bg-surface/40 border border-border/20 rounded focus:outline-none focus:ring-2 focus:ring-primary transition"
          placeholder="Your name"
        />
      </motion.div>

      <motion.div variants={fieldVariant} initial="hidden" animate="visible" custom={1}>
        <label className="block text-sm text-muted-foreground mb-2">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 bg-surface/40 border border-border/20 rounded focus:outline-none focus:ring-2 focus:ring-primary transition"
          placeholder="you@example.com"
        />
      </motion.div>

      <motion.div variants={fieldVariant} initial="hidden" animate="visible" custom={2}>
        <label className="block text-sm text-muted-foreground mb-2">Message</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className="w-full p-3 bg-surface/40 border border-border/20 rounded focus:outline-none focus:ring-2 focus:ring-primary transition"
          placeholder="Tell me about your project..."
        />
      </motion.div>

      <motion.div variants={fieldVariant} initial="hidden" animate="visible" custom={3} className="flex items-center space-x-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="px-6 py-3 bg-primary text-primary-foreground rounded font-heading font-bold text-sm hover:bg-primary/90 transition"
        >
          {status === 'sending' ? 'Sending…' : 'Send Message'}
        </button>
        <AnimatePresence>
          {status === 'sent' && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="flex items-center text-primary"
            >
              <CheckCircle className="w-5 h-5 mr-1" />
              <span className="text-sm">Message sent! 🎉</span>
            </motion.div>
          )}
          {status === 'error' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-accent">
              Please fill in all fields.
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </form>
  );
};
