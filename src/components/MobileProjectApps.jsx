'use client';

import React, { useState } from 'react';
import {
  Camera,
  FileText,
  Info,
  Home,
  Layers,
  ShieldCheck,
  Mic,
  Cpu,
  Code2,
  Calendar,
  Heart,
  ExternalLink,
  MapPin,
  WifiOff,
  CheckCircle2,
  ChevronLeft,
  Sparkles,
  Mail,
} from 'lucide-react';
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

// Reusable native mobile app shell (branded top bar + scrollable content + native bottom tab bar)
function MobileAppShell({
  accent,
  bgClass = 'bg-[#0e1015]',
  headerBg = 'bg-[#12151c]/95',
  logoSrc,
  pixelated = false,
  title,
  subtitle,
  tabs,
  activeTab,
  onTabChange,
  onBack,
  onHome,
  headerAction,
  children,
}) {
  return (
    <div className={`fixed inset-0 z-[85] ${bgClass} text-white flex flex-col pt-11`}>
      {/* App Branded Navigation Bar */}
      <div className={`h-14 px-3 border-b border-white/[0.08] ${headerBg} backdrop-blur-xl flex items-center justify-between gap-2 flex-shrink-0`}>
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-0.5 text-[14px] font-medium cursor-pointer pr-1"
          style={{ color: accent }}
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="text-[13px]">OS</span>
        </button>

        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-[9px] bg-white overflow-hidden flex items-center justify-center flex-shrink-0 shadow">
            <img
              src={logoSrc}
              alt={title}
              className="w-full h-full object-contain p-0.5"
              style={pixelated ? { imageRendering: 'pixelated' } : undefined}
            />
          </div>
          <div className="min-w-0 text-left">
            <h2 className="text-[14px] font-bold text-white leading-tight truncate">{title}</h2>
            <p className="text-[10px] text-white/60 leading-none truncate mt-0.5">{subtitle}</p>
          </div>
        </div>

        <div className="min-w-[44px] flex justify-end">{headerAction || null}</div>
      </div>

      {/* App Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4 pb-6 text-left">{children}</div>

      {/* Native App Bottom Tab Bar */}
      <div className={`border-t border-white/[0.09] ${headerBg} backdrop-blur-xl flex-shrink-0`}>
        <div className="flex items-center justify-around px-2 pt-2 pb-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className="flex flex-col items-center gap-1 px-4 py-1 cursor-pointer transition-colors"
                style={{ color: active ? accent : 'rgba(255,255,255,0.48)' }}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-semibold">{tab.label}</span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={onHome}
          aria-label="Return to Home Screen"
          className="w-full h-5 flex items-center justify-center cursor-pointer"
        >
          <span className="w-32 h-[4.5px] rounded-full bg-white/65" />
        </button>
      </div>
    </div>
  );
}

// ======================================================
// 1. CITYSCAN INDEPENDENT MOBILE APP
// ======================================================
const SAMPLE_SCANS = [
  { label: 'Pothole Detected', severity: 'High', area: 'Road Surface · Sample Frame', note: 'On-device YOLOv8 + TFLite preview' },
  { label: 'Surface Crack', severity: 'Medium', area: 'Asphalt Lane · Sample Frame', note: 'Geotagged local inspection' },
  { label: 'Pipeline Defect', severity: 'High', area: 'Civic Utility · Sample Frame', note: 'Offline edge inference mode' },
];

