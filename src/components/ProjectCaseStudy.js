'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Star,
  CheckCircle2,
  ExternalLink,
  ShieldAlert,
  RefreshCw,
  Monitor,
  Smartphone,
  Globe,
  BookOpen,
  Terminal,
  Sparkles,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS_DATA } from '../data/projectsData';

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

const BOOT_LOGS = {
  cityscan: [
    '[SYSTEM] Initializing TensorFlow Lite runtime (simulated preview)...',
    '[SYSTEM] Loading YOLOv8 road defect model for on-device inference...',
    '[SYSTEM] Ready for offline pothole, crack & pipeline scanning.',
  ],
  kalpak: [
    '[SYSTEM] Booting Kalpak Insulation Vite + React client bundle...',
    '[SYSTEM] Connected Firebase Auth, Firestore rules & Cloud Functions.',
    '[SYSTEM] GSAP / Framer Motion UI and EmailJS enquiries active.',
  ],
  edith: [
    '[SYSTEM] Starting E.D.I.T.H local Windows assistant pipeline (simulated)...',
    '[SYSTEM] Loaded Whisper speech recognition + ONNX inference modules.',
    '[SYSTEM] OCR screen reader & Windows UI automation standing by.',
  ],
  shivner: [
    '[SYSTEM] Connecting Shivner Pratishthan React.js & React Native apps...',
    '[SYSTEM] Express.js + Node.js API & MongoDB collections ready.',
    '[SYSTEM] Razorpay donations & event workflows initialized.',
  ],
};

const LOG_GENERATORS = {
  cityscan: [
    () => '[YOLOv8] Scanning frame for potholes, cracks, and pipeline defects...',
    () => '[TFLite] Offline on-device inference completed cleanly.',
    () => '[GeoTag] Logged defect coordinates and severity assessment.',
    () => '[Flutter] Updated local inspection report entry.',
  ],
  kalpak: [
    () => '[Router] Rendered responsive services & projects pages.',
    () => '[Motion] Triggered GSAP + Framer Motion section transition.',
    () => '[Firebase] Admin dashboard & certificate verification check passed.',
    () => '[EmailJS] Ready to dispatch customer quote-request enquiries.',
  ],
  edith: [
    () => '[Whisper] Transcribed local voice command on-device.',
    () => '[ONNX] Executed neural network intent classification locally.',
    () => '[OCR] Parsed active Windows desktop screen text context.',
    () => '[UI Auto] Dispatched desktop automation action to target window.',
  ],
  shivner: [
    () => '[API] GET /events — serving active Shivner Pratishthan programs.',
    () => '[MongoDB] Synced event registrations & engagement updates.',
    () => '[Razorpay] Donation checkout workflow ready.',
    () => '[React Native] Mobile companion synced with web portal.',
  ],
};

export default function ProjectCaseStudy({ id, onClose }) {
  return <ProjectCaseStudyView key={id} id={id} onClose={onClose} />;
}

