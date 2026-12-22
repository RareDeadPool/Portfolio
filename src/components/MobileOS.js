'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Mail,
  Download,
  ExternalLink,
  CheckCircle,
  X,
  Wifi,
  BatteryCharging,
  Flashlight,
  FileText,
  Sparkles,
  Plus,
  Trash2,
  Copy,
  Share2,
  Sun,
  Lock,
  Layers,
  Moon,
} from 'lucide-react';
import Matter from 'matter-js';
import { gsap } from 'gsap';

import { ART } from './DesktopIcons';
import { CityScanApp, KalpakApp, EdithApp, ShivnerApp } from './MobileProjectApps';
import AboutPage from './AboutPage';
import EducationPage from './EducationPage';
import ExperiencePage from './ExperiencePage';
import SkillsPage from './SkillsPage';
import AchievementsPage from './AchievementsPage';
import ResumePage from './ResumePage';
import OtherProjectsPage from './OtherProjectsPage';
import Terminal from './Terminal';

const ACHIEVEMENT_PHOTOS = [
  { src: '/achievements/hackathon-2025-team.jpg', title: 'Industrial Hackathon 2024–25', sub: 'Team winners with certificates' },
  { src: '/achievements/hackathon-2025-cert.jpg', title: 'VP Industry Hackathon 2025', sub: 'Certificate & winner medal' },
  { src: '/achievements/hackathon-2024-team.jpg', title: 'Industry Hackathon 2023–24', sub: 'Team with gold medals' },
  { src: '/achievements/hackathon-2024-medal.jpg', title: 'Gold Winner Medal 2024', sub: 'Vidyalankar Polytechnic' },
  { src: '/achievements/gdg-core.jpg', title: 'GDG on Campus', sub: 'Web Dev Core Member · Amity' },
];

const MOBILE_GRAVITY_CARDS = [
  { id: 'web', title: 'Web UI', label: 'React.js, Vite, Tailwind', accent: '#38bdf8' },
  { id: 'mobile', title: 'Mobile', label: 'Flutter, React Native', accent: '#2dd4bf' },
  { id: 'ai', title: 'AI / ML', label: 'YOLOv8, TFLite, ANN', accent: '#a78bfa' },
  { id: 'backend', title: 'Backend', label: 'Node.js, Express, MongoDB', accent: '#fb923c' },
  { id: 'lang', title: 'Languages', label: 'Java, Python, OOP', accent: '#60a5fa' },
  { id: 'firebase', title: 'Firebase', label: 'Auth, Rules, RTDB', accent: '#fbbf24' },
  { id: 'cs', title: 'CS Core', label: 'DSA, OS, DBMS, Networks', accent: '#f472b6' },
  { id: 'gdg', title: 'GDG Core', label: 'Web Dev Core, 2025–2026', accent: '#34d399' },
];

// Squircle icon container (used for github, linkedin, terminal, kalpak, cityscan, shivner, photos, edith)
function Squircle({ bg, children, padding = 'p-1.5' }) {
  return (
    <div
      className={`relative w-[58px] h-[58px] rounded-[15px] flex items-center justify-center overflow-hidden active:scale-90 transition-transform ${padding}`}
      style={{
        background: bg,
        boxShadow:
          'inset 0 1px 0 rgba(255,255,255,0.34), inset 0 -2px 5px rgba(0,0,0,0.22), 0 7px 16px rgba(0,0,0,0.34)',
      }}
    >
      <div className="relative z-10 w-full h-full flex items-center justify-center">{children}</div>
    </div>
  );
}

// Free-standing borderless icon wrapper (used for ART icons, resume, notes, mail)
function BareIcon({ children }) {
  return (
    <div
      className="relative w-[58px] h-[58px] flex items-center justify-center active:scale-90 transition-transform"
      style={{ filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.32))' }}
    >
      {children}
    </div>
  );
}

