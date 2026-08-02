"use client";

import { motion } from 'framer-motion';
import { SocialSidebar } from '@/components/SocialSidebar';
import { ContactHeader } from '@/components/ContactHeader';
import { AvailabilityStatus } from '@/components/AvailabilityStatus';
import { ContactMethods } from '@/components/ContactMethods';
import { PremiumContactForm } from '@/components/PremiumContactForm';

export default function Contact() {
  return (
    <section className="min-h-screen px-8 pt-28 pb-24 lg:px-32 bg-gray-950 text-foreground relative overflow-hidden">
      {/* Subtle animated background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-gray-950 to-gray-950 pointer-events-none" />
      <SocialSidebar />
      <div className="relative max-w-5xl mx-auto z-10 flex flex-col gap-12">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <ContactHeader />
        </motion.div>

        <AvailabilityStatus />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left side: contact methods */}
          <div>
            <h3 className="text-2xl font-heading font-semibold text-white mb-4">Reach Me</h3>
            <ContactMethods />
          </div>

          {/* Right side: premium form */}
          <div className="bg-gray-900/50 backdrop-blur-md rounded-xl p-8 shadow-xl">
            <PremiumContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
