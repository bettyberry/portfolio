import React from 'react';
import { motion } from 'framer-motion';

type AvailabilityItem = {
  label: string;
  active?: boolean;
};

const items: AvailabilityItem[] = [
  { label: 'Open to Full‑Time Opportunities', active: true },
  { label: 'Available for Freelance', active: true },
  { label: 'Open Source Collaboration', active: true },
  { label: 'AI Projects', active: true },
  { label: 'Remote Work', active: true },
];

export const AvailabilityStatus: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ staggerChildren: 0.08 }}
    className="flex flex-wrap gap-3 mb-8"
    aria-label="Availability status"
  >
    {items.map((item, idx) => (
      <motion.span
        key={idx}
        className={`px-3 py-1 rounded-full text-sm font-heading ${item.active ? 'bg-primary/10 text-primary' : 'bg-muted/20 text-muted-foreground'}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {item.label}
      </motion.span>
    ))}
  </motion.div>
);
