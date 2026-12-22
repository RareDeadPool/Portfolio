'use client';

import React, { useState } from 'react';
import {
  Code,
  Layers,
  Database,
  Brain,
  Cpu,
  Settings,
  ChevronRight,
  Braces,
  Terminal,
  Atom,
  Server,
  Network,
  Smartphone,
  Wind,
  Flame,
  Eye,
  GitFork,
  GitBranch,
  Timer,
  Boxes,
  HardDrive,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SkillsPage() {
  const [activeCatIndex, setActiveCatIndex] = useState(0);
  const [activeSkillIndex, setActiveSkillIndex] = useState(0);

  const categories = [
    {
      title: 'Programming Languages',
      icon: Code,
      skills: [
        {
          name: 'Java',
          icon: Braces,
          iconColor: 'text-[#f89820]',
          usedIn: 'DSA, Object-Oriented Programming, Coursework',
          desc: 'Core language for object-oriented design, data structures, algorithms, and software engineering fundamentals.',
        },
        {
          name: 'Python',
          icon: Terminal,
          iconColor: 'text-[#4b8bbe]',
          usedIn: 'E.D.I.T.H, AI/ML workflows',
          desc: 'Used for architecting local voice-driven AI automation, ONNX neural network inference, Whisper speech recognition, and OCR pipelines.',
        },
      ],
    },
    {
      title: 'Frameworks & Libraries',
      icon: Layers,
      skills: [
        {
          name: 'React.js',
          icon: Atom,
          iconColor: 'text-[#61DAFB]',
          usedIn: 'Kalpak Insulation, Shivner NGO, Portfolio OS',
          desc: 'Component-driven UI development, client-side routing, state management, and responsive frontend engineering.',
        },
        {
          name: 'Node.js',
          icon: Server,
          iconColor: 'text-[#68a063]',
          usedIn: 'Shivner NGO, Full-Stack Web Projects',
          desc: 'JavaScript runtime used to power REST APIs, backend workflows, and full-stack application integrations.',
        },
        {
          name: 'Express.js',
          icon: Network,
          iconColor: 'text-[#d1d1d6]',
          usedIn: 'Shivner NGO',
          desc: 'Lightweight HTTP routing and middleware framework for structuring Node.js REST API endpoints.',
        },
        {
          name: 'Flutter',
          icon: Smartphone,
          iconColor: 'text-[#54C5F8]',
          usedIn: 'CityScan, Voice Guard, Fitness App',
          desc: 'Cross-platform mobile development paired with Firebase Realtime Database and on-device TensorFlow Lite models.',
        },
        {
          name: 'React Native',
          icon: Atom,
          iconColor: 'text-[#61DAFB]',
          usedIn: 'Shivner NGO',
          desc: 'Companion mobile app development using shared React concepts for non-profit engagement tools.',
        },
        {
          name: 'Tailwind CSS',
          icon: Wind,
          iconColor: 'text-[#38BDF8]',
          usedIn: 'Kalpak Insulation, Portfolio OS',
          desc: 'Utility-first styling for building clean, responsive, dark and light UI systems consistently.',
        },
      ],
    },
    {
      title: 'Databases',
      icon: Database,
      skills: [
        {
          name: 'MongoDB',
          icon: Database,
          iconColor: 'text-[#47A248]',
          usedIn: 'Shivner NGO',
          desc: 'Document-oriented database used with Node.js and Express.js for storing events, donor records, and application data.',
        },
        {
          name: 'Firebase',
          icon: Flame,
          iconColor: 'text-[#FFCA28]',
          usedIn: 'Kalpak Insulation, Fitness App (Jinshaashan Info LLP)',
          desc: 'Authentication, Firestore security rules, Cloud Functions, email verification, and Firebase Realtime Database.',
        },
      ],
    },
    {
      title: 'AI / ML Technologies',
      icon: Brain,
      skills: [
        {
          name: 'Artificial Neural Networks',
          icon: Brain,
          iconColor: 'text-[#a78bfa]',
          usedIn: 'Voice Guard',
          desc: 'Built a custom ANN using 36 acoustic features to detect AI-generated and voice-cloned speech.',
        },
        {
          name: 'YOLOv8',
          icon: Eye,
          iconColor: 'text-[#2dd4bf]',
          usedIn: 'CityScan',
          desc: 'Real-time object detection for potholes, cracks, and pipeline defects on mobile devices.',
        },
        {
          name: 'TensorFlow Lite',
          icon: Cpu,
          iconColor: 'text-[#FF6F00]',
          usedIn: 'CityScan, Voice Guard',
          desc: 'On-device model integration in Flutter for privacy-focused, offline edge AI inference.',
        },
      ],
    },
    {
      title: 'CS Fundamentals',
      icon: Cpu,
      skills: [
        {
          name: 'Data Structures & Algorithms',
          icon: GitFork,
          iconColor: 'text-[#b9d4ec]',
          usedIn: 'Problem Solving & Core Coursework',
          desc: 'Core structures (arrays, lists, trees, graphs, hash maps) and algorithmic problem-solving patterns.',
        },
        {
          name: 'Operating Systems',
          icon: HardDrive,
          iconColor: 'text-[#c9d0d9]',
          usedIn: 'B.Tech & Diploma Coursework',
          desc: 'Processes, threads, scheduling, memory management, synchronization, and file systems.',
        },
        {
          name: 'Object-Oriented Programming',
          icon: Boxes,
          iconColor: 'text-[#f3a988]',
          usedIn: 'Java, Python, Software Design',
          desc: 'Encapsulation, inheritance, polymorphism, abstraction, and maintainable class design.',
        },
        {
          name: 'DBMS',
          icon: Database,
          iconColor: 'text-[#7db8ff]',
          usedIn: 'B.Tech & Diploma Coursework, App Backends',
          desc: 'Relational modeling, normalization, transactions, indexing, and database design principles.',
        },
        {
          name: 'Computer Networks',
          icon: Network,
          iconColor: 'text-[#54C5F8]',
          usedIn: 'Web APIs, Diploma & B.Tech Coursework',
          desc: 'HTTP/HTTPS, TCP/IP, DNS, OSI layers, and client-server communication fundamentals.',
        },
        {
          name: 'Time & Space Complexity',
          icon: Timer,
          iconColor: 'text-[#f6c0a6]',
          usedIn: 'Algorithms & Performance Analysis',
          desc: 'Asymptotic analysis (Big-O) for evaluating and optimizing algorithm runtime and memory usage.',
        },
      ],
    },
    {
      title: 'Developer Tools',
      icon: Settings,
      skills: [
        {
          name: 'Git',
          icon: GitBranch,
          iconColor: 'text-[#F05032]',
          usedIn: 'All Projects',
          desc: 'Version control, branching strategies, commit workflows, and collaborative source management.',
        },
        {
          name: 'GitHub',
          icon: GitFork,
          iconColor: 'text-[#f5f6f8]',
          usedIn: 'All Open & Client Repositories',
          desc: 'Repository hosting, pull requests, code reviews, and project collaboration at github.com/RareDeadPool.',
        },
      ],
    },
  ];

  const handleCategoryClick = (idx) => {
    setActiveCatIndex(idx);
    setActiveSkillIndex(0);
  };

  const activeCategory = categories[activeCatIndex];
  const activeSkill = activeCategory.skills[activeSkillIndex] || activeCategory.skills[0];
  const ActiveSkillIcon = activeSkill.icon;

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto flex flex-col gap-5 font-sans select-text text-[#d5dbe3] h-full">
      <div className="flex flex-col gap-1 select-none">
        <h1 className="text-xl md:text-2xl font-semibold text-[#f5f6f8] tracking-tight text-left">Technical Skills</h1>
        <p className="text-[12.5px] text-[#c9d0d9]/75 text-left">Languages, frameworks, databases, AI/ML technologies, CS fundamentals, and tools.</p>
      </div>

      {/* Desktop macOS Column Layout */}
      <div className="hidden md:flex flex-row gap-5 items-stretch min-h-0 h-[440px]">
        {/* Column 1: Categories */}
        <div className="w-52 flex-shrink-0 flex flex-col gap-1.5 pr-4 border-r border-white/[0.08] select-none overflow-y-auto scrollbar-none">
          {categories.map((cat, i) => {
            const CatIcon = cat.icon;
            const isSelected = i === activeCatIndex;
            return (
              <button
                key={cat.title}
                onClick={() => handleCategoryClick(i)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-[14px] transition-all duration-200 cursor-pointer text-left border outline-none ${
                  isSelected
                    ? 'lg-inner text-[#f5f6f8] font-semibold'
                    : 'border-transparent text-[#c9d0d9]/70 hover:bg-white/[0.04] font-medium'
                }`}
              >
                <CatIcon className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-[#7db8ff]' : 'text-[#9aa3af]'}`} />
                <span className={`text-[12px] truncate ${isSelected ? 'text-[#f5f6f8]' : 'text-[#c9d0d9]/80'}`}>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Column 2: Skills in Category */}
        <div className="w-56 flex-shrink-0 flex flex-col gap-1.5 pr-4 border-r border-white/[0.08] select-none overflow-y-auto scrollbar-none">
          {activeCategory.skills.map((skill, i) => {
            const SkillIcon = skill.icon;
            const isSelected = i === activeSkillIndex;
            return (
              <button
                key={skill.name}
                onClick={() => setActiveSkillIndex(i)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-[14px] transition-all duration-200 cursor-pointer text-left border outline-none ${
                  isSelected
                    ? 'lg-inner text-[#f5f6f8] font-semibold'
                    : 'border-transparent text-[#c9d0d9]/70 hover:bg-white/[0.04] font-medium'
                }`}
              >
                <SkillIcon className={`w-4 h-4 flex-shrink-0 ${skill.iconColor}`} />
                <span className={`text-[12px] truncate ${isSelected ? 'text-[#f5f6f8]' : 'text-[#c9d0d9]/80'}`}>{skill.name}</span>
              </button>
            );
          })}
        </div>

        {/* Column 3: Skill Details */}
        <div className="flex-1 min-w-0 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCatIndex}-${activeSkillIndex}`}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="lg-card h-full rounded-[24px] p-6 flex flex-col justify-between text-left"
            >
              <div className="flex flex-col gap-4">
                <div className="text-[10px] font-mono text-[#c9d0d9]/55 tracking-wide uppercase select-none pb-2 border-b border-white/[0.08]">
                  Skills &gt; {activeCategory.title} &gt; {activeSkill.name}
                </div>

                <div className="lg-inner flex flex-col items-center justify-center py-6 select-none rounded-[18px] gap-2.5">
                  <div className="lg-tile-blue w-12 h-12 rounded-[14px] flex items-center justify-center">
                    <ActiveSkillIcon className={`w-6 h-6 ${activeSkill.iconColor}`} />
                  </div>
                  <h2 className="text-[15.5px] font-semibold text-[#f5f6f8] leading-tight text-center px-3">
                    {activeSkill.name}
                  </h2>
                </div>

                <div className="lg-inner flex flex-col gap-2.5 rounded-[16px] p-4 select-none text-[12px]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#c9d0d9]/60 font-medium uppercase tracking-wider text-[10px]">Category</span>
                    <span className="font-semibold text-[#7db8ff] text-right">{activeCategory.title}</span>
                  </div>
                  <div className="h-[1px] bg-white/[0.07]" />
                  <div className="flex flex-col gap-0.5 items-start text-left">
                    <span className="text-[#c9d0d9]/60 font-medium uppercase tracking-wider text-[10px]">Applied In</span>
                    <span className="font-normal text-[#e4e8ee] leading-relaxed mt-0.5">{activeSkill.usedIn}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 text-left">
                  <span className="text-[10px] font-semibold text-[#c9d0d9]/60 uppercase tracking-[0.12em] select-none">Overview</span>
                  <p className="text-[12.5px] text-[#c9d0d9]/80 leading-relaxed font-normal">
                    {activeSkill.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Accordion Layout */}
      <div className="flex md:hidden flex-col gap-3 h-full">
        <div className="flex overflow-x-auto gap-2 pb-1.5 select-none scrollbar-none">
          {categories.map((cat, i) => {
            const CatIcon = cat.icon;
            const isSelected = i === activeCatIndex;
            return (
              <button
                key={cat.title}
                onClick={() => handleCategoryClick(i)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-full transition-all duration-200 cursor-pointer text-left border outline-none whitespace-nowrap ${
                  isSelected
                    ? 'lg-btn-accent font-semibold'
                    : 'border-transparent text-[#c9d0d9]/70 hover:bg-white/[0.05] font-medium text-[12px]'
                }`}
              >
                <CatIcon className="w-4 h-4 flex-shrink-0" />
                <span className="text-[11.5px]">{cat.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2 overflow-y-auto pr-0.5">
          {activeCategory.skills.map((skill, idx) => {
            const SkillIcon = skill.icon;
            const isSkillSelected = idx === activeSkillIndex;
            return (
              <div key={skill.name} className="flex flex-col gap-1.5">
                <button
                  onClick={() => setActiveSkillIndex(idx)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-[14px] border text-[12.5px] font-medium text-left transition duration-200 outline-none ${
                    isSkillSelected
                      ? 'lg-inner text-[#f5f6f8] font-semibold'
                      : 'border-transparent text-[#c9d0d9]/75 hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <SkillIcon className={`w-4 h-4 flex-shrink-0 ${skill.iconColor}`} />
                    {skill.name}
                  </span>
                  <ChevronRight className={`w-4 h-4 transition-transform duration-200 text-[#9aa3af] ${isSkillSelected ? 'rotate-90' : ''}`} />
                </button>

                <AnimatePresence>
                  {isSkillSelected && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="lg-card overflow-hidden rounded-[18px] p-4 flex flex-col gap-3"
                    >
                      <div className="lg-inner flex flex-col gap-1 rounded-[14px] p-3 text-[11.5px] select-none text-left">
                        <span className="text-[#c9d0d9]/60 font-medium uppercase tracking-wider text-[9.5px]">Applied In</span>
                        <span className="font-normal text-[#e4e8ee] leading-relaxed">{skill.usedIn}</span>
                      </div>
                      <p className="text-[12px] text-[#c9d0d9]/80 leading-relaxed font-normal text-left">
                        {skill.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
