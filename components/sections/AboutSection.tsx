"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { SocialSidebar } from '@/components/SocialSidebar';
import { Terminal as TerminalIcon, TerminalSquare, Info, Activity } from 'lucide-react';

type ConsoleTab = 'identity.sh' | 'brand.json' | 'telemetry.log';

interface AboutSectionProps {
  id?: string;
  showSidebar?: boolean;
  embedded?: boolean;
}

export const AboutSection = ({ id = 'about', showSidebar = false, embedded = false }: AboutSectionProps) => {
  const [activeTab, setActiveTab] = useState<ConsoleTab>('identity.sh');
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "Initializing shell session...",
    "Querying developer profile: Betelhem Tekle",
    "Ready. Click 'RUN DIAGNOSTICS' to start."
  ]);

  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([
    "[SYSTEM] Kernel: Web-Core-v16.2.10",
    "[SYSTEM] Port status: 3000 (Listening)",
    "[AI-MODEL] Embedding retriever: Active",
    "[BUILD] Next.js compilation: Successful"
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const services = [
        "Verifying Tailwind v4 classes...",
        "Optimizing Next.js image cache...",
        "Refreshing RAG pipeline state...",
        "Validating TypeScript types...",
        "Syncing remote repository changes...",
        "Re-indexing vector embedding collections..."
      ];
      const randomService = services[Math.floor(Math.random() * services.length)];
      setTelemetryLogs(prev => [
        ...prev.slice(-8),
        `[${new Date().toLocaleTimeString()}] ${randomService}`
      ]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const runDiagnostics = () => {
    setTerminalOutput(prev => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] Running full diagnostic test...`,
      "Software Developer check: True (Next.js/TS/Node)",
      "Full-Stack Developer check: True (FastAPI/APIs/DB)",
      "AI Enthusiast check: True (RAG/LangChain/Vector DB)",
      "Diagnostics complete: 100% operational."
    ]);
  };

  const clearLogs = () => {
    if (activeTab === 'identity.sh') {
      setTerminalOutput(["Console logs cleared."]);
    } else if (activeTab === 'telemetry.log') {
      setTelemetryLogs(["Telemetry records flushed."]);
    }
  };

  return (
    <section
      id={id}
      className={`relative min-h-screen w-full bg-[#050506] text-[#f4f4f5] overflow-x-hidden flex flex-col justify-center px-5 sm:px-10 md:pl-14 md:pr-20 lg:px-24 dot-grid scroll-mt-20 ${
        embedded ? 'border-t border-white/10 py-20 sm:py-24' : 'pt-24 pb-10 md:pt-24 md:pb-8'
      }`}
    >
      {/* Background ambient radial highlights */}
      <div className="pointer-events-none absolute left-1/3 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#a5b4fc]/[0.02] blur-[150px] rounded-full" />
      <div className="pointer-events-none absolute right-1/4 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-500/[0.015] blur-[120px] rounded-full" />

      {/* Outlined Watermark Title */}
      <div className="select-none pointer-events-none absolute left-5 sm:left-12 top-24 text-[9vw] font-heading font-extrabold text-transparent tracking-widest leading-none opacity-[0.012]" style={{ WebkitTextStroke: "1px rgba(255, 255, 255, 0.7)" }}>
        BRAND
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">

        {/* Left Column: Brand details & Professional statement */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7 space-y-4 lg:space-y-5"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-white leading-[0.95]">
            BETELHEM <br />
            <span className="bg-gradient-to-r from-[#a5b4fc] via-[#c7d2fe] to-white bg-clip-text text-transparent">TEKLE</span>
          </h1>

          <div className="h-[2px] w-14 bg-[#a5b4fc]/50 rounded-full" />

          {/* Clean roles indicator */}
          <div className="text-xs sm:text-sm font-mono text-[#a5b4fc] uppercase tracking-wider flex flex-wrap gap-x-2 gap-y-1 items-center">
            <span>Software Developer</span>
            <span className="text-white/20">•</span>
            <span>Full-Stack Developer</span>
            <span className="text-white/20">•</span>
            <span>AI Enthusiast</span>
          </div>

          {/* Impact Statement */}
          <div className="space-y-3 text-[#94a3b8] max-w-xl text-sm leading-relaxed font-sans">
            <p>
              I am a Software developer driven by a genuine passion for software engineering the art of turning complex logical problems into intuitive digital products. I specialize in building modern, scalable web applications and integrated AI-powered solutions.
            </p>
            <p>
              My work focuses on bridging refined client interfaces with robust, intelligent backend systems. Driven by curiosity and a commitment to innovation, I leverage artificial intelligence and emerging web technologies to create high-performance tools that are both functional and memorable.
            </p>
          </div>
        </motion.div>

        {/* Right Column: Portrait & Console Widget */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="md:col-span-5 w-full space-y-4"
        >
          {/* Portrait Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative w-44 h-44 lg:w-52 lg:h-52 mx-auto"
          >
            <div className="pointer-events-none absolute -inset-2 rounded-2xl bg-[#a5b4fc]/25 blur-xl" />
            <div
              className="relative w-full h-full rounded-2xl overflow-hidden border border-[#a5b4fc]/75"
              style={{
                boxShadow:
                  '0 0 20px rgba(165, 180, 252, 0.45), 0 0 50px rgba(165, 180, 252, 0.22), 0 24px 80px rgba(0, 0, 0, 0.45)',
              }}
            >
              <Image
                src="/portrait.png"
                alt="Betelhem Tekle Portrait"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                style={{ objectFit: 'cover', objectPosition: 'center top' }}
                className="grayscale brightness-90 contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#050506]/80 to-transparent pointer-events-none" />
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#c7d2fe]/40" />
            </div>
          </motion.div>

          <div className="w-full bg-[#08080a] border border-white/5 rounded-lg overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.5)] font-mono text-[11px] sm:text-xs">
            {/* Console Chrome Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-[#0b0b0e] border-b border-white/5">
              <div className="flex items-center space-x-1.5">
                <div className="w-2 h-2 rounded-full bg-[#ef4444]/70" />
                <div className="w-2 h-2 rounded-full bg-[#f59e0b]/70" />
                <div className="w-2 h-2 rounded-full bg-[#10b981]/70" />
              </div>
              <div className="text-[#71717a] text-[9px] uppercase tracking-widest font-semibold flex items-center gap-1.5">
                <TerminalIcon size={10} />
                <span>betelhem.dev</span>
              </div>
            </div>

            {/* Console Workspace Tabs */}
            <div className="flex border-b border-white/5 bg-[#09090c] overflow-x-auto no-scrollbar">
              {(['identity.sh', 'brand.json', 'telemetry.log'] as ConsoleTab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 text-[10px] font-mono border-r border-white/5 transition-colors cursor-pointer flex items-center gap-1.5 ${activeTab === tab
                    ? 'bg-[#08080a] text-white border-b-2 border-b-[#a5b4fc]'
                    : 'text-[#71717a] hover:text-[#a1a1aa] bg-black/10'
                    }`}
                >
                  {tab === 'identity.sh' && <TerminalSquare size={10} />}
                  {tab === 'brand.json' && <Info size={10} />}
                  {tab === 'telemetry.log' && <Activity size={10} />}
                  <span>{tab}</span>
                </button>
              ))}
            </div>

            {/* Console Output Workspace */}
            <div className="p-3.5 h-36 md:h-32 lg:h-36 overflow-y-auto space-y-1.5 text-[#a1a1aa] bg-black/20 no-scrollbar">
              <AnimatePresence mode="wait">
                {activeTab === 'identity.sh' && (
                  <motion.div
                    key="identity"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-1.5"
                  >
                    {terminalOutput.map((line, idx) => (
                      <div key={idx} className="flex items-start gap-1.5">
                        <span className="text-[#a5b4fc] select-none">$</span>
                        <span className="break-all">{line}</span>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'brand.json' && (
                  <motion.div
                    key="brand"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-1 text-xs"
                  >
                    <div>&#123;</div>
                    <div className="pl-4"><span className="text-[#a5b4fc]">"developer"</span>: <span className="text-white">"Betelhem Tekle"</span>,</div>
                    <div className="pl-4"><span className="text-[#a5b4fc]">"focus"</span>: <span className="text-white">"scalable-web-applications"</span>,</div>
                    <div className="pl-4"><span className="text-[#a5b4fc]">"intelligence"</span>: <span className="text-white">"ai-powered-solutions"</span>,</div>
                    <div className="pl-4"><span className="text-[#a5b4fc]">"motive"</span>: <span className="text-white">"meaningful-product-utility"</span></div>
                    <div>&#125;</div>
                  </motion.div>
                )}

                {activeTab === 'telemetry.log' && (
                  <motion.div
                    key="telemetry"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-1 text-[10px]"
                  >
                    {telemetryLogs.map((log, idx) => (
                      <div key={idx} className="truncate text-zinc-400">
                        {log}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Console Footer Control Bar */}
            <div className="flex justify-between items-center border-t border-white/5 px-4 py-2 bg-[#09090c]">
              <span className="text-[9px] text-[#71717a] uppercase tracking-wider">SHELL TTY ACTIVE</span>
              <div className="flex space-x-4">
                {activeTab === 'identity.sh' && (
                  <button
                    onClick={runDiagnostics}
                    className="text-[#a5b4fc] hover:text-white transition-colors cursor-pointer text-[9px] uppercase font-bold tracking-wider"
                  >
                    RUN DIAGNOSTICS
                  </button>
                )}
                {activeTab !== 'brand.json' && (
                  <button
                    onClick={clearLogs}
                    className="text-[#71717a] hover:text-[#a1a1aa] transition-colors cursor-pointer text-[9px] uppercase font-bold tracking-wider"
                  >
                    CLEAR
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {showSidebar && <SocialSidebar />}
    </section>
  );
};
