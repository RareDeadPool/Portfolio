'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ART } from './DesktopIcons';

// Mini matching icons for non-ART desktop items so the entire dock matches DesktopIcons.jsx
function DockResumeIcon() {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full pointer-events-none" aria-hidden="true">
      <path d="M14 4h26l12 12v42a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#fdfdfd" />
      <path d="M40 4v10a2 2 0 0 0 2 2h10z" fill="#c9ced6" />
      <path d="M19 24h26M19 30h26M19 36h18" stroke="#c3c8d0" strokeWidth="2.2" />
      <rect x="18" y="42" width="28" height="13" rx="3" fill="#d93025" />
      <text x="32" y="52" fontSize="9" fontWeight="700" fill="#fff" textAnchor="middle">PDF</text>
    </svg>
  );
}

function DockFolderIcon() {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full pointer-events-none" aria-hidden="true">
      <defs>
        <linearGradient id="dock-amber-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e9a72f" />
          <stop offset="100%" stopColor="#c47a12" />
        </linearGradient>
      </defs>
      {/* Back tab & body */}
      <path d="M6 15a4 4 0 0 1 4-4h16l5 5h23a4 4 0 0 1 4 4v32a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V15z" fill="#a9641a" />
      {/* Peeking paper sheet */}
      <rect x="12" y="18" width="40" height="22" rx="2.5" fill="#f7f4ee" />
      <rect x="17" y="22" width="18" height="2" rx="1" fill="#c77d14" />
      {/* Front flap */}
      <rect x="5" y="24" width="54" height="33" rx="6" fill="url(#dock-amber-front)" />
      <path d="M9 24.75h46" stroke="#ffd98a" strokeWidth="1" strokeLinecap="round" opacity="0.85" />
      {/* Matching 'other' briefcase glyph from DesktopIcons */}
      <g transform="translate(20 29) scale(0.75)" fill="none" stroke="#7d4a06" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 11h22v15H5zM12 11V6h8v5" />
      </g>
    </svg>
  );
}

function DockTerminalIcon() {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full pointer-events-none" aria-hidden="true">
      <defs>
        <linearGradient id="dock-term-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c2d31" />
          <stop offset="100%" stopColor="#141416" />
        </linearGradient>
      </defs>
      <rect x="5" y="5" width="54" height="54" rx="13" fill="url(#dock-term-bg)" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      <path d="M18 22l9 7.5-9 7.5" fill="none" stroke="#e5e5ea" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="30" y1="39" x2="43" y2="39" stroke="#e5e5ea" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

const DOCK_GROUPS = [
  [
    { id: 'about', label: 'About', art: 'about' },
    { id: 'education', label: 'Education', art: 'education' },
    { id: 'experience', label: 'Experience', art: 'experience' },
    { id: 'skills', label: 'Skills', art: 'skills' },
    { id: 'achievements', label: 'Achievements', art: 'achievements' },
    { id: 'playground', label: 'Playground', art: 'playground' },
    { id: 'contact', label: 'Contact', art: 'mail' },
  ],
  [
    { id: 'projects', label: 'Other Projects', custom: 'folder' },
    { id: 'resume', label: 'Resume.pdf', custom: 'resume' },
  ],
  [
    { id: 'terminal', label: 'Terminal', custom: 'terminal' },
  ],
];

export default function Dock({ activeWindows, onOpenWindow, activeFullscreenView }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const renderIcon = (item) => {
    if (item.art) {
      return (
        <img
          src={ART[item.art]}
          alt=""
          draggable="false"
          className="w-full h-full object-contain pointer-events-none select-none"
        />
      );
    }
    if (item.custom === 'folder') return <DockFolderIcon />;
    if (item.custom === 'resume') return <DockResumeIcon />;
    if (item.custom === 'terminal') return <DockTerminalIcon />;
    return null;
  };

  let runningIndex = 0;

  return (
    <nav
      aria-label="Dock"
      className="fixed bottom-3.5 left-1/2 -translate-x-1/2 z-[99999] pointer-events-none select-none max-w-[calc(100vw-24px)]"
    >
      <div
        className="pointer-events-auto flex items-end gap-2 px-3 pt-2 pb-2.5 rounded-[24px] border border-white/[0.2] transition-all"
        style={{
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.06) 100%)',
          backdropFilter: 'blur(26px) saturate(165%)',
          WebkitBackdropFilter: 'blur(26px) saturate(165%)',
          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 -1px 0 rgba(255, 255, 255, 0.08), 0 18px 42px -12px rgba(0, 0, 0, 0.6)',
        }}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {DOCK_GROUPS.map((group, gIdx) => (
          <React.Fragment key={gIdx}>
            {gIdx > 0 && (
              <div
                className="w-[1px] h-9 bg-white/25 mx-1 mb-1 self-end flex-shrink-0"
                aria-hidden="true"
              />
            )}
            <div className="flex items-end gap-1.5">
              {group.map((item) => {
                const idx = runningIndex++;
                const isFullscreenActive = activeFullscreenView === item.id;
                const isWindowOpen = activeWindows && activeWindows.has(item.id);
                const isWindowFocused = isWindowOpen && activeWindows.get(item.id)?.isActive;
                const isRunning = isFullscreenActive || isWindowOpen;
                const isFocused = isFullscreenActive || isWindowFocused;

                // Smooth macOS parabolic magnification
                let scale = 1;
                let yOffset = 0;
                if (hoveredIndex !== null) {
                  const dist = Math.abs(idx - hoveredIndex);
                  if (dist === 0) {
                    scale = 1.4;
                    yOffset = -10;
                  } else if (dist === 1) {
                    scale = 1.2;
                    yOffset = -5;
                  } else if (dist === 2) {
                    scale = 1.07;
                    yOffset = -1.5;
                  }
                }

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    aria-label={item.label}
                    onClick={() => onOpenWindow?.(item.id)}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    animate={{ scale, y: yOffset }}
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="relative w-11 h-11 flex items-center justify-center cursor-pointer group origin-bottom flex-shrink-0"
                    style={{
                      marginLeft: hoveredIndex === idx ? 5 : 0,
                      marginRight: hoveredIndex === idx ? 5 : 0,
                      filter: 'drop-shadow(0 5px 8px rgba(0, 0, 0, 0.45))',
                    }}
                  >
                    {/* macOS pill tooltip */}
                    <span className="absolute -top-11 scale-0 group-hover:scale-100 transition-transform duration-150 origin-bottom bg-[#232327]/92 backdrop-blur-md border border-white/[0.15] px-2.5 py-1 rounded-full text-[10.5px] font-medium text-white whitespace-nowrap shadow-lg pointer-events-none z-50">
                      {item.label}
                    </span>

                    {renderIcon(item)}

                    {/* macOS running indicator dot */}
                    {isRunning && (
                      <span
                        className={`absolute -bottom-1.5 w-1 h-1 rounded-full transition-opacity duration-200 ${
                          isFocused ? 'bg-white opacity-95' : 'bg-white/60'
                        }`}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </React.Fragment>
        ))}
      </div>
    </nav>
  );
}