export function CityScanApp({ onBack }) {
  const [tab, setTab] = useState('scan');
  const [scanIdx, setScanIdx] = useState(0);
  const [isScanning, setIsScanning] = useState(false);

  const current = SAMPLE_SCANS[scanIdx];

  const triggerScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setScanIdx((i) => (i + 1) % SAMPLE_SCANS.length);
      setIsScanning(false);
    }, 550);
  };

  return (
    <MobileAppShell
      accent="#2dd4bf"
      bgClass="bg-[#091316]"
      headerBg="bg-[#0d1c20]/95"
      logoSrc="/mobile-icons/cityscan.png"
      title="CityScan"
      subtitle="AI Road Defect Detection"
      activeTab={tab}
      onTabChange={setTab}
      onBack={onBack}
      onHome={onBack}
      tabs={[
        { id: 'scan', label: 'Scan', icon: Camera },
        { id: 'reports', label: 'Reports', icon: FileText },
        { id: 'info', label: 'About', icon: Info },
      ]}
      headerAction={
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#2dd4bf]/15 border border-[#2dd4bf]/30 text-[9.5px] font-semibold text-[#2dd4bf]">
          <WifiOff className="w-2.5 h-2.5" /> Offline
        </span>
      }
    >
      {tab === 'scan' && (
        <div className="flex flex-col gap-4">
          {/* Mobile Camera Viewfinder Simulation */}
          <div className="relative rounded-[24px] overflow-hidden border border-[#2dd4bf]/30 bg-black aspect-[4/3]">
            <img
              src="/projects/cityscan.png"
              alt="CityScan app preview"
              className={`w-full h-full object-cover transition-all duration-300 ${isScanning ? 'opacity-50 scale-105' : 'opacity-85'}`}
            />
            <div className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-t from-black/75 via-transparent to-black/40">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono text-[#2dd4bf] border border-[#2dd4bf]/30">
                  YOLOv8 · TFLite
                </span>
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono text-white/85">
                  Simulated Preview
                </span>
              </div>

              {/* Viewfinder framing corners */}
              <div className="w-40 h-24 mx-auto border-2 border-[#2dd4bf]/80 rounded-xl relative flex items-end justify-center pb-1.5">
                <span className="px-2 py-0.5 rounded bg-[#2dd4bf] text-[#042f2e] text-[10px] font-bold">
                  {isScanning ? 'Scanning...' : current.label}
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] text-white/90">
                <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#2dd4bf]" /> Geotag ready</span>
                <span className="font-semibold text-[#fbbf24]">Severity: {current.severity}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={triggerScan}
            className="w-full py-3.5 rounded-2xl bg-[#2dd4bf] text-[#042f2e] font-bold text-[14px] active:scale-[0.98] transition cursor-pointer"
          >
            {isScanning ? 'Running Edge Model...' : 'Simulate Defect Scan'}
          </button>

          <div className="rounded-[20px] bg-white/[0.05] border border-white/[0.09] p-4 flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-wider font-mono text-[#2dd4bf]">Last Detection (Demo)</span>
            <p className="text-[15px] font-semibold text-white">{current.label}</p>
            <p className="text-[12px] text-white/70">{current.area} · {current.note}</p>
          </div>
        </div>
      )}

      {tab === 'reports' && (
        <div className="flex flex-col gap-3">
          <h3 className="text-[17px] font-bold text-white">Core Capabilities</h3>
          {[
            'Real-time detection of potholes, cracks & pipeline defects using YOLOv8 + TensorFlow Lite',
            'Automated severity assessment for prioritizing repair urgency',
            'Geotagged reporting for locating road defects accurately',
            'Offline on-device inference without requiring active internet',
          ].map((feat) => (
            <div key={feat} className="rounded-[18px] bg-white/[0.05] border border-white/[0.08] p-4 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#2dd4bf] mt-0.5 flex-shrink-0" />
              <p className="text-[13px] text-white/85 leading-relaxed">{feat}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'info' && (
        <div className="flex flex-col gap-4">
          <div className="rounded-[22px] bg-white/[0.05] border border-white/[0.08] p-4 flex flex-col gap-3">
            <img src="/mobile-icons/cityscan.png" alt="CityScan" className="w-24 h-16 object-contain bg-white rounded-xl p-2" />
            <p className="text-[13px] text-white/85 leading-relaxed">
              Flutter mobile edge AI application using YOLOv8 and TensorFlow Lite for real-time road and pipeline defect detection, severity assessment, geotagged reporting, and offline inference.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {['Flutter', 'YOLOv8', 'TensorFlow Lite', 'Geotagging', 'Offline AI'].map((s) => (
                <span key={s} className="text-[11px] px-2.5 py-1 rounded-full bg-[#2dd4bf]/15 border border-[#2dd4bf]/25 text-[#99f6e4]">{s}</span>
              ))}
            </div>
          </div>

          <a
            href="https://city-scan-website.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-2xl bg-[#2dd4bf] text-[#042f2e] font-bold text-[13.5px] flex items-center justify-center gap-2"
          >
            Open Live Website <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://github.com/RareDeadPool/AI-powered-infrastructure-Damage-Detection"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-2xl bg-white/[0.08] border border-white/[0.12] text-white font-semibold text-[13.5px] flex items-center justify-center gap-2"
          >
            <GithubIcon className="w-4 h-4" /> GitHub Repository
          </a>
        </div>
      )}
    </MobileAppShell>
  );
}

// ======================================================
// 2. KALPAK INSULATION INDEPENDENT MOBILE APP
// ======================================================
export function KalpakApp({ onBack }) {
  const [tab, setTab] = useState('home');

  return (
    <MobileAppShell
      accent="#ef4444"
      bgClass="bg-[#121113]"
      headerBg="bg-[#1b181b]/95"
      logoSrc="/mobile-icons/kalpak.png"
      title="Kalpak Insulation"
      subtitle="Industrial Client Platform"
      activeTab={tab}
      onTabChange={setTab}
      onBack={onBack}
      onHome={onBack}
      tabs={[
        { id: 'home', label: 'Home', icon: Home },
        { id: 'services', label: 'Features', icon: Layers },
        { id: 'portal', label: 'Backend', icon: ShieldCheck },
      ]}
      headerAction={
        <a
          href="https://kalpakinsulation.online"
          target="_blank"
          rel="noopener noreferrer"
          className="px-2.5 py-1 rounded-full bg-[#ef4444] text-white text-[10.5px] font-bold"
        >
          Visit
        </a>
      }
    >
      {tab === 'home' && (
        <div className="flex flex-col gap-4">
          <div className="rounded-[24px] bg-gradient-to-br from-[#dc2626] via-[#b91c1c] to-[#7f1d1d] p-5 flex items-center gap-4 shadow-lg">
            <div className="w-16 h-16 rounded-2xl bg-white p-2 flex items-center justify-center flex-shrink-0 shadow">
              <img src="/mobile-icons/kalpak.png" alt="Kalpak Insulation" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">Live Client Website</span>
              <h3 className="text-[19px] font-bold text-white leading-tight mt-0.5">Kalpak Insulation</h3>
              <p className="text-[11.5px] text-white/85 mt-1">Full-Stack Web Development</p>
            </div>
          </div>

          <div className="rounded-[20px] bg-white/[0.05] border border-white/[0.08] p-4">
            <p className="text-[13px] text-white/85 leading-relaxed">
              Developed a responsive client website for an industrial insulation company using React, Vite, Tailwind CSS and React Router, with animated UI (GSAP, Framer Motion) and service, project, contact and quote-request pages.
            </p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {['React', 'Vite', 'Tailwind CSS', 'React Router', 'GSAP', 'Framer Motion', 'Firebase', 'EmailJS'].map((t) => (
                <span key={t} className="text-[10.5px] px-2.5 py-1 rounded-full bg-[#ef4444]/15 border border-[#ef4444]/25 text-[#fecaca]">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <a
            href="https://kalpakinsulation.online"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-2xl bg-[#ef4444] text-white font-bold text-[13.5px] flex items-center justify-center gap-2"
          >
            Open kalpakinsulation.online <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://github.com/RareDeadPool/kalpakinsulation"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-2xl bg-white/[0.08] border border-white/[0.12] text-white font-semibold text-[13.5px] flex items-center justify-center gap-2"
          >
            <GithubIcon className="w-4 h-4" /> View GitHub Repo
          </a>
        </div>
      )}

      {tab === 'services' && (
        <div className="flex flex-col gap-3">
          <h3 className="text-[17px] font-bold text-white">Website Modules</h3>
          {[
            { title: 'Services & Projects', desc: 'Responsive industrial catalog pages built with React, Vite, Tailwind CSS, and React Router.' },
            { title: 'Animated Experience', desc: 'Smooth motion transitions crafted with GSAP and Framer Motion.' },
            { title: 'Quote-Request Flow', desc: 'Dedicated quote-request and contact pages tailored for industrial customers.' },
            { title: 'EmailJS Enquiries', desc: 'Customer enquiry handling connected directly via EmailJS.' },
          ].map((card) => (
            <div key={card.title} className="rounded-[18px] bg-white/[0.05] border border-white/[0.08] p-4 flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#f87171] mt-1 flex-shrink-0" />
              <div>
                <p className="text-[14px] font-semibold text-white">{card.title}</p>
                <p className="text-[12.5px] text-white/75 mt-1 leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'portal' && (
        <div className="flex flex-col gap-3">
          <h3 className="text-[17px] font-bold text-white">Firebase Architecture</h3>
          {[
            { title: 'Firebase Authentication', desc: 'Protected admin-only dashboard access.' },
            { title: 'Firestore Security Rules', desc: 'Role-gated database rules securing client and certificate data.' },
            { title: 'Cloud Functions', desc: 'Serverless backend logic powering certificate verification workflows.' },
          ].map((item) => (
            <div key={item.title} className="rounded-[18px] bg-white/[0.05] border border-white/[0.08] p-4 flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-[#f87171] mt-1 flex-shrink-0" />
              <div>
                <p className="text-[14px] font-semibold text-white">{item.title}</p>
                <p className="text-[12.5px] text-white/75 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </MobileAppShell>
  );
}

// ======================================================
// 3. E.D.I.T.H INDEPENDENT MOBILE ASSISTANT APP
// ======================================================
const EDITH_COMMANDS = [
  { cmd: 'Read active window', reply: 'OCR captured active window text → ready for local speech synthesis.' },
  { cmd: 'Status check', reply: 'ONNX runtime & Whisper speech pipeline standing by (Ongoing dev).' },
  { cmd: 'Launch app demo', reply: 'Windows UI Automation action dispatched locally without cloud calls.' },
];

export function EdithApp({ onBack }) {
  const [tab, setTab] = useState('voice');
  const [activeReply, setActiveReply] = useState('Tap a command below to preview the local E.D.I.T.H assistant flow.');
  const [isListening, setIsListening] = useState(false);

  const runVoice = (item) => {
    setIsListening(true);
    setActiveReply(`Listening: "${item.cmd}"...`);
    setTimeout(() => {
      setIsListening(false);
      setActiveReply(item.reply);
    }, 500);
  };

  return (
    <MobileAppShell
      accent="#22d3ee"
      bgClass="bg-[#0b0d1a]"
      headerBg="bg-[#101326]/95"
      logoSrc="/mobile-icons/edith.png"
      pixelated={true}
      title="E.D.I.T.H"
      subtitle="Ongoing · Local AI Assistant"
      activeTab={tab}
      onTabChange={setTab}
      onBack={onBack}
      onHome={onBack}
      tabs={[
        { id: 'voice', label: 'Assistant', icon: Mic },
        { id: 'pipeline', label: 'Pipeline', icon: Cpu },
        { id: 'source', label: 'Source', icon: Code2 },
      ]}
      headerAction={
        <span className="px-2 py-0.5 rounded-full bg-[#f472b6]/15 border border-[#f472b6]/35 text-[9.5px] font-semibold text-[#f9a8d4]">
          WIP
        </span>
      }
    >
      {tab === 'voice' && (
        <div className="flex flex-col items-center gap-4 pt-2">
          {/* Pixel Avatar */}
          <div className="relative w-28 h-28 rounded-[28px] bg-[#171b36] border-2 border-[#22d3ee]/45 flex items-center justify-center shadow-[0_0_32px_rgba(34,211,238,0.22)]">
            <img
              src="/mobile-icons/edith.png"
              alt="E.D.I.T.H"
              className="w-24 h-24 object-contain"
              style={{ imageRendering: 'pixelated' }}
            />
          </div>

          {/* Animated Waveform */}
          <div className="flex items-center gap-1 h-8">
            {[12, 26, 18, 30, 22, 16, 28, 14].map((h, idx) => (
              <motion.span
                key={idx}
                animate={isListening ? { height: [8, h, 10] } : { height: Math.max(6, h * 0.45) }}
                transition={isListening ? { repeat: Infinity, duration: 0.45, delay: idx * 0.05 } : { duration: 0.25 }}
                className="w-1.5 rounded-full bg-gradient-to-t from-[#ec4899] to-[#22d3ee]"
              />
            ))}
          </div>

          {/* Assistant response box */}
          <div className="w-full rounded-[20px] bg-white/[0.06] border border-[#22d3ee]/25 p-4 text-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#22d3ee]">Local Simulation</span>
            <p className="text-[13px] text-white/90 mt-1.5 leading-relaxed">{activeReply}</p>
          </div>

          {/* Quick command chips */}
          <div className="w-full flex flex-col gap-2">
            {EDITH_COMMANDS.map((item) => (
              <button
                key={item.cmd}
                type="button"
                onClick={() => runVoice(item)}
                className="w-full px-4 py-3 rounded-2xl bg-[#171b36] hover:bg-[#1f2547] border border-white/10 text-left flex items-center justify-between cursor-pointer active:scale-[0.98] transition"
              >
                <span className="text-[13px] font-medium text-white">&ldquo;{item.cmd}&rdquo;</span>
                <Sparkles className="w-4 h-4 text-[#22d3ee]" />
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === 'pipeline' && (
        <div className="flex flex-col gap-3">
          <h3 className="text-[17px] font-bold text-white">On-Device Architecture</h3>
          {[
            { step: '01', name: 'Whisper Speech Recognition', desc: 'Captures and transcribes spoken commands locally on Windows.' },
            { step: '02', name: 'ONNX Neural Inference', desc: 'Runs local neural network inference without relying on cloud APIs.' },
            { step: '03', name: 'OCR Screen Understanding', desc: 'Reads on-screen desktop context directly from active windows.' },
            { step: '04', name: 'Windows UI Automation + TTS', desc: 'Controls desktop apps and replies via local speech synthesis.' },
          ].map((m) => (
            <div key={m.step} className="rounded-[18px] bg-[#141830] border border-[#22d3ee]/20 p-4 flex items-start gap-3">
              <span className="text-[11px] font-mono font-bold text-[#22d3ee] bg-[#22d3ee]/10 px-2 py-1 rounded-lg">{m.step}</span>
              <div>
                <p className="text-[13.5px] font-semibold text-white">{m.name}</p>
                <p className="text-[12px] text-white/75 mt-0.5 leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'source' && (
        <div className="flex flex-col gap-4">
          <div className="rounded-[22px] bg-[#141830] border border-white/10 p-4 flex flex-col gap-3">
            <p className="text-[13px] text-white/85 leading-relaxed">
              Local, voice-driven Windows desktop assistant being architected in Python for private, on-device AI processing and desktop automation.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {['Python', 'ONNX', 'Whisper', 'Speech Synthesis', 'OCR', 'Windows UI Automation'].map((t) => (
                <span key={t} className="text-[11px] px-2.5 py-1 rounded-full bg-[#22d3ee]/15 border border-[#22d3ee]/25 text-[#a5f3fc]">{t}</span>
              ))}
            </div>
          </div>

          <a
            href="https://github.com/RareDeadPool/E.D.I.T.H"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-2xl bg-[#22d3ee] text-[#082f49] font-bold text-[13.5px] flex items-center justify-center gap-2"
          >
            <GithubIcon className="w-4 h-4" /> View E.D.I.T.H on GitHub
          </a>
        </div>
      )}
    </MobileAppShell>
  );
}

// ======================================================
// 4. SHIVNER PRATISHTHAN INDEPENDENT MOBILE APP
// ======================================================
export function ShivnerApp({ onBack }) {
  const [tab, setTab] = useState('home');

  return (
    <MobileAppShell
      accent="#fbbf24"
      bgClass="bg-[#16120b]"
      headerBg="bg-[#20190e]/95"
      logoSrc="/mobile-icons/shivner.png"
      title="Shivner NGO"
      subtitle="Shivner Pratishthan"
      activeTab={tab}
      onTabChange={setTab}
      onBack={onBack}
      onHome={onBack}
      tabs={[
        { id: 'home', label: 'Home', icon: Home },
        { id: 'events', label: 'Events', icon: Calendar },
        { id: 'donate', label: 'Donate', icon: Heart },
      ]}
      headerAction={
        <a
          href="https://www.shivnerpratishthan.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-2.5 py-1 rounded-full bg-[#fbbf24] text-[#451a03] text-[10.5px] font-bold"
        >
          Site
        </a>
      }
    >
      {tab === 'home' && (
        <div className="flex flex-col gap-4">
          <div className="rounded-[24px] bg-gradient-to-br from-[#f59e0b] to-[#b45309] p-4 flex items-center gap-3.5 shadow-lg">
            <div className="w-16 h-16 rounded-2xl bg-white p-1 flex items-center justify-center flex-shrink-0">
              <img src="/mobile-icons/shivner.png" alt="Shivner Pratishthan" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#fffbeb]/85">NGO Platform</span>
              <h3 className="text-[18px] font-bold text-white leading-tight">Shivner Pratishthan</h3>
              <p className="text-[11.5px] text-[#fffbeb]/90">Web + React Native Mobile App</p>
            </div>
          </div>

          <div className="rounded-[20px] overflow-hidden border border-white/10">
            <img src="/projects/shivner.png" alt="Shivner Pratishthan portal" className="w-full aspect-video object-cover" />
          </div>

          <p className="text-[13px] text-white/85 leading-relaxed">
            NGO management website and mobile app built using React.js, Express.js, Node.js, MongoDB, and React Native — featuring Razorpay donations, event management, and user engagement tools.
          </p>

          <div className="flex flex-wrap gap-1.5">
            {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'React Native', 'Razorpay'].map((t) => (
              <span key={t} className="text-[11px] px-2.5 py-1 rounded-full bg-[#fbbf24]/15 border border-[#fbbf24]/25 text-[#fde68a]">{t}</span>
            ))}
          </div>

          <a
            href="https://www.shivnerpratishthan.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-2xl bg-[#fbbf24] text-[#451a03] font-bold text-[13.5px] flex items-center justify-center gap-2"
          >
            Open shivnerpratishthan.org <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://github.com/KishuKing/Shivner-Pratishthan-Frontend"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-2xl bg-white/[0.08] border border-white/[0.12] text-white font-semibold text-[13.5px] flex items-center justify-center gap-2"
          >
            <GithubIcon className="w-4 h-4" /> GitHub Repository
          </a>
        </div>
      )}

      {tab === 'events' && (
        <div className="flex flex-col gap-3">
          <h3 className="text-[17px] font-bold text-white">Community Features</h3>
          {[
            { title: 'Event Management', desc: 'Organize and publish social, educational, cultural, and sports initiatives for Shivner Pratishthan.' },
            { title: 'Cross-Platform Reach', desc: 'Unified React.js web portal paired with a React Native companion mobile application.' },
            { title: 'User Engagement Tools', desc: 'Backed by Node.js, Express.js, and MongoDB for reliable community participation flows.' },
          ].map((ev) => (
            <div key={ev.title} className="rounded-[18px] bg-white/[0.05] border border-white/[0.08] p-4">
              <p className="text-[14px] font-semibold text-[#fde68a]">{ev.title}</p>
              <p className="text-[12.5px] text-white/80 mt-1 leading-relaxed">{ev.desc}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'donate' && (
        <div className="flex flex-col gap-4">
          <div className="rounded-[22px] bg-white/[0.05] border border-[#fbbf24]/25 p-5 flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#fbbf24]/20 flex items-center justify-center">
              <Heart className="w-6 h-6 text-[#fbbf24]" />
            </div>
            <h3 className="text-[17px] font-bold text-white">Razorpay Donations</h3>
            <p className="text-[13px] text-white/80 leading-relaxed">
              The live Shivner Pratishthan platform integrates Razorpay to support secure online donations for community programs.
            </p>
            <a
              href="https://www.shivnerpratishthan.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-2xl bg-[#fbbf24] text-[#451a03] font-bold text-[13.5px] flex items-center justify-center gap-2 mt-1"
            >
              Visit Live Portal <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </MobileAppShell>
  );
}
