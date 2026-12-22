'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Mail,
  Download,
  Share2,
  Cpu,
  Play,
  Search,
  CheckCircle,
  ArrowUpRight,
  Plus,
  FolderPlus,
  FilePlus,
  StickyNote as StickyIcon,
  RefreshCw,
  Clipboard,
  Copy,
  Trash2,
  Pencil,
  RotateCcw,
  SlidersHorizontal,
  ArrowUpDown,
  Eye,
  EyeOff,
  Info,
  ExternalLink,
  Terminal as TermIcon,
  FileText,
  Folder as FolderIcon,
} from 'lucide-react';
import Window from './Window';
import DesktopIcons, {
  DesktopFolderArt,
  DesktopFileArt,
  findDropFolderTarget,
  clearDropHighlights,
} from './DesktopIcons';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(Draggable);
}
import AnalogClock from './AnalogClock';
import Dock from './Dock';
import SearchModal from './SearchModal';
const SilkWallpaper = dynamic(() => import('./SilkWallpaper'), { ssr: false });
import StickyNote from './StickyNote';
import DesktopContextMenu from './DesktopContextMenu';
import { PropertiesModal, TextEditorView, CustomFolderView } from './DesktopItemModals';
import Terminal from './Terminal';
import ProjectsFolder from './ProjectsFolder';
import ProjectDetail from './ProjectDetail';
import ProjectCaseStudy from './ProjectCaseStudy';
import PlaygroundPage from './PlaygroundPage';
import OtherProjectsPage from './OtherProjectsPage';
import ResumePage, { RESUME_DOWNLOAD_NAME, RESUME_PDF_URL } from './ResumePage';
import AboutPage from './AboutPage';
import EducationPage from './EducationPage';
import ExperiencePage from './ExperiencePage';
import SkillsPage from './SkillsPage';
import AchievementsPage from './AchievementsPage';
import MobileOS from './MobileOS';


// Custom inline SVG for Github icon since brand icons are deprecated/removed from lucide-react
function Github({ className }) {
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

// Custom inline SVG for Linkedin icon since brand icons are deprecated/removed from lucide-react
function Linkedin({ className }) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GoogleIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        fill="#EA4335"
      />
    </svg>
  );
}

// Project screens configurations (Peeking card mockups)
const CITYSCAN_SCREENS = [
  '/projects/cityscan.png'
];

const SHIVNER_SCREENS = [
  '/projects/shivner.png'
];

const DESKTOP_ICON_WINDOW_IDS = {
  about: 'about',
  resume: 'resume',
  education: 'education',
  city: 'cityscan',
  experience: 'experience',
  kalpak: 'kalpak',
  skills: 'skills',
  edith: 'edith',
  achievements: 'achievements',
  ngo: 'shivner',
  playground: 'playground',
  other: 'projects'
};

const DESKTOP_PREVIEWS = {
  city: CITYSCAN_SCREENS[0],
  ngo: SHIVNER_SCREENS[0]
};

// Verified GitHub & live links sourced from Aditya Sawant Resume (6).pdf & projectsData.js
const ITEM_LINKS = {
  about: { label: 'About.app', type: 'Application', github: 'https://github.com/RareDeadPool', live: 'https://www.aditya-sawant.online' },
  resume: { label: 'Resume.pdf', type: 'PDF Document', github: 'https://github.com/RareDeadPool', live: 'https://www.aditya-sawant.online', isResume: true },
  education: { label: 'Education.app', type: 'Application', github: 'https://github.com/RareDeadPool', live: 'https://www.aditya-sawant.online' },
  experience: { label: 'Experience.app', type: 'Application', github: 'https://github.com/RareDeadPool', live: 'https://www.aditya-sawant.online' },
  skills: { label: 'Skills.app', type: 'Application', github: 'https://github.com/RareDeadPool', live: 'https://www.aditya-sawant.online' },
  achievements: { label: 'Achievements.app', type: 'Application', github: 'https://github.com/RareDeadPool', live: 'https://www.aditya-sawant.online' },
  playground: { label: 'Playground.app', type: 'Application', github: 'https://github.com/RareDeadPool', live: 'https://www.aditya-sawant.online' },
  city: { label: 'CityScan.app', type: 'Project Folder', github: 'https://github.com/RareDeadPool/AI-powered-infrastructure-Damage-Detection', live: 'https://city-scan-website.vercel.app/' },
  kalpak: { label: 'Kalpak Web', type: 'Project Folder', github: 'https://github.com/RareDeadPool/kalpakinsulation', live: 'https://kalpakinsulation.online' },
  edith: { label: 'E.D.I.T.H', type: 'Project Folder', github: 'https://github.com/RareDeadPool/E.D.I.T.H' },
  ngo: { label: 'Shivner NGO', type: 'Project Folder', github: 'https://github.com/KishuKing/Shivner-Pratishthan-Frontend', live: 'https://www.shivnerpratishthan.org/' },
  other: { label: 'Other Projects', type: 'Folder', github: 'https://github.com/RareDeadPool', live: 'https://www.aditya-sawant.online' },
};

function CustomDesktopItem({
  item,
  isSelected,
  isRenaming,
  iconSize,
  onSelect,
  onOpen,
  onContextMenu,
  onRenameSubmit,
  onMoveEnd,
  onDropIntoFolder,
}) {
  const ref = useRef(null);
  const didDragRef = useRef(false);
  const inputRef = useRef(null);
  const [draft, setDraft] = useState(item.name);
  const onMoveEndRef = useRef(onMoveEnd);
  const onDropRef = useRef(onDropIntoFolder);

  useEffect(() => {
    onMoveEndRef.current = onMoveEnd;
    onDropRef.current = onDropIntoFolder;
  });

  useEffect(() => {
    const el = ref.current;
    if (typeof window === 'undefined' || !el) return;
    gsap.set(el, { x: item.x, y: item.y });
    const [inst] = Draggable.create(el, {
      type: 'x,y',
      edgeResistance: 0.65,
      bounds: '#desktop-canvas',
      cancel: 'input',
      dragClickables: true,
      minimumMovement: 6,
      allowContextMenu: true,
      onPress() {
        didDragRef.current = false;
      },
      onDragStart() {
        didDragRef.current = true;
        el.style.zIndex = '48';
      },
      onDrag() {
        clearDropHighlights();
        const dropEl = findDropFolderTarget(el, this.pointerX, this.pointerY);
        if (dropEl) dropEl.classList.add('di-drop-target');
      },
      onDragEnd() {
        el.style.zIndex = '24';
        const dropEl = findDropFolderTarget(el, this.pointerX, this.pointerY);
        clearDropHighlights();

        const targetFolderKey = dropEl?.getAttribute('data-drop-folder-id');
        if (targetFolderKey && targetFolderKey !== `custom:${item.id}`) {
          onDropRef.current?.({ kind: 'custom', id: item.id }, targetFolderKey);
        } else {
          onMoveEndRef.current?.(this.x, this.y);
        }

        setTimeout(() => {
          didDragRef.current = false;
        }, 0);
      },
    });
    return () => inst?.kill();
    // Initialize drag once per item id
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id]);

  useEffect(() => {
    if (isRenaming) {
      setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      }, 20);
    }
  }, [isRenaming]);

  const sizeClass = iconSize === 'small' ? 'di-small' : iconSize === 'large' ? 'di-large' : '';
  const childCount = item.children?.length || 0;

  return (
    <div
      ref={ref}
      data-drag-id={item.id}
      data-drop-folder-id={item.kind === 'folder' ? `custom:${item.id}` : undefined}
      className={`custom-desk-item di-desk ${sizeClass} fixed left-0 top-0 z-[24] pointer-events-auto select-none`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        if (didDragRef.current || isRenaming) return;
        onOpen();
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onSelect();
        onContextMenu(e);
      }}
    >
      <div className={`di-item ${isSelected ? 'di-sel' : ''}`}>
        <span className="di-art">
          {item.kind === 'folder' ? (
            <DesktopFolderArt showSheets={childCount > 0} />
          ) : (
            <DesktopFileArt badge="TXT" color="#0a84ff" />
          )}
          {item.kind === 'folder' && childCount > 0 && (
            <span className="di-badge">{childCount}</span>
          )}
        </span>

        {isRenaming ? (
          <input
            ref={inputRef}
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={() => onRenameSubmit(draft)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onRenameSubmit(draft);
              if (e.key === 'Escape') onRenameSubmit(item.name);
            }}
            className="w-24 text-center text-[11px] font-semibold bg-[#1c1c1e] text-white border border-[#0a84ff] rounded px-1 py-0.5 outline-none"
          />
        ) : (
          <span className="di-label max-w-[104px] truncate">{item.name}</span>
        )}
      </div>
    </div>
  );
}

