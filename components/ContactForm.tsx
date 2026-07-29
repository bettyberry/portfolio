"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return setStatus('error');
    setStatus('sending');

    // Simulate sending (no backend). Replace with API route when available.
    try {
      await new Promise((r) => setTimeout(r, 900));
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      <div>
        <label className="text-sm text-muted-foreground">Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full mt-2 p-3 bg-surface/40 border border-border/20 rounded" />
      </div>

      <div>
        <label className="text-sm text-muted-foreground">Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full mt-2 p-3 bg-surface/40 border border-border/20 rounded" />
      </div>

      <div>
        <label className="text-sm text-muted-foreground">Message</label>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={6} className="w-full mt-2 p-3 bg-surface/40 border border-border/20 rounded" />
      </div>

      <div className="flex items-center space-x-4">
        <button type="submit" disabled={status === 'sending'} className="px-6 py-3 bg-primary text-primary-foreground rounded font-heading font-bold text-sm">
          {status === 'sending' ? 'Sending…' : 'Send Message'}
        </button>

        {status === 'sent' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-foreground">Thanks — I will reply soon.</motion.div>
        )}

        {status === 'error' && <div className="text-sm text-accent">Please fill all fields.</div>}
      </div>
    </form>
  );
}
