'use client';

import React, { useState } from 'react';
import { AudioLines, Smartphone, Globe, ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

function GithubIcon({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const FEATURE_BARS = [38, 62, 48, 84, 56, 72, 44, 90, 52, 68, 42, 78];

function AcousticPreview() {
  const [mode, setMode] = useState('real');
  const bars = mode === 'real' ? FEATURE_BARS : FEATURE_BARS.map((v, i) => ((v + i * 17) % 55) + 38);

  return (
    <div className="lg-inner w-full md:w-64 rounded-[16px] p-3.5 flex flex-col gap-3 flex-shrink-0">
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-2">
        <span className="text-[9.5px] text-[#a1a1aa] font-semibold uppercase tracking-wider font-mono">
          36-Feature Concept
        </span>
        <span className="text-[9.5px] font-mono text-[#7db8ff]">TFLite</span>
      </div>
      <div className="flex items-end gap-1.5 h-14 px-1">
        {bars.map((height, idx) => (
          <div
            key={idx}
            className="flex-1 rounded-sm transition-all duration-300"
            style={{
              height: `${height}%`,
              backgroundColor: mode === 'real' ? '#2dd4bf' : '#f3a988',
              opacity: 0.78,
            }}
          />
        ))}
      </div>
      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => setMode('real')}
          className={`flex-1 py-1 rounded-full text-[10px] font-semibold transition cursor-pointer ${
            mode === 'real'
              ? 'bg-[#2dd4bf]/20 text-[#2dd4bf] border border-[#2dd4bf]/30'
              : 'bg-white/[0.04] text-[#a1a1aa] border border-white/[0.08]'
          }`}
        >
          Natural Voice
        </button>
        <button
          type="button"
          onClick={() => setMode('clone')}
          className={`flex-1 py-1 rounded-full text-[10px] font-semibold transition cursor-pointer ${
            mode === 'clone'
              ? 'bg-[#f3a988]/20 text-[#f6c0a6] border border-[#f3a988]/30'
              : 'bg-white/[0.04] text-[#a1a1aa] border border-white/[0.08]'
          }`}
        >
          Synthetic
        </button>
      </div>
    </div>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { y: 12, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 18 } },
};

export default function OtherProjectsPage() {
  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto flex flex-col font-sans select-text pb-14 h-full text-[#d5dbe3]">
      {/* Header */}
      <section className="pb-6 text-left select-none">
        <h1 className="text-xl md:text-2xl font-semibold text-[#f5f6f8] tracking-tight">
          Other Projects
        </h1>
        <p className="text-[#c9d0d9]/75 text-[12.5px] md:text-[13px] leading-relaxed mt-1 max-w-2xl">
          Additional projects from the updated resume, internship work, and interactive web builds outside the four pinned desktop case studies.
        </p>
      </section>

      {/* Grid */}
      <main className="w-full flex-grow overflow-y-auto pr-0.5 scrollbar-none">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {/* Voice Guard — Featured 2-col card */}
          <motion.div
            variants={itemVariants}
            className="lg-card lg-card-hover rounded-[24px] p-6 flex flex-col justify-between gap-5 text-left md:col-span-2"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between select-none">
                <span className="text-[10px] font-semibold text-[#7db8ff] uppercase tracking-[0.14em] font-mono">
                  On-Device AI · Resume Project
                </span>
                <div className="lg-tile-blue w-9 h-9 rounded-[11px] flex items-center justify-center">
                  <AudioLines className="w-4.5 h-4.5" />
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="flex-1 flex flex-col">
                  <h3 className="text-[17px] font-semibold text-[#f5f6f8] leading-snug">
                    Voice Guard — AI Voice Clone Detection
                  </h3>
                  <span className="text-[12px] text-[#a1a1aa] mt-0.5">
                    Privacy-focused on-device audio analysis in Flutter
                  </span>
                  <ul className="mt-3 space-y-1.5 list-disc pl-5 text-[13px] leading-relaxed text-[#d5dbe3]/85 marker:text-[#7db8ff]">
                    <li>
                      Built a custom Artificial Neural Network using 36 acoustic features to detect AI-generated and voice-cloned speech.
                    </li>
                    <li>
                      Integrated the model with TensorFlow Lite in a Flutter app for privacy-focused, on-device audio analysis.
                    </li>
                  </ul>
                </div>

                <AcousticPreview />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 select-none">
              <div className="flex flex-wrap gap-1.5">
                {['Flutter', 'Artificial Neural Networks', 'TensorFlow Lite', 'Audio Analysis'].map((tag) => (
                  <span key={tag} className="lg-chip px-2.5 py-0.5 rounded-full text-[10.5px] font-medium">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="text-[10.5px] text-[#a1a1aa] font-mono">On-device prototype</span>
            </div>
          </motion.div>

          {/* Fitness Application — Internship Build */}
          <motion.div
            variants={itemVariants}
            className="lg-card lg-card-hover rounded-[24px] p-6 flex flex-col justify-between gap-5 text-left"
          >
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between select-none">
                <span className="text-[10px] font-semibold text-[#f6c0a6] uppercase tracking-[0.14em] font-mono">
                  Internship Build · May–Jun 2024
                </span>
                <div className="lg-tile-peach w-9 h-9 rounded-[11px] flex items-center justify-center">
                  <Smartphone className="w-4.5 h-4.5" />
                </div>
              </div>

              <div>
                <h3 className="text-[16px] font-semibold text-[#f5f6f8] leading-snug">
                  Fitness Application
                </h3>
                <span className="text-[12px] text-[#a1a1aa] block mt-0.5">
                  Summer Intern · Jinshaashan Info LLP
                </span>
                <p className="text-[13px] text-[#d5dbe3]/85 leading-relaxed mt-3">
                  Contributed to a Fitness Application built with Flutter and Firebase as part of mobile application development work, implementing email verification and working with Firebase Realtime Database.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4 select-none">
              {['Flutter', 'Firebase', 'Realtime Database', 'Email Verification'].map((tag) => (
                <span key={tag} className="lg-chip px-2.5 py-0.5 rounded-full text-[10.5px] font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Portfolio OS */}
          <motion.div
            variants={itemVariants}
            className="lg-card lg-card-hover rounded-[24px] p-6 flex flex-col justify-between gap-5 text-left"
          >
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between select-none">
                <span className="text-[10px] font-semibold text-[#b9d4ec] uppercase tracking-[0.14em] font-mono">
                  Web Experience
                </span>
                <div className="lg-tile-neutral w-9 h-9 rounded-[11px] flex items-center justify-center">
                  <Sparkles className="w-4.5 h-4.5" />
                </div>
              </div>

              <div>
                <h3 className="text-[16px] font-semibold text-[#f5f6f8] leading-snug">
                  Aditya Sawant Portfolio OS
                </h3>
                <span className="text-[12px] text-[#a1a1aa] block mt-0.5">
                  Interactive macOS-inspired portfolio website
                </span>
                <p className="text-[13px] text-[#d5dbe3]/85 leading-relaxed mt-3">
                  Desktop-style interactive portfolio featuring draggable icons and widgets, a procedural WebGL silk wallpaper, Spotlight search, an integrated terminal, physics playground, and interactive resume view.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/[0.08] pt-4 select-none">
              <div className="flex flex-wrap gap-1.5">
                {['Next.js', 'React', 'Tailwind CSS', 'GSAP', 'Three.js'].map((tag) => (
                  <span key={tag} className="lg-chip px-2.5 py-0.5 rounded-full text-[10.5px] font-medium">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between gap-3">
                <a
                  href="https://www.aditya-sawant.online"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#7db8ff] hover:text-[#a8d1ff] transition"
                >
                  <Globe className="w-3.5 h-3.5" /> www.aditya-sawant.online <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://github.com/RareDeadPool"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#cfd5dd] hover:text-white transition"
                >
                  <GithubIcon className="w-3.5 h-3.5" /> GitHub
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
