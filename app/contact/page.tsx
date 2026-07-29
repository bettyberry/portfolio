"use client";

import { ContactForm } from '@/components/ContactForm';
import { SocialSidebar } from '@/components/SocialSidebar';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section className="min-h-screen px-8 py-24 lg:px-32 bg-background text-foreground">
      <SocialSidebar />

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-3xl font-heading font-extrabold mb-2">Get in touch</h2>
          <p className="text-muted-foreground mb-6">I'm available for contract and full-time opportunities. Send a message and I'll reply within 48 hours.</p>

          <div className="space-y-4 text-sm text-muted-foreground">
            <div>
              <strong className="text-foreground">Email:</strong> betelhem@example.com
            </div>
            <div>
              <strong className="text-foreground">LinkedIn:</strong> /in/betelhem
            </div>
            <div>
              <strong className="text-foreground">GitHub:</strong> /betelhem
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
