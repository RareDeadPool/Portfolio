'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Share2,
  Download,
  User,
  FileText,
  Briefcase,
  GraduationCap,
  Cpu,
  Trophy,
  Play,
  Folder,
  Building2,
  Globe,
  Mic,
  Code2,
  Terminal,
  Mail,
} from 'lucide-react';

const SIDEBAR_GROUPS = [
  {
    label: 'Favorites',
    items: [
      { id: 'about', label: 'About', icon: User },
      { id: 'resume', label: 'Resume', icon: FileText },
      { id: 'experience', label: 'Experience', icon: Briefcase },
      { id: 'education', label: 'Education', icon: GraduationCap },
      { id: 'skills', label: 'Skills', icon: Cpu },
      { id: 'achievements', label: 'Achievements', icon: Trophy },
      { id: 'playground', label: 'Playground', icon: Play },
    ],
  },
  {
    label: 'Projects',
    items: [
      { id: 'cityscan', label: 'CityScan', icon: Building2 },
      { id: 'kalpak', label: 'Kalpak Insulation', icon: Globe },
      { id: 'edith', label: 'E.D.I.T.H', icon: Mic },
      { id: 'shivner', label: 'Shivner NGO', icon: Code2 },
      { id: 'projects', label: 'Other Projects', icon: Folder },
    ],
  },
  {
    label: 'System',
    items: [
      { id: 'terminal', label: 'Terminal', icon: Terminal },
      { id: 'contact', label: 'Contact', icon: Mail },
    ],
  },
];

export default function Window({
  id,
  title,
  isOpen,
  isActive,
  isMinimized,
  onClose,
  onMinimize,
  onFocus,
  onNavigate,
  onSearch,
  onShare,
  onDownloadResume,
  zIndex,
  children,
}) {
  if (!isOpen || isMinimized) return null;

  return (
    <motion.div
      initial={{ scale: 0.97, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.97, opacity: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      style={{ zIndex }}
      onPointerDown={onFocus}
      className={`lg-window fixed inset-3 md:inset-6 rounded-[26px] overflow-hidden flex transition-opacity duration-200 ${
        isActive ? 'opacity-100' : 'opacity-95'
      }`}
    >
      {/* Floating Inset macOS-style Sidebar */}
      <aside className="lg-sidebar hidden md:flex flex-col w-[212px] flex-shrink-0 m-2.5 mr-0 rounded-[18px] p-2.5 select-none">
        {/* Traffic light controls inside floating sidebar */}
        <div className="flex items-center gap-2 px-2 pt-1.5 pb-3 flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-3 h-3 rounded-full bg-[#ff5f57] border border-black/20 hover:brightness-110 transition cursor-pointer"
            title="Close"
            aria-label="Close window"
          />
          <button
            type="button"
            onClick={onMinimize}
            className="w-3 h-3 rounded-full bg-[#febc2e] border border-black/20 hover:brightness-110 transition cursor-pointer"
            title="Minimize"
            aria-label="Minimize window"
          />
          <div className="w-3 h-3 rounded-full bg-[#28c840] border border-black/20 opacity-45" />
        </div>

        {/* Grouped Navigation Items */}
        <nav className="flex-1 overflow-y-auto flex flex-col gap-0.5 pr-0.5">
          {SIDEBAR_GROUPS.map((group, gIdx) => (
            <div key={group.label} className={gIdx > 0 ? 'mt-3' : ''}>
              <div className="text-[11px] font-semibold text-[#8e8e93] px-2.5 pb-1">
                {group.label}
              </div>
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => (onNavigate ? onNavigate(item.id) : null)}
                      className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-[9px] text-[12.5px] text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-white/[0.12] text-white font-medium'
                          : 'text-[#d1d1d6] hover:bg-white/[0.06] hover:text-white font-normal'
                      }`}
                    >
                      <Icon
                        className={`w-[15px] h-[15px] flex-shrink-0 ${
                          active ? 'text-[#0a84ff]' : 'text-[#98989d]'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#1c1c1e]">
        {/* Floating Pill Toolbar */}
        <div
          className="h-[54px] px-3.5 md:px-5 flex items-center justify-between gap-3 flex-shrink-0 select-none"
          onPointerDown={onFocus}
        >
          {/* Left: Mobile traffic lights + Back/Forward capsule + Title */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex md:hidden items-center gap-1.5 flex-shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="w-3 h-3 rounded-full bg-[#ff5f57] cursor-pointer"
                title="Close"
                aria-label="Close window"
              />
              <button
                type="button"
                onClick={onMinimize}
                className="w-3 h-3 rounded-full bg-[#febc2e] cursor-pointer"
                title="Minimize"
                aria-label="Minimize window"
              />
            </div>

            <div className="lg-toolbar-pill flex items-center rounded-full p-0.5 flex-shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#e5e5ea] hover:bg-white/[0.08] transition cursor-pointer"
                title="Back to Desktop"
                aria-label="Back to Desktop"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="w-[1px] h-3.5 bg-white/[0.08]" />
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#636366]"
                aria-hidden="true"
              >
                <ChevronRight className="w-4 h-4" />
              </span>
            </div>

            <h2 className="text-[14.5px] font-semibold text-[#f5f5f7] truncate tracking-[-0.01em]">
              {title}
            </h2>
          </div>

          {/* Right: Floating action pill + circular search button */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="lg-toolbar-pill hidden sm:flex items-center rounded-full p-1 gap-0.5">
              {onDownloadResume && (
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="h-7 px-2.5 rounded-full flex items-center gap-1.5 text-[11.5px] font-medium text-[#e5e5ea] hover:bg-white/[0.08] transition cursor-pointer"
                  title="Download CV"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden lg:inline">CV</span>
                </button>
              )}
              {onShare && (
                <button
                  type="button"
                  onClick={onShare}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#e5e5ea] hover:bg-white/[0.08] transition cursor-pointer"
                  title="Share Portfolio Link"
                  aria-label="Share Portfolio Link"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="h-7 px-3 rounded-full flex items-center text-[11.5px] font-medium text-[#e5e5ea] hover:bg-white/[0.08] transition cursor-pointer"
              >
                Desktop
              </button>
            </div>

            {onSearch && (
              <button
                type="button"
                onClick={onSearch}
                className="lg-toolbar-pill w-9 h-9 rounded-full flex items-center justify-center text-[#e5e5ea] hover:bg-white/[0.1] transition cursor-pointer"
                title="Search (⌘K)"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Application Body */}
        <div className="flex-1 overflow-y-auto relative bg-[#1c1c1e] text-[#e5e5ea] select-text">
          <div className="min-h-full w-full">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
