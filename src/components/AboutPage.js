'use client';

import React from 'react';
import { Mail, Download, MapPin, Cpu, Layout, Layers, Code2, Globe } from 'lucide-react';

export default function AboutPage({ onContactClick, onDownloadResume }) {
  const cards = [
    {
      title: 'Full-Stack Web & Client Delivery',
      desc: 'Building responsive web applications with React.js, Vite, Tailwind CSS, Node.js, Express.js, MongoDB, and Firebase — including a live industrial client website with admin dashboard, Firestore security rules, Cloud Functions, and EmailJS enquiries.',
      icon: Code2,
      gridSpan: 'lg:col-span-2 md:col-span-2',
      tileClass: 'lg-tile-blue',
      tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'Tailwind CSS'],
    },
    {
      title: 'On-Device AI & Mobile',
      desc: 'Shipping cross-platform Flutter and React Native apps integrated with TensorFlow Lite, YOLOv8, and custom Artificial Neural Networks.',
      icon: Cpu,
      gridSpan: 'lg:col-span-1 md:col-span-1',
      tileClass: 'lg-tile-peach',
    },
    {
      title: 'Local AI & Automation',
      desc: 'Architecting voice-driven desktop automation in Python with Whisper speech recognition, ONNX inference, OCR, and Windows UI Automation.',
      icon: Layout,
      gridSpan: 'lg:col-span-1 md:col-span-1',
      tileClass: 'lg-tile-blue',
    },
    {
      title: 'CS Fundamentals',
      desc: 'Strong foundation in Java, Python, Data Structures & Algorithms, OOP, Operating Systems, DBMS, Computer Networks, and complexity analysis.',
      icon: Layers,
      gridSpan: 'lg:col-span-1 md:col-span-1',
      tileClass: 'lg-tile-peach',
    },
    {
      title: 'GDG on Campus Core',
      desc: 'Web Development Core Member at GDG on Campus, Amity University Mumbai (2025 – 2026), collaborating on chapter web development activities.',
      icon: Globe,
      gridSpan: 'lg:col-span-1 md:col-span-1',
      tileClass: 'lg-tile-neutral',
    },
  ];

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto flex flex-col gap-7 font-sans select-text text-[#d5dbe3]">
      {/* Introduction Hero Card */}
      <div className="lg-card rounded-[28px] p-7 md:p-10 flex flex-col md:flex-row gap-8 items-start">
        <div className="w-40 h-40 md:w-60 md:h-60 rounded-[22px] overflow-hidden border border-white/[0.1] flex-shrink-0 select-none relative bg-black/25">
          <img
            src="/projects/meeee.jpeg"
            alt="Aditya Sawant"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="flex-1 flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-left">
              <h1 className="text-3xl font-semibold text-[#f5f6f8] tracking-tight">Aditya Sawant</h1>
              <p className="text-[13.5px] text-[#7db8ff] font-medium mt-1">
                Software Development Engineer
              </p>
            </div>
            <div className="lg-inner flex items-center gap-1.5 text-[#cfd5dd] text-[12px] font-medium px-3 py-1.5 rounded-full select-none w-max">
              <MapPin className="w-3.5 h-3.5 text-[#f3a988]" />
              <span>Mumbai, Maharashtra, India</span>
            </div>
          </div>

          <p className="text-[#d7dde5]/85 text-[14px] leading-relaxed mt-6 font-normal text-left">
            Software developer with hands-on experience in full-stack, mobile and AI-integrated development using Java, Python, React.js and Node.js. Built a live client website and on-device AI apps, with a solid foundation in data structures, algorithms, OOP and DBMS. Interested in software engineering, problem-solving and building practical applications.
          </p>

          <div className="flex flex-wrap gap-3 mt-8 select-none">
            <button
              onClick={onContactClick}
              className="lg-btn-accent flex items-center gap-2 font-semibold text-[12.5px] px-5 py-2.5 rounded-full cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </button>
            <button
              onClick={onDownloadResume}
              className="lg-inner flex items-center gap-2 hover:bg-white/[0.1] text-[#e6eaf0] font-medium text-[12.5px] px-5 py-2.5 rounded-full transition duration-200 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </div>

      {/* Focus Area Profile Cards */}
      <div className="flex flex-col gap-4">
        <h2 className="text-[11px] font-semibold text-[#c9d0d9]/65 uppercase tracking-[0.14em] select-none text-left">
          Focus Areas & Core Capabilities
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={i}
                className={`lg-card lg-card-hover rounded-[22px] p-6 text-left flex flex-col justify-between ${card.gridSpan}`}
              >
                <div>
                  <div className={`${card.tileClass} w-10 h-10 rounded-[12px] flex items-center justify-center mb-4 select-none`}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="text-[14.5px] font-semibold text-[#f3f4f7] leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-[12.5px] text-[#c9d0d9]/75 mt-2 leading-relaxed font-normal">
                    {card.desc}
                  </p>
                </div>

                {card.tags && (
                  <div className="flex flex-wrap gap-2 mt-5 select-none">
                    {card.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="lg-chip text-[10.5px] font-medium px-2.5 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
