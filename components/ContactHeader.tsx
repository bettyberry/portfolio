import React from 'react';
import { motion } from 'framer-motion';

export const ContactHeader: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: -30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="text-center md:text-left mb-8"
  >
    <h2 className="text-5xl font-heading font-extrabold text-white mb-4">
      Let’s Build Something Meaningful
    </h2>
    <p className="text-lg text-gray-300 max-w-xl">
      I’m open to full‑time, freelance, open‑source, and AI collaborations. If you have an idea that deserves thoughtful design and solid engineering, let’s start a conversation.
    </p>
  </motion.div>
);