function ProjectCaseStudyView({ id, onClose }) {
  const project = PROJECTS_DATA[id];
  const hasLiveLink = Boolean(project?.liveLink);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'sandbox'
  const [activePreviewMode, setActivePreviewMode] = useState(hasLiveLink ? 'desktop' : 'console');
  const [isIframeLoading, setIsIframeLoading] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [consoleLogs, setConsoleLogs] = useState(() => [...(BOOT_LOGS[id] || [])]);
  const [lightboxImage, setLightboxImage] = useState(null);
  const consoleEndRef = useRef(null);

  useEffect(() => {
    if (activePreviewMode === 'console' && BOOT_LOGS[id]) {
      const interval = setInterval(() => {
        const generators = LOG_GENERATORS[id];
        if (generators) {
          const randomIdx = Math.floor(Math.random() * generators.length);
          const newLog = generators[randomIdx]();
          setConsoleLogs((prev) => [...prev, newLog].slice(-30));
        }
      }, 1800);

      return () => clearInterval(interval);
    }
  }, [activePreviewMode, id]);

  useEffect(() => {
    if (activePreviewMode === 'console') {
      consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [consoleLogs, activePreviewMode]);

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center text-[#a1a1aa] font-sans p-12">
        <ShieldAlert className="w-12 h-12 text-red-400 mb-4" />
        <h2 className="text-xl font-semibold text-[#f5f6f8] mb-2">Project Not Found</h2>
        <button
          onClick={onClose}
          className="lg-inner mt-4 px-5 py-2 rounded-full text-[#e5e5ea] hover:bg-white/[0.1] transition cursor-pointer"
        >
          Back to Desktop
        </button>
      </div>
    );
  }

  const handleReload = () => {
    if (activePreviewMode === 'console') {
      setConsoleLogs([
        '[SYSTEM] Connection reset requested...',
        '[SYSTEM] Re-initializing preview stream...',
        ...(BOOT_LOGS[id] || []),
      ]);
    } else {
      setIsIframeLoading(true);
      setReloadKey((prev) => prev + 1);
    }
  };

  return (
    <div
      className="flex flex-col font-sans select-text pb-20 relative text-[#d5dbe3]"
      style={{ '--project-accent': project.accentHex }}
    >
      {/* Hero Banner */}
      <section
        className="relative pt-9 pb-10 px-6 sm:px-10 md:px-14 border-b border-white/[0.08] select-text overflow-hidden flex-shrink-0"
        style={{
          background: `linear-gradient(180deg, ${project.accentHex}14 0%, transparent 100%)`,
        }}
      >
        <div
          className="absolute right-[-10%] top-[-20%] w-[45vw] h-[45vw] rounded-full blur-[130px] opacity-15 pointer-events-none"
          style={{ background: `radial-gradient(circle, ${project.accentHex} 0%, transparent 70%)` }}
        />

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
          <div className="flex-grow text-left">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="text-[10px] font-mono tracking-widest uppercase font-semibold px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.1]"
                style={{ color: project.accentHex, borderColor: `${project.accentHex}38` }}
              >
                {project.stack[0]} Project
              </span>
              {project.status && (
                <span className="text-[10px] font-mono text-[#f6c0a6] bg-[#f3a988]/10 border border-[#f3a988]/25 px-2.5 py-1 rounded-full">
                  {project.status}
                </span>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#f5f6f8] tracking-tight mt-4 mb-2.5">
              {project.title}
            </h1>
            <p className="text-[#c9d0d9]/80 text-[13.5px] leading-relaxed max-w-2xl">
              {project.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 flex-shrink-0 select-none">
            {project.gitLink && (
              <a
                href={project.gitLink}
                target="_blank"
                rel="noopener noreferrer"
                className="lg-inner flex items-center gap-2 text-[#e5e5ea] hover:text-white hover:bg-white/[0.1] font-medium text-[12px] px-4 py-2 rounded-full transition cursor-pointer"
              >
                <GithubIcon className="w-4 h-4" /> GitHub
              </a>
            )}
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#0a0a0c] font-semibold text-[12px] px-4 py-2 rounded-full hover:opacity-90 transition cursor-pointer"
                style={{ backgroundColor: project.accentHex }}
              >
                Live Website <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Tab Switcher */}
      <section className="px-6 sm:px-10 md:px-14 pb-2 select-none mt-2">
        <div className="max-w-5xl mx-auto flex border-b border-white/[0.08]">
          {[
            { key: 'overview', label: 'Overview & Architecture', icon: BookOpen },
            { key: 'sandbox', label: hasLiveLink ? 'Live Preview & Logs' : 'Pipeline Simulation', icon: Sparkles },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-5 py-3 border-b-2 text-[12.5px] font-semibold tracking-wide transition duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#f5f6f8]'
                    : 'border-transparent text-[#8e8e93] hover:text-[#d5dbe3]'
                }`}
                style={isActive ? { borderBottomColor: project.accentHex, color: project.accentHex } : undefined}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Content */}
      <section className="flex-grow px-6 sm:px-10 md:px-14 py-6 min-h-[420px]">
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
              >
                {/* Left Columns */}
                <div className="lg:col-span-2 flex flex-col gap-5 text-left">
                  <div className="lg-card rounded-[22px] p-6">
                    <h4 className="text-[10.5px] font-semibold text-[#a1a1aa] uppercase tracking-[0.12em] mb-3 font-mono">
                      Summary
                    </h4>
                    <p className="text-[#d7dde5]/90 text-[13.5px] leading-relaxed">
                      {project.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.stack.map((tech) => (
                        <span key={tech} className="lg-chip text-[11px] font-medium px-2.5 py-1 rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="lg-card rounded-[22px] p-6">
                      <div className="flex items-center gap-2 text-[#f3a988] mb-3 select-none">
                        <ShieldAlert className="w-4 h-4" />
                        <h4 className="text-[10.5px] font-semibold uppercase tracking-[0.12em] font-mono">The Challenge</h4>
                      </div>
                      <p className="text-[#c9d0d9]/85 text-[12.5px] leading-relaxed">
                        {project.problem}
                      </p>
                    </div>

                    <div className="lg-card rounded-[22px] p-6">
                      <div className="flex items-center gap-2 text-[#7db8ff] mb-3 select-none">
                        <CheckCircle2 className="w-4 h-4" />
                        <h4 className="text-[10.5px] font-semibold uppercase tracking-[0.12em] font-mono">The Solution</h4>
                      </div>
                      <p className="text-[#c9d0d9]/85 text-[12.5px] leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  <div className="lg-card rounded-[22px] p-6">
                    <h4 className="text-[10.5px] font-semibold text-[#a1a1aa] uppercase tracking-[0.12em] mb-4 font-mono">
                      Key Highlights
                    </h4>
                    <ul className="flex flex-col gap-3">
                      {project.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-[#d7dde5]/90 text-[13px] leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#7db8ff]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Sidebar */}
                <div className="flex flex-col gap-5 text-left">
                  <div className="lg-card rounded-[22px] p-5 flex flex-col">
                    <div className="flex items-center gap-2 mb-3 select-none">
                      <Star className="w-4 h-4 text-[#f3a988]" />
                      <h4 className="text-[10.5px] font-semibold text-[#a1a1aa] uppercase tracking-[0.12em] font-mono">
                        Role & Contribution
                      </h4>
                    </div>
                    <p className="text-[#c9d0d9]/85 text-[12.5px] leading-relaxed">
                      {project.role}
                    </p>
                  </div>

                  <div className="lg-card rounded-[22px] p-5 flex flex-col">
                    <h4 className="text-[10.5px] font-semibold text-[#a1a1aa] uppercase tracking-[0.12em] mb-3.5 font-mono select-none">
                      {project.mockScreens.length > 0 ? 'Preview Screenshots' : 'Project Links'}
                    </h4>
                    {project.mockScreens.length > 0 ? (
                      <div className="flex flex-col gap-4 select-none">
                        {project.mockScreens.map((screen, idx) => (
                          <div
                            key={idx}
                            onClick={() => setLightboxImage(screen)}
                            className="rounded-xl border border-white/[0.1] bg-[#141416] overflow-hidden flex flex-col group/item transition duration-300 cursor-zoom-in hover:border-white/[0.22]"
                          >
                            <div className="flex items-center gap-1.5 px-3 py-2 bg-white/[0.03] border-b border-white/[0.06] select-none flex-shrink-0">
                              <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                              <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                              <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
                            </div>
                            <div className="relative w-full aspect-video bg-zinc-900 overflow-hidden">
                              <img
                                src={screen}
                                alt={`${project.title} preview`}
                                className="w-full h-full object-cover group-hover/item:scale-105 transition duration-300"
                              />
                              <div className="absolute inset-0 bg-black/35 opacity-0 group-hover/item:opacity-100 transition duration-300 flex items-center justify-center">
                                <span className="bg-black/70 text-white border border-white/15 text-[10.5px] font-medium px-3 py-1 rounded-full">
                                  Click to Zoom
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="lg-inner rounded-[16px] p-4 flex flex-col gap-3 text-[12.5px]">
                        <p className="text-[#c9d0d9]/80 leading-relaxed">
                          {project.liveLink
                            ? 'Open the live deployment or inspect the source repository below.'
                            : 'This is a local desktop project in ongoing development. Explore the source code on GitHub or view the simulated pipeline log tab.'}
                        </p>
                        <div className="flex flex-col gap-2">
                          {project.liveLink && (
                            <a
                              href={project.liveLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="lg-btn-accent flex items-center justify-center gap-1.5 text-[12px] font-semibold px-4 py-2 rounded-full"
                            >
                              Open Live Website <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {project.gitLink && (
                            <a
                              href={project.gitLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="lg-chip flex items-center justify-center gap-1.5 text-[12px] font-medium px-4 py-2 rounded-full"
                            >
                              <GithubIcon className="w-3.5 h-3.5" /> View GitHub Repo
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'sandbox' && (
              <motion.div
                key="sandbox"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                <div className="lg-card rounded-[24px] overflow-hidden flex flex-col">
                  {/* Browser / Console Controls */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 bg-white/[0.025] border-b border-white/[0.08] select-none">
                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                      <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                        <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                        <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                      </div>
                      <button
                        onClick={handleReload}
                        className="p-1.5 text-[#a1a1aa] hover:text-white rounded-lg hover:bg-white/[0.08] transition cursor-pointer"
                        title={activePreviewMode === 'console' ? 'Reset Logs' : 'Reload frame'}
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isIframeLoading ? 'animate-spin' : ''}`} />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 bg-white/[0.05] border border-white/[0.09] rounded-xl px-4 py-1 text-[11px] font-medium text-[#d5dbe3] w-full sm:max-w-md truncate text-center justify-center font-mono">
                      <Globe className="w-3.5 h-3.5 text-[#8e8e93] flex-shrink-0" />
                      <span className="truncate select-all">
                        {activePreviewMode === 'console' || !project.liveLink
                          ? `sim://${project.id}/pipeline-logs`
                          : project.liveLink}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 justify-end w-full sm:w-auto flex-wrap">
                      <div className="flex items-center bg-white/[0.05] border border-white/[0.09] rounded-xl p-0.5">
                        {[
                          ...(hasLiveLink
                            ? [
                                { key: 'desktop', label: 'Desktop', icon: Monitor },
                                { key: 'mobile', label: 'Mobile', icon: Smartphone },
                              ]
                            : []),
                          { key: 'console', label: 'Logs', icon: Terminal },
                        ].map((mode) => {
                          const Icon = mode.icon;
                          const isActive = activePreviewMode === mode.key;
                          return (
                            <button
                              key={mode.key}
                              onClick={() => {
                                setActivePreviewMode(mode.key);
                                setIsIframeLoading(false);
                                if (mode.key === 'console') {
                                  setConsoleLogs([...(BOOT_LOGS[id] || [])]);
                                }
                              }}
                              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10.5px] font-semibold transition cursor-pointer ${
                                isActive
                                  ? 'bg-white/[0.14] text-white'
                                  : 'text-[#8e8e93] hover:text-[#e5e5ea]'
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">{mode.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {project.liveLink && activePreviewMode !== 'console' && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.09] text-[#d5dbe3] hover:text-white rounded-xl transition cursor-pointer"
                          title="Open in new tab"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Viewport */}
                  <div className="bg-[#141416] p-4 sm:p-6 flex justify-center items-center overflow-hidden min-h-[420px] md:min-h-[540px]">
                    <motion.div
                      layout
                      transition={{ type: 'spring', stiffness: 200, damping: 26 }}
                      className={`bg-zinc-950 border border-white/[0.1] rounded-xl overflow-hidden shadow-2xl relative flex flex-col transition-all duration-300 ${
                        activePreviewMode === 'mobile'
                          ? 'w-[360px] h-[580px] sm:w-[390px] sm:h-[620px]'
                          : 'w-full max-w-5xl min-h-[380px] aspect-[16/10]'
                      }`}
                    >
                      {activePreviewMode === 'mobile' && (
                        <div className="h-5 bg-zinc-900 border-b border-white/5 flex items-center justify-center flex-shrink-0 select-none">
                          <div className="w-14 h-2.5 bg-black rounded-full" />
                        </div>
                      )}

                      <div className="flex-1 relative w-full h-full bg-[#0e0e11] overflow-hidden">
                        {activePreviewMode === 'console' || !project.liveLink ? (
                          <div className="absolute inset-0 bg-[#0d0d10] text-zinc-300 p-4 font-mono text-[11px] leading-relaxed flex flex-col justify-between select-text text-left">
                            <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-1.5">
                              {consoleLogs.map((log, idx) => {
                                const isSystem = log.startsWith('[SYSTEM]');
                                return (
                                  <div
                                    key={idx}
                                    className={isSystem ? 'text-[#8e8e93]' : 'text-[#7db8ff]'}
                                  >
                                    {log}
                                  </div>
                                );
                              })}
                              <div ref={consoleEndRef} />
                            </div>
                            <div className="border-t border-white/[0.06] pt-2 mt-2 flex items-center gap-2 flex-shrink-0 select-none text-[#8e8e93]">
                              <span>$</span>
                              <span className="text-[#d5dbe3]">preview --simulated {project.id}</span>
                              <span className="w-1.5 h-3 bg-[#7db8ff] animate-pulse ml-0.5" />
                            </div>
                          </div>
                        ) : (
                          <>
                            {isIframeLoading && (
                              <div className="absolute inset-0 bg-zinc-950/75 flex items-center justify-center backdrop-blur-sm z-20 select-none">
                                <div className="flex flex-col items-center gap-3">
                                  <RefreshCw className="w-8 h-8 animate-spin text-[#a1a1aa]" />
                                  <span className="text-[11px] text-[#a1a1aa] font-mono">Loading live deployment...</span>
                                </div>
                              </div>
                            )}

                            <iframe
                              key={reloadKey}
                              src={project.liveLink}
                              onLoad={() => setIsIframeLoading(false)}
                              className="w-full h-full border-0 bg-white"
                              title={`${project.title} live site`}
                              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                              loading="lazy"
                            />
                          </>
                        )}
                      </div>
                    </motion.div>
                  </div>

                  {project.liveLink && activePreviewMode !== 'console' && (
                    <div className="px-4 py-2.5 bg-white/[0.02] border-t border-white/[0.08] text-[11px] text-[#a1a1aa] text-center select-none">
                      <span>Some hosts block embedded frames. If the preview appears blank, </span>
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-semibold hover:opacity-90"
                        style={{ color: project.accentHex }}
                      >
                        open {project.title} directly
                      </a>
                      <span> in a new tab.</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 bg-black/95 z-[999] flex items-center justify-center p-4 backdrop-blur-md cursor-zoom-out"
          >
            <motion.img
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              src={lightboxImage}
              alt="Enlarged system preview"
              className="max-w-full max-h-[85vh] rounded-xl object-contain shadow-2xl border border-white/10"
            />
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
