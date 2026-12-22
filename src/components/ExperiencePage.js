'use client';

import React from 'react';
import { Briefcase, Calendar, Users, CheckCircle2, Smartphone } from 'lucide-react';

export default function ExperiencePage() {
  const techChips = [
    'Flutter',
    'Firebase',
    'Firebase Realtime Database',
    'Email Verification',
    'Web Content Creation',
    'Data Collection',
  ];

  const internshipBullets = [
    'Contributed to a Fitness Application built with Flutter and Firebase as part of mobile application development work.',
    'Implemented email verification and worked with Firebase Realtime Database.',
    'Supported web content creation and data collection tasks.',
  ];

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto flex flex-col gap-7 font-sans select-text text-[#d5dbe3]">
      <div className="flex flex-col gap-1.5 select-none text-left">
        <h1 className="text-2xl font-semibold text-[#f5f6f8] tracking-tight">Experience & Leadership</h1>
        <p className="text-[13px] text-[#c9d0d9]/75">Work experience, mobile application development, and campus leadership.</p>
      </div>

      {/* Work Experience Card */}
      <div className="lg-card rounded-[26px] p-6 md:p-8 flex flex-col gap-5 text-left">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-white/[0.08] pb-4 select-none">
          <div className="flex items-center gap-4">
            <div className="lg-tile-blue w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#f5f6f8]">Summer Intern</h3>
              <span className="text-[13px] text-[#7db8ff] font-medium block">
                Jinshaashan Info LLP
              </span>
            </div>
          </div>
          <span className="lg-inner flex items-center gap-1.5 text-[11px] font-mono text-[#d5dbe3] px-3 py-1.5 rounded-full w-max flex-shrink-0">
            <Calendar className="w-3.5 h-3.5" />
            May 2024 – Jun 2024
          </span>
        </div>

        <ul className="space-y-2.5 list-disc pl-5 text-[#d7dde5]/85 text-[13.5px] leading-relaxed marker:text-[#7db8ff]">
          {internshipBullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        <div className="flex flex-col gap-2.5 pt-1">
          <span className="text-[10px] text-[#c9d0d9]/60 font-semibold uppercase tracking-[0.12em] select-none">
            Technologies & Areas
          </span>
          <div className="flex flex-wrap gap-2 select-none justify-start">
            {techChips.map((chip) => (
              <span
                key={chip}
                className="lg-chip px-3 py-1 rounded-full text-[11px] font-medium"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Associated Project */}
      <div className="flex flex-col gap-3.5 text-left">
        <h3 className="text-[11px] font-semibold text-[#c9d0d9]/65 uppercase tracking-[0.14em] select-none">
          Associated Application Build
        </h3>

        <div className="lg-card lg-card-hover rounded-[24px] p-6 flex flex-col gap-3.5">
          <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3.5 select-none">
            <span className="lg-tile-peach w-9 h-9 rounded-[11px] flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4" />
            </span>
            <div>
              <h4 className="text-[15px] font-semibold text-[#f5f6f8]">Fitness Application</h4>
              <span className="text-[11px] text-[#a1a1aa]">Flutter · Firebase Realtime Database</span>
            </div>
          </div>
          <p className="text-[13px] text-[#c9d0d9]/80 leading-relaxed font-normal">
            Contributed to mobile application development for a Fitness Application built with Flutter and Firebase, implementing email verification and working with Firebase Realtime Database.
          </p>
          <div className="flex items-center gap-2 text-[11.5px] text-[#c6eedf] font-medium select-none">
            <CheckCircle2 className="w-4 h-4" />
            <span>Also listed under Other Projects</span>
          </div>
        </div>
      </div>

      {/* Leadership Experience */}
      <div className="flex flex-col gap-3.5 text-left">
        <h3 className="text-[11px] font-semibold text-[#c9d0d9]/65 uppercase tracking-[0.14em] select-none">
          Leadership Experience
        </h3>

        <div className="lg-card lg-card-hover rounded-[24px] p-6 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-white/[0.08] pb-4 select-none">
            <div className="flex items-center gap-3.5">
              <span className="lg-tile-blue w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0">
                <Users className="w-4.5 h-4.5" />
              </span>
              <div>
                <h4 className="text-[15.5px] font-semibold text-[#f5f6f8]">Web Development Core Member</h4>
                <span className="text-[12.5px] text-[#7db8ff] font-medium block">
                  Google Developer Groups (GDG) on Campus · Amity University Mumbai
                </span>
              </div>
            </div>
            <span className="lg-inner flex items-center gap-1.5 text-[11px] font-mono text-[#d5dbe3] px-3 py-1 rounded-full w-max flex-shrink-0">
              <Calendar className="w-3.5 h-3.5" />
              2025 – 2026
            </span>
          </div>

          <p className="text-[13px] text-[#c9d0d9]/80 leading-relaxed font-normal">
            Core member of the web development team of the GDG on Campus chapter at Amity University Mumbai, collaborating with fellow developers on web development activities.
          </p>
        </div>
      </div>
    </div>
  );
}
