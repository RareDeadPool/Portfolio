'use client';

import React, { useState } from 'react';
import { School, GraduationCap, Calendar, BookOpen, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EducationPage() {
  const [activeIndex, setActiveIndex] = useState(2); // Default to Amity University Mumbai (B.Tech)

  const steps = [
    {
      institution: 'Omkar International School',
      location: 'Mumbai, Maharashtra',
      level: 'Secondary Education',
      duration: '2010 – 2022',
      icon: School,
      details: 'Completed secondary education in Mumbai, building foundational strengths in mathematics, science, and computer literacy.',
      subjects: ['Mathematics', 'Science', 'Computer Literacy', 'Problem Solving'],
    },
    {
      institution: 'Vidyalankar Polytechnic',
      location: 'Mumbai, Maharashtra',
      level: 'Diploma in Computer Engineering',
      duration: '2022 – 2025',
      icon: BookOpen,
      details: 'Built strong engineering fundamentals across programming, data structures, databases, operating systems, and computer networks while winning both the Internal Hackathon (2023–2024) and Industrial Hackathon (2024–2025).',
      subjects: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS', 'Computer Networks', 'Operating Systems'],
    },
    {
      institution: 'Amity University Mumbai',
      location: 'Mumbai, Maharashtra',
      level: 'B.Tech in Computer Engineering',
      duration: '2025 – 2028',
      icon: GraduationCap,
      details: 'Pursuing B.Tech in Computer Engineering while serving as Web Development Core Member for Google Developer Groups (GDG) on Campus (2025 – 2026) and building full-stack, mobile, and on-device AI applications.',
      subjects: ['Data Structures & Algorithms', 'Time & Space Complexity', 'Operating Systems', 'Object-Oriented Programming', 'DBMS', 'AI / ML Integration'],
      current: true,
    },
  ];

  const activeStep = steps[activeIndex];
  const ActiveIcon = activeStep.icon;

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto flex flex-col gap-5 font-sans select-text text-[#d5dbe3] h-full">
      <div className="flex flex-col gap-1 select-none">
        <h1 className="text-xl md:text-2xl font-semibold text-[#f5f6f8] tracking-tight text-left">Education</h1>
        <p className="text-[12.5px] text-[#c9d0d9]/75 text-left">Academic background, institutions, and core computer science coursework.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-5 items-stretch min-h-0">
        {/* Left Sidebar */}
        <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible gap-2 pb-2 md:pb-0 w-full md:w-64 flex-shrink-0 select-none border-b md:border-b-0 md:border-r border-white/[0.08] pr-0 md:pr-4 scrollbar-none">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isSelected = i === activeIndex;
            return (
              <button
                key={step.institution}
                onClick={() => setActiveIndex(i)}
                className={`flex flex-1 md:flex-none items-center gap-2.5 px-3 py-2.5 rounded-[16px] transition-all duration-200 cursor-pointer text-left border outline-none min-w-[180px] md:min-w-0 ${
                  isSelected
                    ? 'lg-inner text-[#f5f6f8] font-semibold'
                    : 'border-transparent text-[#c9d0d9]/70 hover:bg-white/[0.04] font-medium'
                }`}
              >
                <span className={`w-8 h-8 rounded-[10px] flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                  isSelected ? (i === 2 ? 'lg-tile-blue' : i === 1 ? 'lg-tile-peach' : 'lg-tile-neutral') : 'bg-white/[0.04] border border-white/[0.05]'
                }`}>
                  <Icon className="w-4 h-4" />
                </span>
                <div className="flex flex-col text-[12px] leading-tight overflow-hidden">
                  <span className="font-semibold truncate text-[#f2f4f7]">{step.institution}</span>
                  <span className="text-[10.5px] text-[#c9d0d9]/65 mt-0.5 truncate">{step.period || step.duration}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Details Panel */}
        <div className="flex-1 min-w-0 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="lg-card h-full rounded-[24px] p-6 md:p-7 flex flex-col justify-between"
            >
              <div className="flex flex-col gap-5">
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-3.5 text-left">
                    <div className={`${activeIndex === 2 ? 'lg-tile-blue' : activeIndex === 1 ? 'lg-tile-peach' : 'lg-tile-neutral'} w-11 h-11 rounded-[14px] flex items-center justify-center flex-shrink-0 select-none`}>
                      <ActiveIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-[16px] md:text-[18px] font-semibold text-[#f5f6f8] leading-tight">
                        {activeStep.institution}
                      </h2>
                      <span className="text-[12px] font-medium text-[#7db8ff] mt-1 block">
                        {activeStep.level}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#a1a1aa] mt-1">
                        <MapPin className="w-3 h-3" /> {activeStep.location}
                      </span>
                    </div>
                  </div>

                  <span className="lg-inner flex items-center gap-1.5 text-[10.5px] font-mono text-[#d5dbe3] px-3 py-1 rounded-full w-max flex-shrink-0 font-medium select-none h-max">
                    {activeStep.current && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7db8ff] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#7db8ff]"></span>
                      </span>
                    )}
                    <Calendar className="w-3 h-3" />
                    {activeStep.duration}
                  </span>
                </div>

                {/* Details text */}
                <p className="text-[13px] text-[#d5dbe3]/85 leading-relaxed font-normal text-left">
                  {activeStep.details}
                </p>

                {/* Subjects Grid */}
                <div className="flex flex-col gap-2.5 mt-1 text-left">
                  <h4 className="text-[10.5px] font-semibold text-[#c9d0d9]/65 uppercase tracking-[0.12em] select-none">
                    Core Subjects & Focus Areas
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 select-none">
                    {activeStep.subjects.map((sub, idx) => (
                      <div
                        key={idx}
                        className="lg-inner flex items-center gap-2.5 px-3.5 py-2.5 rounded-[14px]"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full ${activeIndex === 1 ? 'bg-[#f3a988]' : 'bg-[#7db8ff]'}`} />
                        <span className="text-[12px] font-medium text-[#e6eaf0]">{sub}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