// Squircle for: github, linkedin, terminal, kalpak, cityscan, shivner, photos, edith
// Borderless for: about, education, experience, skills, achievements, playground, mail, resume, notes
function MobileIcon({ id }) {
  if (id === 'project-cityscan') {
    return (
      <Squircle bg="#ffffff" padding="p-1">
        <img src="/mobile-icons/cityscan.png" alt="CityScan" className="w-full h-full object-contain" />
      </Squircle>
    );
  }
  if (id === 'project-kalpak') {
    return (
      <Squircle bg="#ffffff" padding="p-1.5">
        <img src="/mobile-icons/kalpak.png" alt="Kalpak Insulation" className="w-full h-full object-contain" />
      </Squircle>
    );
  }
  if (id === 'project-edith') {
    return (
      <Squircle bg="linear-gradient(180deg, #1b2142 0%, #0d1024 100%)" padding="p-1">
        <img
          src="/mobile-icons/edith.png"
          alt="E.D.I.T.H"
          className="w-full h-full object-contain"
          style={{ imageRendering: 'pixelated' }}
        />
      </Squircle>
    );
  }
  if (id === 'project-shivner') {
    return (
      <Squircle bg="#ffffff" padding="p-1">
        <img src="/mobile-icons/shivner.png" alt="Shivner Pratishthan" className="w-full h-full object-contain" />
      </Squircle>
    );
  }

  // Retrieved portfolio ART icons from DesktopIcons.jsx — borderless free-standing
  if (ART[id]) {
    return (
      <BareIcon>
        <img src={ART[id]} alt="" draggable="false" className="w-[54px] h-[54px] object-contain" />
      </BareIcon>
    );
  }

  if (id === 'mail' || id === 'contact') {
    return (
      <BareIcon>
        <img src={ART.mail} alt="" draggable="false" className="w-[54px] h-[54px] object-contain" />
      </BareIcon>
    );
  }

  if (id === 'resume') {
    return (
      <BareIcon>
        <svg viewBox="0 0 64 64" className="w-[54px] h-[54px]" aria-hidden="true">
          <path d="M14 4h26l12 12v42a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#fdfdfd" />
          <path d="M40 4v10a2 2 0 0 0 2 2h10z" fill="#c9ced6" />
          <path d="M19 24h26M19 30h26M19 36h18" stroke="#c3c8d0" strokeWidth="2.5" />
          <rect x="17" y="42" width="30" height="13" rx="3" fill="#d93025" />
          <text x="32" y="52" fontSize="9.5" fontWeight="800" fill="#fff" textAnchor="middle">PDF</text>
        </svg>
      </BareIcon>
    );
  }

  if (id === 'terminal') {
    return (
      <Squircle bg="linear-gradient(180deg, #323338 0%, #141416 100%)" padding="p-2.5">
        <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="m10 14 11 10-11 10" stroke="#30d158" strokeWidth="4.6" />
          <line x1="25" y1="34" x2="38" y2="34" stroke="#f5f5f7" strokeWidth="4.4" />
        </svg>
      </Squircle>
    );
  }

  if (id === 'photos') {
    return (
      <Squircle bg="linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)" padding="p-1.5">
        <svg viewBox="0 0 36 36" className="w-full h-full">
          {[
            { rot: 0, c: '#ff9f0a' },
            { rot: 45, c: '#ffd60a' },
            { rot: 90, c: '#30d158' },
            { rot: 135, c: '#64d2ff' },
            { rot: 180, c: '#0a84ff' },
            { rot: 225, c: '#5e5ce6' },
            { rot: 270, c: '#ff375f' },
            { rot: 315, c: '#ff453a' },
          ].map(({ rot, c }) => (
            <ellipse key={rot} cx="18" cy="11" rx="3.4" ry="6.2" fill={c} fillOpacity="0.88" transform={`rotate(${rot} 18 18)`} />
          ))}
        </svg>
      </Squircle>
    );
  }

  if (id === 'notes') {
    return (
      <BareIcon>
        <svg viewBox="0 0 64 64" className="w-[52px] h-[52px]" aria-hidden="true">
          <rect x="10" y="8" width="44" height="48" rx="7" fill="#fffdf6" />
          <path d="M10 15q0-7 7-7h30q7 0 7 7v6H10z" fill="#fbbf24" />
          <path d="M18 30h28M18 38h28M18 46h18" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </BareIcon>
    );
  }

  if (id === 'github') {
    return (
      <Squircle bg="linear-gradient(180deg, #2d333b 0%, #0d1117 100%)" padding="p-3">
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="#ffffff">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.13v3.16c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
        </svg>
      </Squircle>
    );
  }

  if (id === 'linkedin') {
    return (
      <Squircle bg="linear-gradient(180deg, #3898ec 0%, #0a66c2 100%)" padding="p-3">
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="#ffffff">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.61V19.5H20.44V13.02Z" />
        </svg>
      </Squircle>
    );
  }

  if (id === 'safari') {
    return (
      <BareIcon>
        <svg viewBox="0 0 40 40" className="w-[52px] h-[52px]">
          <circle cx="20" cy="20" r="16" fill="#0a84ff" stroke="#fff" strokeWidth="2" />
          <polygon points="20,20 27,10 17,17" fill="#ff3b30" />
          <polygon points="20,20 13,30 23,23" fill="#fff" />
          <circle cx="20" cy="20" r="1.8" fill="#fff" />
        </svg>
      </BareIcon>
    );
  }

  if (id === 'folder') {
    return (
      <div
        className="relative w-[58px] h-[58px] rounded-[16px] p-[7px] grid grid-cols-2 gap-[5px] place-items-center active:scale-90 transition-transform"
        style={{
          background: 'linear-gradient(160deg, rgba(255,255,255,0.34) 0%, rgba(16,24,38,0.28) 100%)',
          backdropFilter: 'blur(22px) saturate(160%)',
          WebkitBackdropFilter: 'blur(22px) saturate(160%)',
          border: '1px solid rgba(255,255,255,0.32)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.45), 0 8px 18px rgba(0,0,0,0.3)',
        }}
      >
        <img src={ART.skills} alt="" className="w-[18px] h-[18px] object-contain" />
        <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="#0a66c2">
          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
        </svg>
        <svg viewBox="0 0 40 40" className="w-[17px] h-[17px]">
          <circle cx="20" cy="20" r="16" fill="#0a84ff" />
          <polygon points="20,20 27,10 17,17" fill="#ff3b30" />
          <polygon points="20,20 13,30 23,23" fill="#fff" />
        </svg>
        <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="#f5f5f7">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.13v3.16c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
        </svg>
      </div>
    );
  }

  return (
    <BareIcon>
      <FileText className="w-11 h-11 text-white" />
    </BareIcon>
  );
}

const HOME_APPS = [
  { id: 'about', label: 'About' },
  { id: 'resume', label: 'Resume' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Awards' },
  { id: 'photos', label: 'Photos' },
  { id: 'notes', label: 'Notes' },
  { id: 'project-cityscan', label: 'CityScan' },
  { id: 'project-kalpak', label: 'Kalpak' },
  { id: 'project-edith', label: 'E.D.I.T.H' },
  { id: 'project-shivner', label: 'Shivner' },
  { id: 'folder-more', label: 'More', isFolder: true },
  { id: 'terminal', label: 'Terminal' },
  { id: 'playground', label: 'Playground' },
  { id: 'github', label: 'GitHub', external: 'https://github.com/RareDeadPool' },
];

const FOLDER_ITEMS = [
  { id: 'projects', label: 'Other Builds', icon: 'skills' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', external: 'https://www.linkedin.com/in/aditya-sawant-2480adi/' },
  { id: 'safari', label: 'Portfolio', icon: 'safari', external: 'https://www.aditya-sawant.online' },
  { id: 'github', label: 'GitHub', icon: 'github', external: 'https://github.com/RareDeadPool' },
];

const APP_TITLES = {
  about: 'About',
  resume: 'Resume',
  education: 'Education',
  experience: 'Experience',
  skills: 'Skills',
  achievements: 'Achievements',
  photos: 'Photos',
  notes: 'Notes',
  terminal: 'Terminal',
  playground: 'Playground',
  contact: 'Contact',
  projects: 'Other Projects',
  'project-cityscan': 'CityScan',
  'project-kalpak': 'Kalpak',
  'project-edith': 'E.D.I.T.H',
  'project-shivner': 'Shivner',
};

const SPOTLIGHT_ITEMS = [
  { id: 'about', label: 'About Aditya', sub: 'Profile & Summary' },
  { id: 'resume', label: 'Resume.pdf', sub: 'Interactive CV & PDF' },
  { id: 'download-resume', label: 'Download Resume.pdf', sub: 'Save updated PDF' },
  { id: 'education', label: 'Education', sub: 'Amity · Vidyalankar · Omkar' },
  { id: 'experience', label: 'Experience & GDG', sub: 'Jinshaashan Info LLP · GDG' },
  { id: 'skills', label: 'Technical Skills', sub: 'Java, Python, React, Flutter...' },
  { id: 'achievements', label: 'Achievements', sub: 'Hackathon Wins & Photos' },
  { id: 'photos', label: 'Photos', sub: '5 achievement photos' },
  { id: 'notes', label: 'Notes', sub: 'Create & edit quick notes' },
  { id: 'project-cityscan', label: 'CityScan App', sub: 'AI Road Defect Detection' },
  { id: 'project-kalpak', label: 'Kalpak Insulation App', sub: 'Live Client Website' },
  { id: 'project-edith', label: 'E.D.I.T.H App', sub: 'Local AI Windows Assistant' },
  { id: 'project-shivner', label: 'Shivner NGO App', sub: 'Website & Mobile App' },
  { id: 'projects', label: 'Other Projects', sub: 'Voice Guard, Fitness App...' },
  { id: 'terminal', label: 'Terminal', sub: 'Type /menu for commands' },
  { id: 'playground', label: 'Playground', sub: 'Gravity cards physics' },
  { id: 'contact', label: 'Contact & Mail', sub: 'sawantaditya0708@gmail.com' },
];

function useMumbaiClock() {
  const [clock, setClock] = useState({ time: '9:41', date: 'Wednesday, Dec 23' });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock({
        time: new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: false,
        }).format(now),
        date: new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        }).format(now),
      });
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  return clock;
}

