'use client';

import React, { useEffect, useState, useRef } from 'react';
import { PROJECTS_DATA } from '../data/projectsData';

export default function ProjectDetail({ id }) {
  const project = PROJECTS_DATA[id];

  if (!project) return <div className="p-6 text-center text-[#a1a1aa]">Project data not found.</div>;

  return (
    <div className="flex flex-col h-full bg-transparent select-text" style={{ '--theme-accent': project.accentHex }}>
      {/* Hero */}
      <div className="h-32 flex flex-col justify-end p-6 border-b border-white/[0.08] relative bg-white/[0.02]">
        <span className="lg-inner absolute top-4 right-4 text-[10px] font-mono px-2.5 py-0.5 rounded-full text-[#7db8ff]">
          {project.stack[0]}
        </span>
        <h1 className="text-2xl font-semibold text-[#f5f6f8] mb-1">{project.title}</h1>
        <p className="text-[13px] text-[#c9d0d9]/75 font-normal leading-none">{project.subtitle}</p>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        <div className="lg-card rounded-[20px] p-5 flex flex-col">
          <h3 className="text-[10px] font-semibold text-[#c9d0d9]/60 uppercase tracking-[0.12em] mb-2">Description</h3>
          <p className="text-[13.5px] leading-relaxed text-[#d7dde5]/85 font-normal">{project.desc}</p>
        </div>

        <div className="flex flex-col">
          <h3 className="text-[10px] font-semibold text-[#c9d0d9]/60 uppercase tracking-[0.12em] mb-2">Technologies Used</h3>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span key={tech} className="lg-chip text-[10.5px] font-mono px-2.5 py-1 rounded-full">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <h3 className="text-[10px] font-semibold text-[#c9d0d9]/60 uppercase tracking-[0.12em] mb-3">Simulated Workflow</h3>
          <div className="lg-inner rounded-[18px] overflow-hidden p-4 min-h-[140px] font-mono text-[12px]">
            {id === 'cityscan' && <CityScanDemo />}
            {id === 'kalpak' && <KalpakDemo />}
            {id === 'edith' && <EdithDemo />}
            {id === 'shivner' && <ShivnerDemo />}
          </div>
        </div>
      </div>
    </div>
  );
}

function StreamDemo({ seed, lines, colorClass }) {
  const [logs, setLogs] = useState([seed]);
  const bottomRef = useRef(null);

  useEffect(() => {
    let idx = 0;
    const interval = setInterval(() => {
      const next = lines[idx % lines.length];
      idx += 1;
      setLogs((prev) => [...prev, next].slice(-6));
    }, 1500);
    return () => clearInterval(interval);
  }, [lines]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className={`flex flex-col gap-1.5 ${colorClass}`}>
      {logs.map((line, index) => (
        <div key={index} className="leading-relaxed">
          {line}
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}

const CITYSCAN_LINES = [
  '> [YOLOv8] Scanning frame for potholes, cracks, pipeline defects',
  '> [TFLite] On-device inference active (offline capable)',
  '> [Severity] Classified detected defect priority',
  '> [GeoTag] Attached GPS coordinates to defect report',
];

const KALPAK_LINES = [
  '> [React + Vite] Loaded industrial services & projects pages',
  '> [Motion] Running GSAP & Framer Motion UI transitions',
  '> [Firebase] Verified Auth, Firestore rules & Cloud Functions',
  '> [EmailJS] Quote-request enquiry pipeline ready',
];

const EDITH_LINES = [
  '> [Whisper] Listening locally for voice command...',
  '> [ONNX] Running on-device neural network inference',
  '> [OCR] Interpreting active Windows desktop screen text',
  '> [UI Automation] Ready to control desktop applications',
];

const SHIVNER_LINES = [
  '> [React.js] Rendered Shivner Pratishthan NGO web portal',
  '> [React Native] Mobile companion synced with REST backend',
  '> [Express + MongoDB] Serving event management records',
  '> [Razorpay] Donation checkout flow configured',
];

function CityScanDemo() {
  return <StreamDemo seed="> CityScan edge AI pipeline ready (simulated)..." lines={CITYSCAN_LINES} colorClass="text-[#2dd4bf]" />;
}

function KalpakDemo() {
  return <StreamDemo seed="> Kalpak Insulation web app summary (simulated)..." lines={KALPAK_LINES} colorClass="text-[#38bdf8]" />;
}

function EdithDemo() {
  return <StreamDemo seed="> E.D.I.T.H local assistant pipeline (ongoing dev)..." lines={EDITH_LINES} colorClass="text-[#a78bfa]" />;
}

function ShivnerDemo() {
  return <StreamDemo seed="> Shivner NGO platform summary (simulated)..." lines={SHIVNER_LINES} colorClass="text-[#fb923c]" />;
}