// Project Preview Panel Configuration
const PREVIEW_DATA = {
  cityscan: {
    title: 'CityScan.app',
    subtitle: 'AI-Based Road Defect Detection',
    desc: 'Flutter mobile edge AI application using YOLOv8 and TensorFlow Lite for real-time detection of potholes, cracks and pipeline defects with offline inference.',
    chips: ['Flutter', 'YOLOv8', 'TensorFlow Lite', 'GPS', 'Offline Inference'],
    accentColor: 'var(--project-cityscan)',
    id: 'cityscan'
  },
  kalpak: {
    title: 'Kalpak Insulation',
    subtitle: 'Client Website · Full-Stack Web Development',
    desc: 'Responsive industrial insulation client website built with React, Vite, Tailwind CSS, React Router, GSAP, Framer Motion, Firebase, and EmailJS.',
    chips: ['React', 'Vite', 'Tailwind CSS', 'Firebase', 'GSAP'],
    accentColor: 'var(--project-kalpak)',
    id: 'kalpak'
  },
  edith: {
    title: 'E.D.I.T.H',
    subtitle: 'Local AI-Powered Windows Desktop Assistant',
    desc: 'Ongoing local voice-driven Windows assistant in Python combining Whisper speech recognition, speech synthesis, ONNX inference, OCR, and UI automation.',
    chips: ['Python', 'ONNX', 'Whisper', 'OCR', 'UI Automation'],
    accentColor: 'var(--project-edith)',
    id: 'edith'
  },
  shivner: {
    title: 'Shivner NGO',
    subtitle: 'NGO Management Website & Mobile App',
    desc: 'NGO management website and mobile app for Shivner Pratishthan using React.js, Express.js, Node.js, MongoDB, React Native, and Razorpay donations.',
    chips: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'React Native'],
    accentColor: 'var(--project-shivner)',
    id: 'shivner'
  },
  projects: {
    title: 'Other Projects',
    subtitle: 'Additional Builds & Experiments',
    desc: 'Additional projects from the resume and internship work including Voice Guard (AI voice clone detection), Fitness App Development, and Portfolio OS.',
    chips: ['Voice Guard', 'Flutter', 'ANN', 'TFLite', 'Firebase'],
    accentColor: '#818cf8',
    id: 'projects'
  },
  resume: {
    title: 'Resume.pdf',
    subtitle: 'Software Development Engineer CV',
    desc: 'Updated interactive and downloadable PDF resume covering education, skills, Jinshaashan Info LLP internship, projects, GDG on Campus leadership, and hackathon wins.',
    chips: ['Aditya Sawant Resume.pdf', 'PDF', 'Downloadable'],
    accentColor: '#ef4444',
    id: 'resume'
  },
  playground: {
    title: 'Developer Playground',
    subtitle: 'Mini Experiments & Sandbox',
    desc: 'An experimental sandbox environment isolating small web app bundles, custom styling, developer tools, and responsive components.',
    chips: ['React', 'Next.js', 'Tailwind', 'GSAP'],
    accentColor: '#a855f7',
    id: 'playground'
  }
};

