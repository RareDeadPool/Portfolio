'use client';

import React from 'react';
import { Folder, ChevronRight, Terminal, GitBranch } from 'lucide-react';
import { PROJECTS_DATA } from '../data/projectsData';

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

export default function ProjectsFolder({ onOpenProject }) {
  const projects = Object.values(PROJECTS_DATA);

  return (
    <div className="flex h-full select-none">
      {/* 1. Sidebar */}
      <div className="w-[170px] bg-white/[0.02] border-r border-white/[0.08] p-4 flex flex-col gap-1.5 flex-shrink-0">
        <span className="text-[10px] font-semibold text-[#c9d0d9]/60 tracking-[0.12em] uppercase mb-1.5 px-2">
          Locations
        </span>
        <div className="lg-inner flex items-center gap-2 px-2.5 py-1.5 rounded-[12px] text-[13px] text-[#f5f6f8] font-medium">
          <Folder className="w-3.5 h-3.5 text-[#b9d4ec]" />
          Desktop
        </div>
        <a 
          href="https://github.com/RareDeadPool" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-[12px] text-[13px] text-[#c9d0d9]/75 hover:bg-white/[0.05] hover:text-white transition-colors duration-150"
        >
          <Github className="w-3.5 h-3.5" />
          GitHub
        </a>
        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-[12px] text-[13px] text-[#c9d0d9]/75 hover:bg-white/[0.05] hover:text-white transition-colors duration-150 cursor-pointer">
          <GitBranch className="w-3.5 h-3.5" />
          Branches
        </div>
      </div>

      {/* 2. Main Content Grid */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="h-10 border-b border-white/[0.08] px-4 flex items-center text-[12px] text-[#c9d0d9]/70 bg-white/[0.015] select-text flex-shrink-0">
          <span className="flex items-center gap-1">
            Projects <ChevronRight className="w-3 h-3" /> Desktop
          </span>
        </div>
        
        <div className="flex-1 p-5 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-4 content-start">
          {projects.map(proj => (
            <div
              key={proj.id}
              onClick={() => onOpenProject(proj.id)}
              className="lg-card lg-card-hover flex flex-col items-center justify-center p-4 rounded-[20px] cursor-pointer group text-center"
            >
              <div className="w-12 h-10 mb-2 relative flex items-center justify-center">
                <Folder 
                  className="w-10 h-10 transition-transform duration-200 group-hover:scale-105"
                  style={{ color: proj.accentHex, fill: `${proj.accentHex}1A` }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[12.5px] font-semibold text-[#f5f6f8]">
                  {proj.title}
                </span>
                <span className="text-[10.5px] text-[#c9d0d9]/65 mt-0.5 line-clamp-1">
                  {proj.subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