export default function MobileOS({ downloadResumePDF, handleContactSubmit, contactSuccess, setContactSuccess }) {
  const clock = useMumbaiClock();
  const [isLocked, setIsLocked] = useState(true);
  const [activeApp, setActiveApp] = useState(null);
  const [recentApps, setRecentApps] = useState([]);
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [isControlCenterOpen, setIsControlCenterOpen] = useState(false);
  const [isFolderOpen, setIsFolderOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isIslandOpen, setIsIslandOpen] = useState(false);
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const [searchQuery, setSearchQuery] = useState('');
  const [pageIndex, setPageIndex] = useState(0);
  const [toast, setToast] = useState('');
  const [notes, setNotes] = useState([
    {
      id: 'welcome-note',
      title: 'Quick Intro',
      body: 'Aditya Sawant — Software Development Engineer in Mumbai.\nJava · Python · React.js · Node.js · Flutter',
    },
  ]);
  const [activeNoteId, setActiveNoteId] = useState('welcome-note');
  const [photoLightbox, setPhotoLightbox] = useState(null);
  const lockTouchStartY = useRef(null);
  const pagerRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const launchApp = (id, external) => {
    setIsFolderOpen(false);
    setIsSearchOpen(false);
    setIsIslandOpen(false);
    setIsControlCenterOpen(false);
    setIsSwitcherOpen(false);
    setSearchQuery('');

    if (external) {
      window.open(external, '_blank', 'noopener,noreferrer');
      return;
    }
    if (id === 'folder-more') {
      setIsFolderOpen(true);
      return;
    }
    if (id === 'download-resume') {
      downloadResumePDF?.();
      showToast('Downloading Resume.pdf...');
      return;
    }
    setActiveApp(id);
    setRecentApps((prev) => [id, ...prev.filter((item) => item !== id)].slice(0, 6));
  };

  const closeRecent = (id) => {
    setRecentApps((prev) => prev.filter((item) => item !== id));
    if (activeApp === id) setActiveApp(null);
  };

  const unlockTo = (appId = null) => {
    setIsLocked(false);
    if (appId) setTimeout(() => launchApp(appId), 180);
  };

  const handleLockTouchStart = (e) => {
    lockTouchStartY.current = e.touches[0].clientY;
  };

  const handleLockTouchEnd = (e) => {
    if (lockTouchStartY.current === null) return;
    const dy = lockTouchStartY.current - e.changedTouches[0].clientY;
    lockTouchStartY.current = null;
    if (dy > 45) unlockTo();
  };

  const handlePagerScroll = () => {
    const el = pagerRef.current;
    if (!el) return;
    setPageIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const filteredSpotlight = SPOTLIGHT_ITEMS.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return item.label.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q);
  });

  const activeNote = notes.find((n) => n.id === activeNoteId) || notes[0];
  const isCustomProjectApp = ['project-cityscan', 'project-kalpak', 'project-edith', 'project-shivner'].includes(activeApp);

  return (
    <div
      className="relative h-[100dvh] w-screen overflow-hidden font-sans select-none text-white bg-[#031926]"
      style={{ filter: `brightness(${Math.max(45, brightness)}%)` }}
    >
      {/* Uploaded Mobile OS Wallpaper */}
      <div
        className="absolute inset-0 bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: "url('/mobile-wallpaper.jpg')" }}
      />
      {/* Subtle translucent contrast scrim so white iOS text stays crisp over white/orange waves */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(10, 18, 30, 0.42) 0%, rgba(10, 18, 30, 0.16) 42%, rgba(8, 16, 28, 0.28) 100%)',
        }}
      />
      {flashlightOn && (
        <div className="fixed inset-0 bg-white/35 pointer-events-none z-[120] transition-opacity duration-300" />
      )}

      {/* iOS Status Bar + Dynamic Island + Control Center Trigger */}
      <header className="relative z-[95] h-11 px-5 flex items-center justify-between text-[13px] font-semibold tracking-tight text-white">
        <span className="w-16 tabular-nums">{isLocked ? '' : clock.time}</span>

        <button
          type="button"
          onClick={() => {
            setIsControlCenterOpen(false);
            setIsIslandOpen((v) => !v);
          }}
          aria-label="Dynamic Island"
          className="h-[28px] px-3 rounded-full bg-black border border-white/10 flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.45)] cursor-pointer transition-all"
          style={{ minWidth: isIslandOpen ? 190 : 104 }}
        >
          <span className={`w-2 h-2 rounded-full ${focusMode ? 'bg-[#a78bfa]' : 'bg-[#30d158] shadow-[0_0_8px_#30d158]'}`} />
          <span className="text-[10.5px] font-semibold text-white/90 truncate">
            {isIslandOpen ? (focusMode ? 'Focus On' : 'Open to SDE') : ''}
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#1c1c22] border border-white/15 ml-auto" />
        </button>

        {/* Tapping status icons opens real iOS Control Center! */}
        <button
          type="button"
          onClick={() => {
            setIsIslandOpen(false);
            setIsControlCenterOpen((v) => !v);
          }}
          aria-label="Open Control Center"
          className="w-16 h-8 flex items-center justify-end gap-1.5 cursor-pointer"
        >
          <div className="flex items-end gap-[1.5px] h-2.5" aria-hidden="true">
            <span className="w-[2.5px] h-1 bg-white rounded-[1px]" />
            <span className="w-[2.5px] h-1.5 bg-white rounded-[1px]" />
            <span className="w-[2.5px] h-2 bg-white rounded-[1px]" />
            <span className="w-[2.5px] h-2.5 bg-white rounded-[1px]" />
          </div>
          <Wifi className="w-3.5 h-3.5 stroke-[2.4]" />
          <BatteryCharging className="w-4 h-4 stroke-[2.2]" />
        </button>
      </header>

      {/* Expandable Dynamic Island Sheet */}
      <AnimatePresence>
        {isIslandOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="fixed top-12 left-4 right-4 z-[100] rounded-[28px] bg-black/92 backdrop-blur-2xl border border-white/15 p-4 shadow-2xl flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <img src="/deadpool.png" alt="Aditya" className="w-9 h-9 rounded-full object-contain bg-white/10 p-1" />
              <div className="min-w-0 text-left">
                <p className="text-[13px] font-semibold text-white truncate">Aditya Sawant</p>
                <p className="text-[10.5px] text-white/60 truncate">Software Development Engineer · Mumbai</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsLocked(false);
                  launchApp('download-resume');
                }}
                className="px-3 py-1.5 rounded-full bg-white/15 text-[11px] font-semibold text-white cursor-pointer"
              >
                CV
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsLocked(false);
                  launchApp('contact');
                }}
                className="px-3 py-1.5 rounded-full bg-[#0a84ff] text-[11px] font-semibold text-white cursor-pointer"
              >
                Mail
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== iOS CONTROL CENTER ==================== */}
      <AnimatePresence>
        {isControlCenterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsControlCenterOpen(false)}
            className="fixed inset-0 z-[108] bg-black/45 backdrop-blur-2xl flex flex-col justify-start px-5 pt-14"
          >
            <motion.div
              initial={{ y: -24, scale: 0.94, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: -24, scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col gap-3"
            >
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[24px] bg-white/15 border border-white/20 p-3.5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFlashlightOn((v) => !v)}
                    className={`aspect-square rounded-full flex items-center justify-center cursor-pointer transition ${
                      flashlightOn ? 'bg-white text-black' : 'bg-black/30 text-white'
                    }`}
                  >
                    <Flashlight className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setFocusMode((v) => !v)}
                    className={`aspect-square rounded-full flex items-center justify-center cursor-pointer transition ${
                      focusMode ? 'bg-[#a78bfa] text-white' : 'bg-black/30 text-white'
                    }`}
                  >
                    <Moon className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsControlCenterOpen(false);
                      setIsSwitcherOpen(true);
                    }}
                    className="aspect-square rounded-full bg-black/30 text-white flex items-center justify-center cursor-pointer"
                    title="Open App Switcher"
                  >
                    <Layers className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsControlCenterOpen(false);
                      setActiveApp(null);
                      setIsLocked(true);
                    }}
                    className="aspect-square rounded-full bg-black/30 text-white flex items-center justify-center cursor-pointer"
                    title="Lock Screen"
                  >
                    <Lock className="w-5 h-5" />
                  </button>
                </div>

                {/* Brightness Control */}
                <div className="rounded-[24px] bg-white/15 border border-white/20 p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-white/80">
                    <span className="inline-flex items-center gap-1"><Sun className="w-3.5 h-3.5" /> Display</span>
                    <span>{brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min={45}
                    max={100}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="w-full accent-white cursor-pointer"
                  />
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => launchApp('download-resume')}
                      className="flex-1 py-1.5 rounded-xl bg-[#0a84ff] text-[10.5px] font-semibold text-white cursor-pointer"
                    >
                      Get CV
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(window.location.origin);
                        showToast('Link copied!');
                      }}
                      className="flex-1 py-1.5 rounded-xl bg-white/15 text-[10.5px] font-semibold text-white cursor-pointer"
                    >
                      Share
                    </button>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsControlCenterOpen(false)}
                className="mx-auto px-5 py-1.5 rounded-full bg-white/15 text-[12px] font-medium text-white/85 cursor-pointer"
              >
                Close Control Center
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== LOCK SCREEN ==================== */}
      <AnimatePresence>
        {isLocked && (
          <motion.div
            key="lockscreen"
            initial={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0.6 }}
            transition={{ type: 'spring', stiffness: 260, damping: 32 }}
            onTouchStart={handleLockTouchStart}
            onTouchEnd={handleLockTouchEnd}
            onClick={() => unlockTo()}
            className="absolute inset-0 top-11 z-[70] flex flex-col justify-between px-5 pt-7 pb-4 cursor-pointer"
          >
            <div className="flex flex-col items-center text-center mt-2">
              <p className="text-[17px] font-semibold text-white tracking-tight" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.45)' }}>{clock.date}</p>
              <h1
                className="text-[84px] leading-none font-bold tracking-[-0.04em] text-white tabular-nums mt-1"
                style={{ textShadow: '0 6px 26px rgba(0,0,0,0.45)' }}
              >
                {clock.time}
              </h1>
              <p className="text-[12px] font-semibold text-white/95 mt-3 tracking-wide uppercase" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.45)' }}>
                Aditya Sawant · Software Development Engineer
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-2.5" onClick={(e) => e.stopPropagation()}>
                {[
                  {
                    app: 'project-cityscan',
                    logo: '/mobile-icons/cityscan.png',
                    title: 'CityScan · Edge AI',
                    body: 'YOLOv8 + TFLite road defect detection app ready',
                    time: 'now',
                  },
                  {
                    app: 'achievements',
                    icon: Sparkles,
                    color: '#fbbf24',
                    title: '2× Hackathon Winner',
                    body: 'Vidyalankar Polytechnic (2023–24 & 2024–25) · Photos inside',
                    time: 'Award',
                  },
                  {
                    app: 'project-edith',
                    logo: '/mobile-icons/edith.png',
                    pixelated: true,
                    title: 'E.D.I.T.H Assistant',
                    body: 'Local Python, ONNX, Whisper & OCR assistant (WIP)',
                    time: 'App',
                  },
                ].map((notif) => (
                  <button
                    key={notif.title}
                    type="button"
                    onClick={() => unlockTo(notif.app)}
                    className="w-full rounded-[22px] p-3.5 flex items-center gap-3 text-left active:scale-[0.98] transition-transform cursor-pointer"
                    style={{
                      background: 'linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.1) 100%)',
                      backdropFilter: 'blur(26px) saturate(160%)',
                      WebkitBackdropFilter: 'blur(26px) saturate(160%)',
                      border: '1px solid rgba(255,255,255,0.24)',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.32), 0 10px 26px rgba(0,0,0,0.22)',
                    }}
                  >
                    {notif.logo ? (
                      <span className={`w-9 h-9 rounded-[10px] overflow-hidden flex items-center justify-center flex-shrink-0 ${notif.pixelated ? 'bg-[#12162e]' : 'bg-white p-0.5'}`}>
                        <img
                          src={notif.logo}
                          alt=""
                          className="w-full h-full object-contain"
                          style={notif.pixelated ? { imageRendering: 'pixelated' } : undefined}
                        />
                      </span>
                    ) : (
                      <span
                        className="w-9 h-9 rounded-[10px] flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${notif.color}30`, border: `1px solid ${notif.color}55` }}
                      >
                        <Sparkles className="w-4 h-4" style={{ color: notif.color }} />
                      </span>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-semibold text-white truncate">{notif.title}</span>
                        <span className="text-[10.5px] text-white/65 flex-shrink-0">{notif.time}</span>
                      </div>
                      <p className="text-[12px] text-white/80 leading-snug line-clamp-2 mt-0.5">{notif.body}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between px-4 pt-3" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => setFlashlightOn((v) => !v)}
                  aria-label="Toggle Flashlight"
                  className={`w-12 h-12 rounded-full flex items-center justify-center border cursor-pointer transition ${
                    flashlightOn
                      ? 'bg-white text-black border-white'
                      : 'bg-black/35 text-white border-white/25 backdrop-blur-xl'
                  }`}
                >
                  <Flashlight className="w-5 h-5" />
                </button>
                <span className="text-[11.5px] font-medium text-white/80">Swipe up or tap to unlock</span>
                <button
                  type="button"
                  onClick={() => unlockTo('resume')}
                  aria-label="Open Resume"
                  className="w-12 h-12 rounded-full bg-black/35 text-white border border-white/25 backdrop-blur-xl flex items-center justify-center cursor-pointer"
                >
                  <FileText className="w-5 h-5" />
                </button>
              </div>

              <div className="flex justify-center pt-1">
                <div className="w-32 h-[5px] rounded-full bg-white/85" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== HOME SCREEN ==================== */}
      {!isLocked && (
        <div className="absolute inset-0 top-11 z-10 flex flex-col justify-between pb-2">
          <div
            ref={pagerRef}
            onScroll={handlePagerScroll}
            className="flex-1 flex overflow-x-auto snap-x snap-mandatory scrollbar-none"
          >
            {/* PAGE 1: 4-Column Mobile OS Grid */}
            <div className="w-full h-full flex-shrink-0 snap-center px-5 pt-6 pb-2 flex flex-col justify-start">
              <div className="grid grid-cols-4 gap-y-5 gap-x-3 justify-items-center">
                {HOME_APPS.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => launchApp(app.id, app.external)}
                    className="flex flex-col items-center gap-1.5 cursor-pointer active:scale-95 transition-transform focus:outline-none"
                  >
                    <MobileIcon id={app.isFolder ? 'folder' : app.id} />
                    <span
                      className="text-[11px] font-semibold text-white leading-tight truncate max-w-[70px] px-1.5 py-[1px] rounded-full"
                      style={{
                        textShadow: '0 1px 6px rgba(0,0,0,0.85)',
                        background: 'rgba(10, 18, 30, 0.28)',
                      }}
                    >
                      {app.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* PAGE 2: Widgets Page */}
            <div className="w-full h-full flex-shrink-0 snap-center px-5 pt-4 pb-6 overflow-y-auto flex flex-col gap-3.5 scrollbar-none">
              <div
                className="rounded-[26px] p-4 flex items-center justify-between"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.09) 100%)',
                  backdropFilter: 'blur(26px)',
                  border: '1px solid rgba(255,255,255,0.22)',
                }}
              >
                <div className="text-left">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/70">Mumbai, India · IST</span>
                  <p className="text-[36px] font-bold leading-tight tabular-nums text-white">{clock.time}</p>
                  <p className="text-[12px] text-white/75">{clock.date}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLocked(true)}
                  className="px-3 py-1.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-semibold text-white cursor-pointer"
                >
                  Lock
                </button>
              </div>

              {/* Project Apps Launcher Widget */}
              <div
                className="rounded-[26px] p-4 text-left"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.08) 100%)',
                  backdropFilter: 'blur(26px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                }}
              >
                <span className="text-[12px] font-semibold text-white block mb-3">Project Apps</span>
                <div className="grid grid-cols-4 gap-2 justify-items-center">
                  {[
                    { id: 'project-cityscan', label: 'CityScan' },
                    { id: 'project-kalpak', label: 'Kalpak' },
                    { id: 'project-edith', label: 'E.D.I.T.H' },
                    { id: 'project-shivner', label: 'Shivner' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => launchApp(p.id)}
                      className="flex flex-col items-center gap-1 cursor-pointer"
                    >
                      <MobileIcon id={p.id} />
                      <span className="text-[10px] font-medium text-white/90">{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => launchApp('photos')}
                className="rounded-[26px] p-4 text-left cursor-pointer"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.08) 100%)',
                  backdropFilter: 'blur(26px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                }}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[12px] font-semibold text-white">Hackathon & GDG Photos</span>
                  <ChevronRight className="w-4 h-4 text-white/60" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {ACHIEVEMENT_PHOTOS.slice(0, 3).map((p) => (
                    <img
                      key={p.src}
                      src={p.src}
                      alt={p.title}
                      className="w-full aspect-square rounded-[12px] object-cover border border-white/15"
                    />
                  ))}
                </div>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => launchApp('download-resume')}
                  className="rounded-[22px] p-3.5 text-left flex items-center gap-2.5 cursor-pointer bg-[#0a84ff]/80 border border-white/25"
                >
                  <Download className="w-4 h-4 text-white flex-shrink-0" />
                  <span className="text-[12px] font-semibold text-white">Get Resume</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.origin);
                    showToast('Portfolio link copied!');
                  }}
                  className="rounded-[22px] p-3.5 text-left flex items-center gap-2.5 cursor-pointer bg-white/15 border border-white/22"
                >
                  <Share2 className="w-4 h-4 text-white flex-shrink-0" />
                  <span className="text-[12px] font-semibold text-white">Share Link</span>
                </button>
              </div>
            </div>
          </div>

          {/* Search Pill + App Switcher Pill + Liquid Glass Dock */}
          <div className="px-4 flex flex-col items-center gap-3 flex-shrink-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11.5px] font-medium text-white cursor-pointer"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.12) 100%)',
                  backdropFilter: 'blur(18px)',
                  WebkitBackdropFilter: 'blur(18px)',
                  border: '1px solid rgba(255,255,255,0.26)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3)',
                }}
              >
                <Search className="w-3 h-3" />
                <span>{pageIndex === 0 ? 'Search' : 'Widgets'}</span>
              </button>

              {recentApps.length > 0 && (
                <button
                  type="button"
                  onClick={() => setIsSwitcherOpen(true)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-medium text-white cursor-pointer bg-white/15 border border-white/25 backdrop-blur-lg"
                >
                  <Layers className="w-3 h-3" />
                  <span>{recentApps.length}</span>
                </button>
              )}
            </div>

            <nav
              aria-label="iOS Dock"
              className="w-full max-w-[380px] rounded-[30px] px-4 py-3 flex items-center justify-between"
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.11) 100%)',
                backdropFilter: 'blur(28px) saturate(170%)',
                WebkitBackdropFilter: 'blur(28px) saturate(170%)',
                border: '1px solid rgba(255,255,255,0.26)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.38), 0 16px 34px rgba(0,0,0,0.3)',
              }}
            >
              <button type="button" onClick={() => launchApp('about')} aria-label="About">
                <MobileIcon id="about" />
              </button>
              <a
                href="https://www.linkedin.com/in/aditya-sawant-2480adi/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <MobileIcon id="linkedin" />
              </a>
              <button type="button" onClick={() => launchApp('contact')} aria-label="Mail">
                <MobileIcon id="mail" />
              </button>
              <button type="button" onClick={() => launchApp('resume')} aria-label="Resume">
                <MobileIcon id="resume" />
              </button>
            </nav>

            <div className="w-32 h-[4.5px] rounded-full bg-white/80 mt-0.5" />
          </div>
        </div>
      )}

      {/* ==================== APP SWITCHER (MULTITASKING) ==================== */}
      <AnimatePresence>
        {isSwitcherOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSwitcherOpen(false)}
            className="fixed inset-0 z-[110] bg-black/55 backdrop-blur-2xl flex flex-col justify-center px-5 gap-4"
          >
            <h3 className="text-[16px] font-semibold text-white/90 text-center">Recent Apps</h3>
            {recentApps.length === 0 ? (
              <p className="text-center text-[13px] text-white/60">No recently opened apps.</p>
            ) : (
              <div className="flex overflow-x-auto gap-4 pb-4 px-2 snap-x">
                {recentApps.map((id) => (
                  <div
                    key={id}
                    onClick={(e) => {
                      e.stopPropagation();
                      launchApp(id);
                    }}
                    className="flex-shrink-0 w-44 h-64 rounded-[26px] bg-[#1c1c1e] border border-white/15 p-4 flex flex-col items-center justify-between snap-center shadow-2xl cursor-pointer relative"
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        closeRecent(id);
                      }}
                      className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-white cursor-pointer"
                      aria-label={`Close ${APP_TITLES[id] || id}`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[12px] font-semibold text-white/85">{APP_TITLES[id] || id}</span>
                    <MobileIcon id={id} />
                    <span className="text-[10.5px] text-[#0a84ff] font-medium">Tap to Resume</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== EXPANDED iOS FOLDER ==================== */}
      <AnimatePresence>
        {isFolderOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFolderOpen(false)}
            className="fixed inset-0 z-[98] bg-black/35 backdrop-blur-xl flex flex-col items-center justify-center px-6 gap-5"
          >
            <h2 className="text-[28px] font-semibold text-white tracking-tight">More</h2>
            <motion.div
              initial={{ scale: 0.78, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.78, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[304px] rounded-[34px] px-5 py-6 grid grid-cols-2 gap-y-6 gap-x-4 justify-items-center"
              style={{
                background: 'linear-gradient(160deg, rgba(255,255,255,0.28) 0%, rgba(16,24,38,0.34) 100%)',
                backdropFilter: 'blur(34px) saturate(160%)',
                WebkitBackdropFilter: 'blur(34px) saturate(160%)',
                border: '1px solid rgba(255,255,255,0.3)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.42), 0 24px 48px rgba(0,0,0,0.42)',
              }}
            >
              {FOLDER_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => launchApp(item.id, item.external)}
                  className="flex flex-col items-center gap-2 cursor-pointer active:scale-95 transition-transform"
                >
                  <MobileIcon id={item.icon} />
                  <span
                    className="text-[12px] font-medium text-white"
                    style={{ textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}
                  >
                    {item.label}
                  </span>
                </button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== SPOTLIGHT SEARCH ==================== */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 z-[105] bg-black/50 backdrop-blur-2xl flex flex-col px-4 pt-14 pb-6 gap-3"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2.5 px-4 py-3 rounded-[18px] bg-white/15 border border-white/25"
            >
              <Search className="w-4 h-4 text-white/75" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search apps, projects, resume..."
                className="flex-1 bg-transparent outline-none text-[15px] text-white placeholder:text-white/55"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="text-[13px] font-semibold text-[#5ac8fa] cursor-pointer"
              >
                Cancel
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex-1 overflow-y-auto rounded-[24px] bg-[#1c1c1e]/88 border border-white/12 divide-y divide-white/[0.08]"
            >
              {filteredSpotlight.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => launchApp(item.id)}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left active:bg-white/10 cursor-pointer"
                >
                  <div>
                    <p className="text-[14px] font-medium text-white">{item.label}</p>
                    <p className="text-[11.5px] text-white/55">{item.sub}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/35" />
                </button>
              ))}
              {filteredSpotlight.length === 0 && (
                <div className="py-10 text-center text-[13px] text-white/55">No matching results.</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== INDEPENDENT PROJECT APPS ==================== */}
      <AnimatePresence>
        {isCustomProjectApp && (
          <motion.div
            key={activeApp}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="fixed inset-0 z-[85]"
          >
            {activeApp === 'project-cityscan' && <CityScanApp onBack={() => setActiveApp(null)} />}
            {activeApp === 'project-kalpak' && <KalpakApp onBack={() => setActiveApp(null)} />}
            {activeApp === 'project-edith' && <EdithApp onBack={() => setActiveApp(null)} />}
            {activeApp === 'project-shivner' && <ShivnerApp onBack={() => setActiveApp(null)} />}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== SYSTEM APPS ==================== */}
      <AnimatePresence>
        {activeApp && !isCustomProjectApp && (
          <motion.div
            key={activeApp}
            initial={{ scale: 0.92, opacity: 0, borderRadius: 36 }}
            animate={{ scale: 1, opacity: 1, borderRadius: 0 }}
            exit={{ scale: 0.92, opacity: 0, borderRadius: 36 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="fixed inset-0 z-[85] bg-[#1c1c1e] flex flex-col pt-11"
          >
            <div className="h-12 px-3 border-b border-white/[0.08] bg-[#1c1c1e]/95 backdrop-blur-xl flex items-center justify-between flex-shrink-0">
              <button
                type="button"
                onClick={() => setActiveApp(null)}
                className="flex items-center gap-0.5 text-[#0a84ff] text-[15px] font-medium cursor-pointer pr-3"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Home</span>
              </button>
              <h2 className="text-[15px] font-semibold text-white truncate max-w-[55%]">{APP_TITLES[activeApp] || activeApp}</h2>
              {activeApp === 'resume' ? (
                <button
                  type="button"
                  onClick={() => downloadResumePDF?.()}
                  className="text-[#0a84ff] text-[14px] font-semibold cursor-pointer pl-2"
                >
                  Save
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsSwitcherOpen(true)}
                  aria-label="Recent Apps"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white/60 hover:text-white cursor-pointer"
                >
                  <Layers className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto bg-[#1c1c1e] select-text">
              {activeApp === 'about' && (
                <AboutPage onContactClick={() => launchApp('contact')} onDownloadResume={downloadResumePDF} />
              )}
              {activeApp === 'education' && <EducationPage />}
              {activeApp === 'experience' && <ExperiencePage />}
              {activeApp === 'skills' && <SkillsPage />}
              {activeApp === 'achievements' && <AchievementsPage />}
              {activeApp === 'resume' && <ResumePage onDownload={downloadResumePDF} />}
              {activeApp === 'projects' && <OtherProjectsPage />}
              {activeApp === 'terminal' && (
                <Terminal
                  onRunCommand={(type, val) => {
                    if (type === 'open' || type === 'project') {
                      launchApp(['cityscan', 'kalpak', 'edith', 'shivner'].includes(val) ? `project-${val}` : val);
                    }
                    if (type === 'download') downloadResumePDF?.();
                    if (type === 'copy') {
                      navigator.clipboard?.writeText(val);
                      showToast('Copied to clipboard!');
                    }
                    if (type === 'note') {
                      const id = `note-${Date.now()}`;
                      setNotes((prev) => [{ id, title: 'Terminal Note', body: val || '' }, ...prev]);
                      setActiveNoteId(id);
                      launchApp('notes');
                    }
                  }}
                  onClose={() => setActiveApp(null)}
                />
              )}
              {activeApp === 'playground' && <MobilePlayground />}
              {activeApp === 'photos' && (
                <div className="p-4 flex flex-col gap-4 pb-12">
                  <div className="text-left">
                    <h3 className="text-[22px] font-bold text-white">Achievements</h3>
                    <p className="text-[12.5px] text-white/60">5 photos · Hackathons & GDG on Campus</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {ACHIEVEMENT_PHOTOS.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setPhotoLightbox(idx)}
                        className="relative aspect-[4/3] rounded-[14px] overflow-hidden border border-white/10 bg-black cursor-pointer"
                      >
                        <img src={photo.src} alt={photo.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent text-left">
                          <p className="text-[10.5px] font-semibold text-white truncate">{photo.title}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {activeApp === 'notes' && (
                <div className="p-4 flex flex-col gap-3 h-full pb-8">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                      {notes.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => setActiveNoteId(n.id)}
                          className={`px-3 py-1 rounded-full text-[11.5px] font-medium whitespace-nowrap cursor-pointer ${
                            activeNote?.id === n.id ? 'bg-[#ffd60a] text-black' : 'bg-white/10 text-white/80'
                          }`}
                        >
                          {n.title || 'Untitled'}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0 pl-2">
                      <button
                        type="button"
                        onClick={() => {
                          const id = `note-${Date.now()}`;
                          setNotes((prev) => [{ id, title: `Note ${prev.length + 1}`, body: '' }, ...prev]);
                          setActiveNoteId(id);
                        }}
                        className="w-8 h-8 rounded-full bg-[#ffd60a]/20 text-[#ffd60a] flex items-center justify-center cursor-pointer"
                        aria-label="New Note"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      {notes.length > 1 && activeNote && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = notes.filter((n) => n.id !== activeNote.id);
                            setNotes(next);
                            setActiveNoteId(next[0]?.id || null);
                          }}
                          className="w-8 h-8 rounded-full bg-white/10 text-red-400 flex items-center justify-center cursor-pointer"
                          aria-label="Delete Note"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                  {activeNote && (
                    <div className="lg-card rounded-[20px] p-4 flex-1 flex flex-col gap-2 min-h-[300px]">
                      <input
                        type="text"
                        value={activeNote.title}
                        onChange={(e) =>
                          setNotes((prev) =>
                            prev.map((n) => (n.id === activeNote.id ? { ...n, title: e.target.value } : n))
                          )
                        }
                        placeholder="Note Title"
                        className="bg-transparent outline-none text-[18px] font-bold text-[#ffd60a]"
                      />
                      <textarea
                        value={activeNote.body}
                        onChange={(e) =>
                          setNotes((prev) =>
                            prev.map((n) => (n.id === activeNote.id ? { ...n, body: e.target.value } : n))
                          )
                        }
                        placeholder="Start typing..."
                        className="flex-1 bg-transparent outline-none resize-none text-[14px] leading-relaxed text-[#f5f5f7]"
                      />
                    </div>
                  )}
                </div>
              )}
              {activeApp === 'contact' && (
                <div className="p-4 flex flex-col gap-4 text-left pb-12">
                  <div className="lg-card rounded-[22px] p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-wider text-white/50">Email</span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText('sawantaditya0708@gmail.com');
                          showToast('Email copied!');
                        }}
                        className="inline-flex items-center gap-1 text-[12px] text-[#0a84ff] font-medium cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" /> sawantaditya0708@gmail.com
                      </button>
                    </div>
                    <div className="h-px bg-white/[0.08]" />
                    <a href="tel:+918591211342" className="flex items-center justify-between text-[13px]">
                      <span className="text-[11px] uppercase tracking-wider text-white/50">Phone</span>
                      <span className="text-[#0a84ff] font-medium">+91 85912 11342</span>
                    </a>
                    <div className="h-px bg-white/[0.08]" />
                    <a href="https://www.linkedin.com/in/aditya-sawant-2480adi/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between text-[13px]">
                      <span className="text-[11px] uppercase tracking-wider text-white/50">LinkedIn</span>
                      <span className="inline-flex items-center gap-1 text-[#0a84ff] font-medium">aditya-sawant-2480adi <ExternalLink className="w-3 h-3" /></span>
                    </a>
                    <div className="h-px bg-white/[0.08]" />
                    <a href="https://github.com/RareDeadPool" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between text-[13px]">
                      <span className="text-[11px] uppercase tracking-wider text-white/50">GitHub</span>
                      <span className="inline-flex items-center gap-1 text-[#0a84ff] font-medium">RareDeadPool <ExternalLink className="w-3 h-3" /></span>
                    </a>
                    <div className="h-px bg-white/[0.08]" />
                    <a href="https://www.aditya-sawant.online" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between text-[13px]">
                      <span className="text-[11px] uppercase tracking-wider text-white/50">Website</span>
                      <span className="inline-flex items-center gap-1 text-[#0a84ff] font-medium">aditya-sawant.online <ExternalLink className="w-3 h-3" /></span>
                    </a>
                  </div>

                  <div className="lg-card rounded-[22px] p-5">
                    {!contactSuccess ? (
                      <form onSubmit={handleContactSubmit} className="flex flex-col gap-3.5 text-[13px]">
                        <h3 className="text-[15px] font-semibold text-white">Send a Message</h3>
                        <input name="name" type="text" required placeholder="Your Name" className="lg-input rounded-[14px] px-3.5 py-2.5" />
                        <input name="email" type="email" required placeholder="Your Email" className="lg-input rounded-[14px] px-3.5 py-2.5" />
                        <textarea name="message" rows={4} required placeholder="Hey Aditya, let's connect..." className="lg-input rounded-[14px] px-3.5 py-2.5 resize-none" />
                        <button type="submit" className="lg-btn-accent py-3 rounded-full font-semibold cursor-pointer">
                          Send Message
                        </button>
                      </form>
                    ) : (
                      <div className="py-8 flex flex-col items-center text-center gap-2.5">
                        <CheckCircle className="w-10 h-10 text-[#30d158]" />
                        <p className="text-[15px] font-semibold text-white">Message Sent!</p>
                        <p className="text-[12px] text-white/60">Forwarded to sawantaditya0708@gmail.com</p>
                        <button
                          type="button"
                          onClick={() => setContactSuccess(false)}
                          className="lg-inner mt-2 px-4 py-2 rounded-full text-[12px] text-white cursor-pointer"
                        >
                          Send Another
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setActiveApp(null)}
              aria-label="Return to Home Screen"
              className="h-6 bg-[#1c1c1e] flex items-center justify-center flex-shrink-0 cursor-pointer"
            >
              <span className="w-32 h-[4.5px] rounded-full bg-white/70" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Photos Lightbox */}
      <AnimatePresence>
        {photoLightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPhotoLightbox(null)}
            className="fixed inset-0 z-[130] bg-black/95 flex flex-col items-center justify-center p-5 gap-3"
          >
            <button
              type="button"
              onClick={() => setPhotoLightbox(null)}
              className="absolute top-12 right-5 w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={ACHIEVEMENT_PHOTOS[photoLightbox].src}
              alt={ACHIEVEMENT_PHOTOS[photoLightbox].title}
              className="max-h-[72vh] max-w-full rounded-[16px] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="text-center">
              <p className="text-[14px] font-semibold text-white">{ACHIEVEMENT_PHOTOS[photoLightbox].title}</p>
              <p className="text-[12px] text-white/60">{ACHIEVEMENT_PHOTOS[photoLightbox].sub}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {toast && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-[140] px-4 py-2 rounded-full bg-black/80 backdrop-blur-xl border border-white/20 text-[12px] font-medium text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}

function MobilePlayground() {
  const sandboxRef = useRef(null);
  const cardBodiesRef = useRef([]);
  const cardW = 104;
  const cardH = 62;

  useEffect(() => {
    const sandbox = sandboxRef.current;
    if (!sandbox) return;
    const rect = sandbox.getBoundingClientRect();
    const w = rect.width || window.innerWidth - 32;
    const h = rect.height || 380;

    const engine = Matter.Engine.create({ gravity: { y: 0.85, x: 0 } });
    const t = 80;
    Matter.World.add(engine.world, [
      Matter.Bodies.rectangle(w / 2, h + t / 2, w * 2, t, { isStatic: true }),
      Matter.Bodies.rectangle(w / 2, -t / 2, w * 2, t, { isStatic: true }),
      Matter.Bodies.rectangle(-t / 2, h / 2, t, h * 2, { isStatic: true }),
      Matter.Bodies.rectangle(w + t / 2, h / 2, t, h * 2, { isStatic: true }),
    ]);

    const bodies = MOBILE_GRAVITY_CARDS.map((card, i) => {
      const body = Matter.Bodies.rectangle(
        w / 2 + (Math.random() - 0.5) * (w * 0.55),
        40 + i * 14,
        cardW,
        cardH,
        { restitution: 0.52, friction: 0.06, frictionAir: 0.015 }
      );
      return { card, body, el: document.getElementById(`ios-gcard-${card.id}`) };
    });
    cardBodiesRef.current = bodies;
    Matter.World.add(engine.world, bodies.map((b) => b.body));

    const mouse = Matter.Mouse.create(sandbox);
    const mc = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.14, render: { visible: false } },
    });
    Matter.World.add(engine.world, mc);

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);

    Matter.Events.on(engine, 'afterUpdate', () => {
      bodies.forEach(({ body, el }) => {
        if (!el) return;
        el.style.transform = `translate3d(${body.position.x - cardW / 2}px, ${body.position.y - cardH / 2}px, 0) rotate(${body.angle}rad)`;
      });
    });

    gsap.fromTo('.ios-gcard', { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, stagger: 0.04 });

    return () => {
      Matter.Runner.stop(runner);
      Matter.World.clear(engine.world);
      Matter.Engine.clear(engine);
    };
  }, []);

  const reset = () => {
    const w = sandboxRef.current?.getBoundingClientRect().width || 320;
    cardBodiesRef.current.forEach(({ body }, i) => {
      Matter.Body.setPosition(body, { x: w / 2 + (Math.random() - 0.5) * (w * 0.5), y: 40 + i * 12 });
      Matter.Body.setVelocity(body, { x: (Math.random() - 0.5) * 3, y: 1 });
      Matter.Body.setAngle(body, (Math.random() - 0.5) * 0.3);
    });
  };

  return (
    <div className="p-4 flex flex-col gap-4 pb-10 text-left">
      <div>
        <h3 className="text-[20px] font-bold text-white">Gravity Cards</h3>
        <p className="text-[12.5px] text-white/60">Drag and toss skill cards with live Matter.js physics.</p>
      </div>
      <div
        ref={sandboxRef}
        className="w-full h-[380px] rounded-[24px] bg-black/40 border border-white/10 relative overflow-hidden"
      >
        {MOBILE_GRAVITY_CARDS.map((card) => (
          <div
            key={card.id}
            id={`ios-gcard-${card.id}`}
            className="ios-gcard absolute left-0 top-0 rounded-[14px] p-2.5 bg-white/10 backdrop-blur-xl border border-white/15 flex flex-col justify-between cursor-grab active:cursor-grabbing"
            style={{ width: cardW, height: cardH }}
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: card.accent }} />
            <div>
              <p className="text-[11px] font-semibold text-white leading-tight">{card.title}</p>
              <p className="text-[8.5px] text-white/65 truncate">{card.label}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={reset}
        className="lg-btn-accent py-2.5 rounded-full text-[13px] font-semibold cursor-pointer"
      >
        Drop Again
      </button>
    </div>
  );
}