export default function Desktop() {
  const [windows, setWindows] = useState(new Map());
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [topZIndex, setTopZIndex] = useState(100);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isTopBarOpen, setIsTopBarOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState('1'); // '1', '2', '3', 'dark'
  const theme = 'dark';
  const [stickyNotes, setStickyNotes] = useState([]);
  const [noteZCounter, setNoteZCounter] = useState(40);
  const [toast, setToast] = useState('');
  const [transparentDeadpool, setTransparentDeadpool] = useState('');

  // Session-only OS desktop simulation state (resets on page refresh)
  const [customItems, setCustomItems] = useState([]);
  const [builtinFolderItems, setBuiltinFolderItems] = useState({});
  const [hiddenIcons, setHiddenIcons] = useState([]);
  const [selectedCustomId, setSelectedCustomId] = useState(null);
  const [renamingId, setRenamingId] = useState(null);
  const [iconSize, setIconSize] = useState('medium'); // 'small' | 'medium' | 'large'
  const [sortOrder, setSortOrder] = useState('default'); // 'default' | 'name' | 'type'
  const [showGreetingCard, setShowGreetingCard] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [clipboard, setClipboard] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const [propertiesItem, setPropertiesItem] = useState(null);

  // Dynamically remove white background from the Deadpool logo image
  useEffect(() => {
    const img = new Image();
    img.src = '/deadpool.png';
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        // If pixel is white or very close to white
        if (r > 240 && g > 240 && b > 240) {
          data[i + 3] = 0; // set alpha to 0
        }
      }
      ctx.putImageData(imgData, 0, 0);
      setTransparentDeadpool(canvas.toDataURL());
    };
  }, []);

  // Interactive googly eyes tracking coordinates refs
  const eyeLeftRef = useRef(null);
  const eyeRightRef = useRef(null);
  const milestoneEyeLeftRef = useRef(null);
  const milestoneEyeRightRef = useRef(null);
  const greetingNoteRef = useRef(null);



  // Set dark theme default on mount
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
    document.body.classList.remove('light-theme');
    localStorage.setItem('aditya-portfolio-theme', 'dark');
  }, []);

  // Initialize and load persistent elements
  useEffect(() => {
    // Welcome default windows load
    setTimeout(() => {
      openWindow('about');
    }, 800);

    // Initial sticky notes setup
    const stored = localStorage.getItem('aditya-os-sticky-notes-react-v2');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const checked = parsed.filter(n => n.id !== 'note-welcome');
        setStickyNotes(checked);
        localStorage.setItem('aditya-os-sticky-notes-react-v2', JSON.stringify(checked));
      } catch (e) {
        console.error(e);
      }
    } else {
      setStickyNotes([]);
    }

    // Googly eyes tracking event listener
    const handleMouseMove = (e) => {
      const mx = e.clientX;
      const my = e.clientY;

      [eyeLeftRef, eyeRightRef, milestoneEyeLeftRef, milestoneEyeRightRef].forEach(ref => {
        const el = ref.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const angle = Math.atan2(my - cy, mx - cx);

        // Translate pupil: max 4px for header, max 2px for small milestone eyes
        const isSmall = el.getAttribute('data-eye-size') === 'small';
        const limit = isSmall ? 2 : 4;
        const tx = Math.cos(angle) * limit;
        const ty = Math.sin(angle) * limit;

        const pupil = el.querySelector('.pupil');
        if (pupil) {
          pupil.style.transform = `translate(${tx}px, ${ty}px)`;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Command listener to update themes from inside the terminal
    const handleCommandTheme = (e) => {
      if (e.detail.command === 'theme') {
        const arg = e.detail.args && e.detail.args[0] ? e.detail.args[0] : '1';
        if (arg !== 'light' && arg !== 'dark') {
          setActiveTheme(arg);
        }
      }
    };
    window.addEventListener('themechange', handleCommandTheme);

    // Listen to Spotlight search launching applications
    const handleSpotlightLaunch = (e) => {
      const item = e.detail.item;
      handleLaunchItem(item);
    };
    window.addEventListener('spotlightlaunch', handleSpotlightLaunch);

    // Listen to custom Resume download trigger
    const handleDownloadResumeTrigger = () => {
      downloadResumePDF();
    };
    window.addEventListener('downloadresume', handleDownloadResumeTrigger);

    // Global Ctrl+K / Cmd+K listener
    const handleGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('themechange', handleCommandTheme);
      window.removeEventListener('spotlightlaunch', handleSpotlightLaunch);
      window.removeEventListener('downloadresume', handleDownloadResumeTrigger);
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, []);

  // Initialize draggable greeting card (uses transform x,y so it moves freely both horizontally and vertically)
  useEffect(() => {
    const el = greetingNoteRef.current;
    if (typeof window === 'undefined' || !mounted || isMobile || !showGreetingCard || !el) return;

    const initialX = Math.min(Math.max(300, Math.round(window.innerWidth * 0.24)), Math.max(300, window.innerWidth - 640));
    const initialY = 148;
    gsap.set(el, { x: initialX, y: initialY });

    const [inst] = Draggable.create(el, {
      type: 'x,y',
      edgeResistance: 0.65,
      bounds: '#desktop-canvas',
      cancel: 'button, a, input, textarea',
      allowContextMenu: true,
      onDragStart() {
        el.style.zIndex = '55';
      },
      onDragEnd() {
        el.style.zIndex = '30';
      },
    });

    return () => {
      inst?.kill();
    };
  }, [mounted, isMobile, showGreetingCard, resetKey]);

  // Sync sticky notes state to localStorage
  const saveStickyNotes = (notes) => {
    setStickyNotes(notes);
    localStorage.setItem('aditya-os-sticky-notes-react-v2', JSON.stringify(notes));
  };

  const showToastMsg = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  // Draggable window state handlers
  const openWindow = (id, title = '') => {
    setWindows(prev => {
      const updated = new Map(prev);
      if (updated.has(id)) {
        // Just restore/focus it
        const current = updated.get(id);
        const nextZ = topZIndex + 1;
        setTopZIndex(nextZ);
        updated.set(id, { ...current, isMinimized: false, isActive: true, zIndex: nextZ });
      } else {
        // Create new window state
        let winTitle = title;
        if (!winTitle) {
          if (id === 'about') winTitle = 'About.app';
          if (id === 'education') winTitle = 'Education.app';
          if (id === 'experience') winTitle = 'Experience.app';
          if (id === 'skills') winTitle = 'Skills.app';
          if (id === 'achievements') winTitle = 'Achievements.app';
          if (id === 'playground') winTitle = 'Playground.app';
          if (id === 'resume') winTitle = 'Resume.pdf';
          if (id === 'projects') winTitle = 'Other Projects';
          if (id === 'terminal') winTitle = 'Terminal';
          if (id === 'contact') winTitle = 'Contact.mail';
          if (id === 'cityscan') winTitle = 'CityScan.app';
          if (id === 'kalpak') winTitle = 'Kalpak Insulation';
          if (id === 'edith') winTitle = 'E.D.I.T.H';
          if (id === 'shivner') winTitle = 'Shivner NGO';
          if (id.startsWith('project-detail-')) {
            const projId = id.replace('project-detail-', '');
            winTitle = `${projId.toUpperCase()} Details`;
          }
          if (id.startsWith('custom-')) {
            winTitle = id.startsWith('custom-file-') ? 'Notepad' : 'Explorer';
          }
        }

        const nextZ = topZIndex + 1;
        setTopZIndex(nextZ);
        updated.set(id, {
          id,
          title: winTitle,
          isOpen: true,
          isActive: true,
          isMinimized: false,
          isMaximized: false,
          zIndex: nextZ
        });
      }

      // Mark other windows inactive
      updated.forEach((win, key) => {
        if (key !== id) updated.set(key, { ...win, isActive: false });
      });

      return updated;
    });
  };

  const closeWindow = (id) => {
    setWindows(prev => {
      const updated = new Map(prev);
      updated.delete(id);
      return updated;
    });
  };

  const minimizeWindow = (id) => {
    setWindows(prev => {
      const updated = new Map(prev);
      if (updated.has(id)) {
        updated.set(id, { ...updated.get(id), isMinimized: true, isActive: false });
      }
      return updated;
    });
  };

  const maximizeWindow = (id) => {
    setWindows(prev => {
      const updated = new Map(prev);
      if (updated.has(id)) {
        const current = updated.get(id);
        updated.set(id, { ...current, isMaximized: !current.isMaximized });
      }
      return updated;
    });
  };

  const focusWindow = (id) => {
    setWindows(prev => {
      const updated = new Map(prev);
      if (!updated.has(id)) return prev;

      const current = updated.get(id);
      if (current.isActive) return prev;

      const nextZ = topZIndex + 1;
      setTopZIndex(nextZ);

      updated.forEach((win, key) => {
        if (key === id) {
          updated.set(key, { ...win, isActive: true, zIndex: nextZ });
        } else {
          updated.set(key, { ...win, isActive: false });
        }
      });
      return updated;
    });
  };

  // Sticky Note handlers
  const addStickyNote = (posX, posY, initialText = '') => {
    const id = `note-${Date.now()}`;
    const nextZ = noteZCounter + 1;
    setNoteZCounter(nextZ);
    const x = typeof posX === 'number'
      ? Math.max(24, Math.min(window.innerWidth - 264, posX))
      : Math.max(80, Math.min(window.innerWidth - 280, Math.round(window.innerWidth * 0.36 + Math.random() * 80)));
    const y = typeof posY === 'number'
      ? Math.max(64, Math.min(window.innerHeight - 280, posY))
      : Math.max(96, Math.min(window.innerHeight - 300, 180 + Math.random() * 70));
    const newNote = {
      id,
      x,
      y,
      zIndex: nextZ,
      title: 'Note',
      color: 'peach',
      autoFocus: true,
      text: initialText,
    };
    saveStickyNotes([...stickyNotes, newNote]);
  };

  const focusStickyNote = (id) => {
    const nextZ = noteZCounter + 1;
    setNoteZCounter(nextZ);
    setStickyNotes((prev) => prev.map((n) => (n.id === id ? { ...n, zIndex: nextZ } : n)));
  };

  const updateStickyNoteText = (id, val) => {
    const updated = stickyNotes.map((n) => (n.id === id ? { ...n, text: val, autoFocus: false } : n));
    saveStickyNotes(updated);
  };

  const updateStickyNoteTitle = (id, val) => {
    const updated = stickyNotes.map((n) => (n.id === id ? { ...n, title: val } : n));
    saveStickyNotes(updated);
  };

  const updateStickyNoteColor = (id, color) => {
    const updated = stickyNotes.map((n) => (n.id === id ? { ...n, color } : n));
    saveStickyNotes(updated);
  };

  const deleteStickyNote = (id) => {
    const filtered = stickyNotes.filter((n) => n.id !== id);
    saveStickyNotes(filtered);
  };

  const copyToClipboard = (text, message = 'Copied to clipboard!') => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToastMsg(message);
  };

  const refreshDesktop = () => {
    setIsRefreshing(true);
    setContextMenu(null);
    setTimeout(() => setIsRefreshing(false), 380);
    showToastMsg('Desktop refreshed');
  };

  const createCustomItem = (kind, name, x, y, extra = {}) => {
    const id = `custom-${kind}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const defaultName =
      kind === 'folder'
        ? `New Folder ${customItems.filter((i) => i.kind === 'folder').length + 1}`
        : `New File ${customItems.filter((i) => i.kind === 'file').length + 1}.txt`;
    const clampedX = Math.max(24, Math.min(window.innerWidth - 130, x ?? 360 + customItems.length * 22));
    const clampedY = Math.max(64, Math.min(window.innerHeight - 150, y ?? 220 + customItems.length * 18));
    const nextItem = {
      id,
      kind,
      name: name || defaultName,
      x: clampedX,
      y: clampedY,
      content: extra.content ?? '',
      children: extra.children ?? [],
    };
    setCustomItems((prev) => [...prev, nextItem]);
    setSelectedCustomId(id);
    if (!name) setRenamingId(id);
    showToastMsg(`Created ${nextItem.name} (resets on refresh)`);
    return nextItem;
  };

  const openCustomItem = (item) => {
    if (item.kind === 'file') {
      openWindow(item.id, item.name);
    } else {
      openWindow(item.id, item.name);
    }
  };

  const deleteCustomItem = (id) => {
    setCustomItems((prev) => prev.filter((item) => item.id !== id));
    closeWindow(id);
    showToastMsg('Item deleted (session only)');
  };

  // True OS drag-and-drop: move any built-in or custom item into any built-in or custom folder
  const handleDropIntoFolder = (dragged, targetFolderKey) => {
    const [targetType, targetId] = targetFolderKey.split(':');
    if (!targetType || !targetId) return;

    // Resolve dragged payload
    let movedEntry = null;
    let removeFromCustomRoot = false;
    let hideBuiltinId = null;

    if (dragged.kind === 'custom') {
      const found = customItems.find((i) => i.id === dragged.id);
      if (!found) return;
      if (targetType === 'custom' && targetId === found.id) return;
      movedEntry = found;
      removeFromCustomRoot = true;
    } else if (dragged.kind === 'builtin') {
      const meta = ITEM_LINKS[dragged.id];
      if (!meta) return;
      if (targetType === 'builtin' && targetId === dragged.id) return;
      movedEntry = {
        id: `builtin-ref-${dragged.id}-${Date.now()}`,
        kind: 'builtin',
        appId: dragged.id,
        name: meta.label,
      };
      hideBuiltinId = dragged.id;
    }
    if (!movedEntry) return;

    if (targetType === 'custom') {
      const targetFolder = findCustomItemDeep(customItems, targetId);
      if (!targetFolder || targetFolder.kind !== 'folder') return;
      // Avoid dropping a folder inside one of its own descendants
      if (movedEntry.kind === 'folder' && findCustomItemDeep(movedEntry.children || [], targetId)) {
        showToastMsg("Can't move a folder into itself.");
        return;
      }

      setCustomItems((prev) => {
        const withoutMoved = removeFromCustomRoot
          ? prev.filter((i) => i.id !== movedEntry.id)
          : prev;
        return updateCustomItemDeep(withoutMoved, targetId, (folder) => ({
          ...folder,
          children: [...(folder.children || []), movedEntry],
        }));
      });
      if (hideBuiltinId) {
        setHiddenIcons((prev) => (prev.includes(hideBuiltinId) ? prev : [...prev, hideBuiltinId]));
      }
      showToastMsg(`Moved "${movedEntry.name}" into "${targetFolder.name}"`);
    } else if (targetType === 'builtin') {
      const targetMeta = ITEM_LINKS[targetId];
      if (!targetMeta) return;
      if (removeFromCustomRoot) {
        setCustomItems((prev) => prev.filter((i) => i.id !== movedEntry.id));
      }
      if (hideBuiltinId) {
        setHiddenIcons((prev) => (prev.includes(hideBuiltinId) ? prev : [...prev, hideBuiltinId]));
      }
      setBuiltinFolderItems((prev) => ({
        ...prev,
        [targetId]: [...(prev[targetId] || []), movedEntry],
      }));
      showToastMsg(`Moved "${movedEntry.name}" into "${targetMeta.label}"`);
    }
  };

  const moveItemBackToDesktop = (entry, sourceType, sourceId) => {
    if (sourceType === 'custom') {
      setCustomItems((prev) => {
        const stripped = updateCustomItemDeep(prev, sourceId, (folder) => ({
          ...folder,
          children: (folder.children || []).filter((ch) => ch.id !== entry.id),
        }));
        if (entry.kind === 'builtin') return stripped;
        return [...stripped, { ...entry, x: 360 + stripped.length * 18, y: 200 + stripped.length * 16 }];
      });
    } else if (sourceType === 'builtin') {
      setBuiltinFolderItems((prev) => ({
        ...prev,
        [sourceId]: (prev[sourceId] || []).filter((ch) => ch.id !== entry.id),
      }));
      if (entry.kind !== 'builtin') {
        setCustomItems((prev) => [...prev, { ...entry, x: 360 + prev.length * 18, y: 200 + prev.length * 16 }]);
      }
    }
    if (entry.kind === 'builtin' && entry.appId) {
      setHiddenIcons((prev) => prev.filter((id) => id !== entry.appId));
    }
    showToastMsg(`Moved "${entry.name}" back to Desktop`);
  };

  const findStoredFileAnywhere = (fileId) => {
    const inCustom = findCustomItemDeep(customItems, fileId);
    if (inCustom) return inCustom;
    for (const list of Object.values(builtinFolderItems)) {
      const found = findCustomItemDeep(list, fileId);
      if (found) return found;
    }
    return null;
  };

  const updateStoredFileAnywhere = (fileId, updater) => {
    setCustomItems((prev) => updateCustomItemDeep(prev, fileId, updater));
    setBuiltinFolderItems((prev) => {
      const next = {};
      for (const [k, list] of Object.entries(prev)) {
        next[k] = updateCustomItemDeep(list, fileId, updater);
      }
      return next;
    });
  };

  const findCustomItemDeep = (items, targetId) => {
    for (const item of items) {
      if (item.id === targetId) return item;
      if (item.children?.length) {
        const found = findCustomItemDeep(item.children, targetId);
        if (found) return found;
      }
    }
    return null;
  };

  const updateCustomItemDeep = (items, targetId, updater) =>
    items.map((item) => {
      if (item.id === targetId) return updater(item);
      if (item.children?.length) {
        return { ...item, children: updateCustomItemDeep(item.children, targetId, updater) };
      }
      return item;
    });

  const openDesktopContextMenu = (x, y) => {
    setSelectedCustomId(null);
    setContextMenu({
      x,
      y,
      items: [
        {
          label: 'View',
          icon: SlidersHorizontal,
          submenu: [
            { label: 'Large icons', checked: iconSize === 'large', onClick: () => setIconSize('large') },
            { label: 'Medium icons', checked: iconSize === 'medium', onClick: () => setIconSize('medium') },
            { label: 'Small icons', checked: iconSize === 'small', onClick: () => setIconSize('small') },
            { type: 'divider' },
            {
              label: showGreetingCard ? 'Hide greeting card' : 'Show greeting card',
              icon: showGreetingCard ? EyeOff : Eye,
              onClick: () => setShowGreetingCard((v) => !v),
            },
            {
              label: 'Reset positions',
              icon: RotateCcw,
              onClick: () => {
                setResetKey((k) => k + 1);
                showToastMsg('Desktop positions reset');
              },
            },
          ],
        },
        {
          label: 'Sort by',
          icon: ArrowUpDown,
          submenu: [
            { label: 'Default order', checked: sortOrder === 'default', onClick: () => setSortOrder('default') },
            { label: 'Name (A–Z)', checked: sortOrder === 'name', onClick: () => setSortOrder('name') },
            { label: 'Item type', checked: sortOrder === 'type', onClick: () => setSortOrder('type') },
          ],
        },
        { label: 'Refresh', icon: RefreshCw, shortcut: 'F5', onClick: refreshDesktop },
        { type: 'divider' },
        {
          label: 'New',
          icon: Plus,
          submenu: [
            { label: 'Folder', icon: FolderPlus, onClick: () => createCustomItem('folder', '', x, y) },
            { label: 'Text Document', icon: FilePlus, onClick: () => createCustomItem('file', '', x, y) },
            { label: 'Sticky Note', icon: StickyIcon, onClick: () => addStickyNote(x, y, '') },
          ],
        },
        {
          label: 'Paste',
          icon: Clipboard,
          disabled: !clipboard,
          onClick: () => {
            if (!clipboard) return;
            if (clipboard.kind === 'custom') {
              createCustomItem(clipboard.item.kind, `${clipboard.item.name} - Copy`, x, y, {
                content: clipboard.item.content,
                children: clipboard.item.children || [],
              });
            } else if (clipboard.kind === 'link') {
              createCustomItem('file', `${clipboard.label} Link.txt`, x, y, {
                content: `${clipboard.label}\n${clipboard.url}`,
              });
            }
          },
        },
        { type: 'divider' },
        { label: 'Open in Terminal', icon: TermIcon, onClick: () => openWindow('terminal') },
        {
          label: 'Restore hidden icons',
          icon: RotateCcw,
          disabled: hiddenIcons.length === 0,
          onClick: () => {
            setHiddenIcons([]);
            showToastMsg('All desktop icons restored');
          },
        },
        {
          label: 'Reset Desktop',
          icon: RotateCcw,
          onClick: () => {
            setCustomItems([]);
            setBuiltinFolderItems({});
            setHiddenIcons([]);
            setSortOrder('default');
            setIconSize('medium');
            setShowGreetingCard(true);
            setResetKey((k) => k + 1);
            showToastMsg('Desktop reset to default');
          },
        },
      ],
    });
  };

  const openIconContextMenu = (e, iconId, label) => {
    const meta = ITEM_LINKS[iconId] || { label, type: 'Application', github: 'https://github.com/RareDeadPool' };
    const copyUrl = meta.isResume
      ? `${window.location.origin}${RESUME_PDF_URL}`
      : meta.github;
    const copyLabel = meta.isResume ? 'Copy Resume Link' : 'Copy GitHub Link';

    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      items: [
        {
          label: 'Open',
          icon: ExternalLink,
          onClick: () => openWindow(DESKTOP_ICON_WINDOW_IDS[iconId] ?? iconId),
        },
        { type: 'divider' },
        {
          label: copyLabel,
          icon: Copy,
          onClick: () => {
            copyToClipboard(copyUrl, `${copyLabel.replace('Copy ', '')} copied!`);
            setClipboard({ kind: 'link', label: meta.label, url: copyUrl });
          },
        },
        ...(meta.live
          ? [
              {
                label: 'Copy Live URL',
                icon: Copy,
                onClick: () => {
                  copyToClipboard(meta.live, 'Live URL copied!');
                  setClipboard({ kind: 'link', label: `${meta.label} Live`, url: meta.live });
                },
              },
            ]
          : []),
        ...(meta.isResume
          ? [
              {
                label: 'Download PDF',
                icon: Download,
                onClick: downloadResumePDF,
              },
            ]
          : []),
        { type: 'divider' },
        {
          label: 'Delete (Session)',
          icon: Trash2,
          danger: true,
          onClick: () => {
            setHiddenIcons((prev) => (prev.includes(iconId) ? prev : [...prev, iconId]));
            showToastMsg(`${label} hidden (Refresh or /restore to bring back)`);
          },
        },
        {
          label: 'Properties',
          icon: Info,
          onClick: () =>
            setPropertiesItem({
              name: meta.label,
              typeLabel: meta.type,
              location: 'Desktop',
              github: meta.github,
              live: meta.live,
              note: 'Built-in portfolio item',
            }),
        },
      ],
    });
  };

  const openCustomContextMenu = (e, item) => {
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      items: [
        { label: 'Open', icon: ExternalLink, onClick: () => openCustomItem(item) },
        { type: 'divider' },
        {
          label: 'Copy',
          icon: Copy,
          onClick: () => {
            setClipboard({ kind: 'custom', item });
            copyToClipboard(
              item.kind === 'file' ? item.content || item.name : item.name,
              `${item.name} copied!`
            );
          },
        },
        { label: 'Rename', icon: Pencil, onClick: () => setRenamingId(item.id) },
        {
          label: 'Delete',
          icon: Trash2,
          danger: true,
          onClick: () => deleteCustomItem(item.id),
        },
        { type: 'divider' },
        {
          label: 'Properties',
          icon: Info,
          onClick: () =>
            setPropertiesItem({
              name: item.name,
              typeLabel: item.kind === 'folder' ? 'File Folder' : 'Text Document (.txt)',
              location: 'Desktop',
              size:
                item.kind === 'folder'
                  ? `${item.children?.length || 0} item(s)`
                  : `${(item.content || '').length} bytes`,
              note: 'Session only (resets on refresh)',
            }),
        },
      ],
    });
  };

  // Global right-click listener for empty desktop area (keeps wallpaper pointer ripples working)
  useEffect(() => {
    if (typeof window === 'undefined' || !mounted || isMobile) return;
    const handleContextMenu = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (target.closest('.lg-window, .di-item, .custom-desk-item, .lg-glass, .lg-modal, nav, header, input, textarea')) {
        return;
      }
      e.preventDefault();
      openDesktopContextMenu(e.clientX, e.clientY);
    };
    const handleClearSelection = () => setSelectedCustomId(null);
    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('click', handleClearSelection);
    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('click', handleClearSelection);
    };
  });

  const handleLaunchItem = (item) => {
    if (item.type === 'file' || item.type === 'folder' || item.type === 'app' || item.type === 'project' || item.type === 'command') {
      openWindow(item.id);
    } else if (item.type === 'cmd') {
      const command = item.id.replace('cmd-', '');
      openWindow('terminal');
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('runcommand', { detail: { command } }));
      }, 200);
    }
  };

  // Download updated resume PDF
  const downloadResumePDF = () => {
    const link = document.createElement('a');
    link.href = RESUME_PDF_URL;
    link.download = RESUME_DOWNLOAD_NAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToastMsg('Resume PDF downloaded successfully!');
  };

  // Share link triggers
  const handleShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    showToastMsg('Portfolio URL link copied to clipboard!');
  };

  // Contacts form logic using FormSubmit.co
  const [contactSuccess, setContactSuccess] = useState(false);
  const [isSendingContact, setIsSendingContact] = useState(false);
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSendingContact(true);
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    try {
      const response = await fetch("https://formsubmit.co/ajax/sawantaditya0708@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          message
        })
      });
      if (response.ok) {
        setContactSuccess(true);
      } else {
        alert("Failed to send message. Please try again or email directly.");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred. Please try again or email directly.");
    } finally {
      setIsSendingContact(false);
    }
  };

  // Wallpaper glows selection
  let glowClasses = 'glow-1';
  if (activeTheme === '2') {
    glowClasses = 'bg-gradient-to-br from-pink-500/20 via-purple-500/10 to-transparent';
  } else if (activeTheme === '3') {
    glowClasses = 'bg-gradient-to-br from-emerald-500/25 via-cyan-500/10 to-transparent';
  } else if (activeTheme === 'dark') {
    glowClasses = 'opacity-0';
  }

  if (!mounted) {
    return <div className="min-h-screen w-full" style={{ background: "radial-gradient(ellipse at 55% 45%, #04222a 0%, #020b10 50%, #020206 100%)" }} />;
  }

  if (isMobile) {
    return (
      <MobileOS 
        downloadResumePDF={downloadResumePDF}
        handleContactSubmit={handleContactSubmit}
        contactSuccess={contactSuccess}
        setContactSuccess={setContactSuccess}
      />
    );
  }

  return (
    <div className="flex flex-col flex-1 h-screen w-screen relative overflow-hidden select-none">

      {/* Procedural Silk Ribbons Wallpaper */}
      <SilkWallpaper />

      {/* Auto-hide macOS-style Top Edge Hover Trigger */}
      <div
        className="fixed top-0 inset-x-0 h-3 z-[100000] pointer-events-auto"
        onMouseEnter={() => setIsTopBarOpen(true)}
        aria-hidden="true"
      />

      {/* Top Header Navigation (Reveals on top-edge hover like macOS) */}
      <header
        onMouseEnter={() => setIsTopBarOpen(true)}
        onMouseLeave={() => setIsTopBarOpen(false)}
        onFocus={() => setIsTopBarOpen(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setIsTopBarOpen(false);
        }}
        className={`lg-bar fixed top-0 inset-x-0 h-11 flex items-center justify-between px-6 z-[100001] select-none text-[#f3f4f7] transition-all duration-250 ease-out ${
          isTopBarOpen
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        {/* Left name + Interactive Googly Eyes */}
        <div className="flex items-center gap-3">
          {/* Mockup A. circular icon branding */}
          <img src={transparentDeadpool || '/deadpool.png'} alt="Deadpool" className="w-6 h-6 object-contain flex-shrink-0 select-none" />

          <div className="flex gap-0.5 select-none">
            <div ref={eyeLeftRef} className="w-5 h-5 rounded-full bg-white border border-black/10 flex items-center justify-center relative">
              <div className="pupil w-1.5 h-1.5 rounded-full bg-black absolute" />
            </div>
            <div ref={eyeRightRef} className="w-5 h-5 rounded-full bg-white border border-black/10 flex items-center justify-center relative">
              <div className="pupil w-1.5 h-1.5 rounded-full bg-black absolute" />
            </div>
          </div>
          <span className="font-semibold text-[13px] tracking-wide">
            Aditya Sawant
          </span>
        </div>

        {/* Right action options */}
        <div className="flex items-center gap-2.5">
          <a href="https://github.com/RareDeadPool" target="_blank" rel="noopener noreferrer" className="lg-inner w-7 h-7 rounded-full flex items-center justify-center text-[#cfd5dd] hover:bg-white/[0.12] hover:text-white transition-all">
            <Github className="w-3.5 h-3.5" />
          </a>
          <a href="https://www.linkedin.com/in/aditya-sawant-2480adi/" target="_blank" rel="noopener noreferrer" className="lg-inner w-7 h-7 rounded-full flex items-center justify-center text-[#cfd5dd] hover:bg-white/[0.12] hover:text-white transition-all">
            <Linkedin className="w-3.5 h-3.5" />
          </a>
          <button onClick={() => openWindow('contact')} className="lg-inner w-7 h-7 rounded-full flex items-center justify-center text-[#cfd5dd] hover:bg-white/[0.12] hover:text-white transition-all cursor-pointer">
            <Mail className="w-3.5 h-3.5" />
          </button>

          <div className="w-[1px] h-4 bg-white/10 mx-1" />

          <button
            onClick={downloadResumePDF}
            className="lg-inner flex items-center gap-1.5 text-[#e6eaf0] font-medium text-[11px] px-3 py-1 rounded-full hover:bg-white/[0.12] hover:text-white transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Get CV
          </button>

          <button
            onClick={handleShareLink}
            className="lg-btn-accent flex items-center gap-1.5 font-medium text-[11px] px-3 py-1 rounded-full cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" /> Share
          </button>
        </div>
      </header>

      {/* Main desktop workspace area */}
      <main id="desktop-canvas" className="flex-1 w-full h-full relative z-10 select-none pointer-events-none">

        {/* Absolutely Floating Desktop Search Pill */}
        <div className="fixed top-14 left-1/2 -translate-x-1/2 w-full max-w-lg px-4 z-[99] select-none pointer-events-auto">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="lg-glass lg-interactive flex items-center rounded-full h-12 w-full px-5 gap-3 cursor-pointer justify-between text-left"
          >
            <div className="relative z-10 flex items-center gap-3">
              <Search className="w-4 h-4 text-[#d5dce4]/80" />
              <span className="text-[13.5px] font-medium text-[#e4e7ec]/80 font-sans">Search case studies, skills, commands...</span>
            </div>
            <div className="lg-inner relative z-10 flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-medium text-[#e4e7ec]/80 font-mono select-none">
              <span>⌘</span>
              <span>K</span>
            </div>
          </button>
        </div>

        {/* Desktop Layout Grid (Main grid + widgets sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_328px] gap-8 h-full px-6 pt-14 pb-3 select-none items-stretch">

          {/* LEFT/CENTER DESKTOP: 2-column desktop icons */}
          <div className={`flex-grow flex px-2 pb-2 pt-0 z-20 overflow-visible select-none justify-start items-start transition-opacity duration-200 ${isRefreshing ? 'opacity-45' : 'opacity-100'}`}>
            <DesktopIcons
              onOpen={(id) => openWindow(DESKTOP_ICON_WINDOW_IDS[id] ?? id)}
              onContextMenu={openIconContextMenu}
              onDropIntoFolder={handleDropIntoFolder}
              previews={DESKTOP_PREVIEWS}
              folderCounts={Object.fromEntries(
                Object.entries(builtinFolderItems).map(([k, list]) => [k, list.length])
              )}
              iconSize={iconSize}
              sortOrder={sortOrder}
              hiddenIds={hiddenIcons}
              resetKey={resetKey}
            />
          </div>

          {/* RIGHT SIDEBAR: Clean Dark Matte-Frosted Widgets */}
          <motion.aside
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
            className="hidden lg:flex flex-col gap-3 w-[328px] flex-shrink-0 z-20 select-none overflow-visible pointer-events-auto"
          >
            {/* Clock Widget */}
            <AnalogClock />

            {/* Playground Widget */}
            <div
              onClick={() => openWindow('playground')}
              className="lg-glass lg-interactive rounded-[24px] p-4 cursor-pointer flex flex-col gap-3 text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="lg-tile-blue w-8 h-8 rounded-[10px] flex items-center justify-center flex-shrink-0">
                    <Play className="w-3.5 h-3.5 fill-current/15" />
                  </span>
                  <h3 className="font-sans text-[13.5px] font-semibold text-[#f3f4f7] leading-none">
                    Playground
                  </h3>
                </div>
                <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#b9d4ec] bg-[#93b8d9]/12 border border-[#93b8d9]/20 px-2.5 py-1 rounded-full leading-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#b9d4ec]" />
                  Live
                </span>
              </div>
              <p className="text-[12px] text-[#cfd5dd]/80 leading-snug">
                Interactive motion, physics, and UI experiments.
              </p>
              <button
                type="button"
                className="lg-inner w-full hover:bg-white/[0.1] text-[#f3f4f7] text-[11px] font-semibold py-2 rounded-full transition-colors cursor-pointer select-none"
              >
                Open Playground
              </button>
            </div>

            {/* Tech stack tags widget */}
            <div className="lg-glass rounded-[24px] p-4">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="lg-tile-blue w-8 h-8 rounded-[10px] flex items-center justify-center flex-shrink-0">
                  <Cpu className="w-3.5 h-3.5" />
                </span>
                <h3 className="font-sans text-[13.5px] font-semibold text-[#f3f4f7] leading-none">
                  Tech Stack
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['Java', 'Python', 'React.js', 'Node.js', 'Express.js', 'Flutter', 'React Native', 'Tailwind CSS', 'MongoDB', 'Firebase', 'YOLOv8', 'TFLite', 'Git'].map(chip => (
                  <span key={chip} className="lg-chip px-2.5 py-1 rounded-full text-[10.5px] font-medium cursor-default">{chip}</span>
                ))}
              </div>
            </div>

            {/* Get in Touch Widget */}
            <button
              type="button"
              onClick={() => openWindow('contact')}
              className="lg-glass lg-interactive rounded-[24px] p-4 cursor-pointer group flex items-center justify-between w-full text-left"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="lg-tile-peach w-9 h-9 rounded-[12px] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-left min-w-0">
                  <span className="text-[10.5px] font-medium text-[#c9d0d9]/70 leading-none">Get in touch</span>
                  <span className="text-[12.5px] text-[#f5f6f8] font-semibold mt-1.5 leading-none truncate group-hover:underline decoration-white/30 underline-offset-2">sawantaditya0708@gmail.com</span>
                </div>
              </div>
              <span className="lg-inner w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-[#d5dce4]/80 group-hover:text-white group-hover:bg-white/[0.1] transition-all">
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-[1px] group-hover:-translate-y-[1px] transition-transform" />
              </span>
            </button>
          </motion.aside>

        </div>

        {/* Session-only Custom Folders & Text Files (reset on page refresh) */}
        {customItems.map((item) => (
          <CustomDesktopItem
            key={item.id}
            item={item}
            isSelected={selectedCustomId === item.id}
            isRenaming={renamingId === item.id}
            iconSize={iconSize}
            onSelect={() => setSelectedCustomId(item.id)}
            onOpen={() => openCustomItem(item)}
            onContextMenu={(e) => openCustomContextMenu(e, item)}
            onRenameSubmit={(nextName) => {
              const trimmed = nextName.trim() || item.name;
              setCustomItems((prev) =>
                prev.map((c) => (c.id === item.id ? { ...c, name: trimmed } : c))
              );
              setWindows((prev) => {
                if (!prev.has(item.id)) return prev;
                const copy = new Map(prev);
                copy.set(item.id, { ...copy.get(item.id), title: trimmed });
                return copy;
              });
              setRenamingId(null);
            }}
            onMoveEnd={(x, y) => {
              setCustomItems((prev) => prev.map((c) => (c.id === item.id ? { ...c, x, y } : c)));
            }}
            onDropIntoFolder={handleDropIntoFolder}
          />
        ))}

        {/* Desktop Sticky Notes rendering (GSAP Draggable component) */}
        {stickyNotes.map((note) => (
          <StickyNote
            key={note.id}
            note={note}
            onDelete={() => deleteStickyNote(note.id)}
            onFocus={() => focusStickyNote(note.id)}
            onUpdateText={(val) => updateStickyNoteText(note.id, val)}
            onUpdateTitle={(val) => updateStickyNoteTitle(note.id, val)}
            onUpdateColor={(val) => updateStickyNoteColor(note.id, val)}
            onDragEnd={(x, y) => {
              const updated = stickyNotes.map((n) => (n.id === note.id ? { ...n, x, y } : n));
              saveStickyNotes(updated);
            }}
          />
        ))}

        {/* Floating Draggable Greeting Card (Outer plain div avoids Framer/GSAP transform clash) */}
        {showGreetingCard && (
          <div
            ref={greetingNoteRef}
            className="fixed left-0 top-0 z-30 pointer-events-auto"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease: 'easeOut', delay: 0.15 }}
              className="lg-glass w-64 p-5 rounded-[24px] cursor-grab active:cursor-grabbing text-left"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <h2 className="font-sans text-[17px] font-semibold text-[#f5f6f8] tracking-tight">I&apos;m Aditya...</h2>
                <button
                  type="button"
                  onClick={() => addStickyNote()}
                  title="Add a new sticky note"
                  className="lg-inner flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium text-[#e5e5ea] hover:bg-white/[0.12] cursor-pointer transition"
                >
                  <Plus className="w-3 h-3" /> Note
                </button>
              </div>
              <p className="font-sans text-[12px] mb-5 leading-relaxed text-[#cfd5dd]/85 font-normal">
                Software Development Engineer building full-stack, mobile, and on-device AI apps with Java, Python, React.js, and Flutter.
              </p>
              <button
                type="button"
                onClick={() => openWindow('contact')}
                className="lg-btn-accent font-sans text-[11.5px] font-semibold py-2.5 px-3 rounded-full w-full flex items-center justify-center gap-2 cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                Contact Me
              </button>
            </motion.div>
          </div>
        )}

      </main>

      {/* RENDER ACTIVE WINDOW PANELS */}
      {Array.from(windows.values()).map(win => (
        <Window
          key={win.id}
          id={win.id}
          title={win.title}
          isOpen={win.isOpen}
          isActive={win.isActive}
          isMinimized={win.isMinimized}
          isMaximized={win.isMaximized}
          zIndex={win.zIndex}
          onClose={() => closeWindow(win.id)}
          onMinimize={() => minimizeWindow(win.id)}
          onMaximize={() => maximizeWindow(win.id)}
          onFocus={() => focusWindow(win.id)}
          onNavigate={(targetId) => openWindow(targetId)}
          onSearch={() => setIsSearchOpen(true)}
          onShare={handleShareLink}
          onDownloadResume={downloadResumePDF}
        >
          {win.id === 'about' && (
            <AboutPage
              onContactClick={() => openWindow('contact')}
              onDownloadResume={downloadResumePDF}
            />
          )}

          {win.id === 'education' && (
            <EducationPage />
          )}

          {win.id === 'experience' && (
            <ExperiencePage />
          )}

          {win.id === 'skills' && (
            <SkillsPage />
          )}

          {win.id === 'achievements' && (
            <AchievementsPage />
          )}

          {win.id === 'playground' && (
            <PlaygroundPage onClose={() => closeWindow('playground')} />
          )}

          {win.id === 'resume' && (
            <ResumePage
              onDownload={downloadResumePDF}
            />
          )}

          {win.id === 'projects' && (
            <OtherProjectsPage />
          )}

          {['cityscan', 'kalpak', 'edith', 'shivner'].includes(win.id) && (
            <ProjectCaseStudy
              id={win.id}
              onClose={() => closeWindow(win.id)}
            />
          )}

          {win.id === 'terminal' && (
            <Terminal
              desktopItems={customItems}
              onRunCommand={(type, val) => {
                if (type === 'theme') {
                  if (val !== 'light' && val !== 'dark') setActiveTheme(val);
                } else if (type === 'project' || type === 'open') {
                  openWindow(val);
                } else if (type === 'download') {
                  downloadResumePDF();
                } else if (type === 'note') {
                  addStickyNote(undefined, undefined, val || '');
                } else if (type === 'mkdir') {
                  createCustomItem('folder', val);
                } else if (type === 'touch') {
                  createCustomItem('file', val.endsWith('.txt') ? val : `${val}.txt`);
                } else if (type === 'copy') {
                  copyToClipboard(val, `Copied: ${val}`);
                } else if (type === 'refresh') {
                  refreshDesktop();
                } else if (type === 'restore') {
                  setHiddenIcons([]);
                  setResetKey((k) => k + 1);
                  showToastMsg('All desktop icons restored.');
                }
              }}
              onClose={() => closeWindow('terminal')}
            />
          )}

          {win.id.startsWith('custom-file-') && (() => {
            const file = findStoredFileAnywhere(win.id);
            return (
              <TextEditorView
                file={file}
                onCopy={copyToClipboard}
                onRename={(nextName) => {
                  updateStoredFileAnywhere(win.id, (c) => ({ ...c, name: nextName }));
                  setWindows((prev) => {
                    if (!prev.has(win.id)) return prev;
                    const copy = new Map(prev);
                    copy.set(win.id, { ...copy.get(win.id), title: nextName || 'Untitled.txt' });
                    return copy;
                  });
                }}
                onUpdateContent={(nextContent) =>
                  updateStoredFileAnywhere(win.id, (c) => ({ ...c, content: nextContent }))
                }
              />
            );
          })()}

          {win.id.startsWith('custom-folder-') && (() => {
            const folder = findStoredFileAnywhere(win.id);
            return (
              <CustomFolderView
                folder={folder}
                onRenameFolder={(nextName) => {
                  updateStoredFileAnywhere(win.id, (c) => ({ ...c, name: nextName }));
                  setWindows((prev) => {
                    if (!prev.has(win.id)) return prev;
                    const copy = new Map(prev);
                    copy.set(win.id, { ...copy.get(win.id), title: nextName || 'Folder' });
                    return copy;
                  });
                }}
                onCreateChild={(kind, name) => {
                  const child = {
                    id: `custom-${kind}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                    kind,
                    name,
                    content: '',
                    children: [],
                  };
                  updateStoredFileAnywhere(win.id, (c) => ({
                    ...c,
                    children: [...(c.children || []), child],
                  }));
                }}
                onOpenFile={(child) => {
                  if (child.kind === 'builtin' && child.appId) {
                    openWindow(DESKTOP_ICON_WINDOW_IDS[child.appId] ?? child.appId);
                  } else {
                    openWindow(child.id, child.name);
                  }
                }}
                onMoveToDesktop={(child) => moveItemBackToDesktop(child, 'custom', win.id)}
                onDeleteChild={(childId) => {
                  updateStoredFileAnywhere(win.id, (c) => ({
                    ...c,
                    children: (c.children || []).filter((ch) => ch.id !== childId),
                  }));
                  closeWindow(childId);
                }}
              />
            );
          })()}

          {/* Dropped items bar inside built-in project folders */}
          {(() => {
            const winToIcon = { cityscan: 'city', kalpak: 'kalpak', edith: 'edith', shivner: 'ngo', projects: 'other' };
            const iconKey = winToIcon[win.id];
            const dropped = iconKey ? builtinFolderItems[iconKey] || [] : [];
            if (!iconKey || dropped.length === 0) return null;
            return (
              <div className="mx-6 mt-5 lg-card rounded-[18px] p-4 flex flex-col gap-3">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7db8ff] font-mono">
                  Moved Into This Folder ({dropped.length})
                </div>
                <div className="flex flex-wrap gap-2">
                  {dropped.map((entry) => (
                    <div key={entry.id} className="lg-inner rounded-full px-3 py-1.5 flex items-center gap-2 text-[12px]">
                      <button
                        type="button"
                        onClick={() => {
                          if (entry.kind === 'builtin' && entry.appId) {
                            openWindow(DESKTOP_ICON_WINDOW_IDS[entry.appId] ?? entry.appId);
                          } else {
                            openWindow(entry.id, entry.name);
                          }
                        }}
                        className="text-[#f5f6f8] font-medium hover:text-[#7db8ff] cursor-pointer"
                      >
                        {entry.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => moveItemBackToDesktop(entry, 'builtin', iconKey)}
                        className="text-[10.5px] text-[#a1a1aa] hover:text-white cursor-pointer"
                        title="Move back to Desktop"
                      >
                        ↩ Desktop
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {win.id === 'contact' && (
            <div className="p-6 md:p-10 max-w-2xl mx-auto flex flex-col justify-center min-h-full select-text">
              <div className="lg-card rounded-[26px] p-6 md:p-8 flex flex-col gap-5">
                {!contactSuccess ? (
                  <>
                    <div className="flex items-center gap-3 text-left">
                      <span className="lg-tile-peach w-9 h-9 rounded-[12px] flex items-center justify-center flex-shrink-0">
                        <Mail className="w-4 h-4" />
                      </span>
                      <div>
                        <h2 className="text-[17px] font-semibold text-[#f5f6f8] leading-tight">Send a Message</h2>
                        <p className="text-[12px] text-[#c9d0d9]/70 mt-0.5">Feel free to reach out for collaborations or inquiries.</p>
                      </div>
                    </div>
                    <div className="lg-inner rounded-[14px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-[12px]">
                      <div className="flex items-center gap-2 min-w-0">
                        <Mail className="w-3.5 h-3.5 text-[#7db8ff] flex-shrink-0" />
                        <span className="text-[#e5e5ea] truncate">sawantaditya0708@gmail.com</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyToClipboard('sawantaditya0708@gmail.com', 'Email copied to clipboard!')}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7db8ff] hover:text-white cursor-pointer flex-shrink-0"
                      >
                        <Copy className="w-3 h-3" /> Copy
                      </button>
                    </div>
                    <form onSubmit={handleContactSubmit} className="flex flex-col gap-4 font-sans text-sm text-left">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10.5px] font-medium text-[#c9d0d9]/70 uppercase tracking-[0.08em]">Name</label>
                          <input name="name" type="text" required disabled={isSendingContact} placeholder="John Doe" className="lg-input rounded-[14px] px-3.5 py-2.5 text-[13px] font-medium disabled:opacity-50" />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10.5px] font-medium text-[#c9d0d9]/70 uppercase tracking-[0.08em]">Email</label>
                          <input name="email" type="email" required disabled={isSendingContact} placeholder="john@example.com" className="lg-input rounded-[14px] px-3.5 py-2.5 text-[13px] font-medium disabled:opacity-50" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10.5px] font-medium text-[#c9d0d9]/70 uppercase tracking-[0.08em]">Message</label>
                        <textarea name="message" rows={4} required disabled={isSendingContact} placeholder="Hey Aditya, I'd love to chat about..." className="lg-input rounded-[14px] px-3.5 py-2.5 text-[13px] resize-none font-medium disabled:opacity-50" />
                      </div>
                      <button type="submit" disabled={isSendingContact} className="lg-btn-accent font-semibold text-[13px] py-3 px-4 rounded-full disabled:opacity-50 disabled:cursor-not-allowed w-full cursor-pointer mt-1 select-none">
                        {isSendingContact ? 'Sending...' : 'Send Message'}
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center text-center gap-3 py-10">
                    <CheckCircle className="w-11 h-11 text-[#c6eedf]" />
                    <h3 className="text-lg font-semibold text-[#f5f6f8]">Message Sent</h3>
                    <p className="text-[#c9d0d9]/75 text-sm max-w-xs leading-relaxed">Thank you. Your message was received successfully. Aditya will get back to you shortly.</p>
                    <button
                      onClick={() => setContactSuccess(false)}
                      className="lg-inner mt-3 text-[#e6eaf0] font-medium text-[12px] px-5 py-2 rounded-full hover:bg-white/[0.1] cursor-pointer transition"
                    >
                      Send another message
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {win.id.startsWith('project-detail-') && (
            <ProjectDetail id={win.id.replace('project-detail-', '')} />
          )}

        </Window>
      ))}





      {/* Dock component launcher shelf */}
      <Dock
        activeWindows={windows}
        onOpenWindow={openWindow}
      />

      {/* Spotlight search modal overlay */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onLaunch={handleLaunchItem}
      />

      {/* Custom OS Right-Click Context Menu */}
      <DesktopContextMenu menu={contextMenu} onClose={() => setContextMenu(null)} />

      {/* File / App Properties Modal */}
      <PropertiesModal
        item={propertiesItem}
        onClose={() => setPropertiesItem(null)}
        onCopy={copyToClipboard}
      />

      {/* Global Toast Alerts */}
      {toast && (
        <div className="lg-glass fixed top-16 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-xs font-medium text-[#f5f6f8] z-[9999999]">
          {toast}
        </div>
      )}

    </div>
  );
}
