'use client';

import React, { useEffect, useState } from 'react';
import { Trophy, Award, Users, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ACHIEVEMENTS = [
  {
    title: 'Winner — Industrial Hackathon',
    subtitle: 'Vidyalankar Polytechnic',
    badge: 'AY 2024–2025',
    desc: 'Winner of the Industrial Hackathon at Vidyalankar Polytechnic during Academic Year 2024–2025 (Team Power Coders — Secure Cyber Future).',
    icon: Trophy,
    tileClass: 'lg-tile-peach',
    tags: ['Hackathon Winner', 'Vidyalankar Polytechnic', '2024–2025'],
    photos: [
      {
        src: '/achievements/hackathon-2025-team.jpg',
        caption: 'Industrial Hackathon 2024–25 — Winners on stage with certificates',
      },
      {
        src: '/achievements/hackathon-2025-cert.jpg',
        caption: 'VP Industry Hackathon 2025 — Certificate of Achievement & Winner Medal',
      },
    ],
  },
  {
    title: 'Winner — Industrial Hackathon',
    subtitle: 'Vidyalankar Polytechnic',
    badge: 'AY 2023–2024',
    desc: 'Winner of the Vidyalankar Polytechnic Industry Hackathon 2024 (Academic Year 2023–2024).',
    icon: Award,
    tileClass: 'lg-tile-neutral',
    tags: ['Hackathon Winner', 'Vidyalankar Polytechnic', '2023–2024'],
    photos: [
      {
        src: '/achievements/hackathon-2024-team.jpg',
        caption: 'Industry Hackathon 2023–24 — Team with gold winner medals',
      },
      {
        src: '/achievements/hackathon-2024-medal.jpg',
        caption: 'VP Industry Hackathon 2024 — Gold Winner Medal',
      },
    ],
  },
  {
    title: 'Web Development Core Member',
    subtitle: 'Google Developer Groups (GDG) on Campus · Amity University Mumbai',
    badge: '2025 – 2026',
    desc: 'Core member of the web development team of the GDG on Campus chapter at Amity University Mumbai, collaborating with fellow developers on web development activities.',
    icon: Users,
    tileClass: 'lg-tile-blue',
    tags: ['Leadership', 'GDG on Campus', 'Web Development'],
    photos: [
      {
        src: '/achievements/gdg-core.jpg',
        caption: 'GDG on Campus — Web Development Core Member at Amity University Mumbai',
      },
    ],
  },
];

const ALL_PHOTOS = ACHIEVEMENTS.flatMap((a) =>
  a.photos.map((p) => ({ ...p, group: `${a.title} (${a.badge})` }))
);

export default function AchievementsPage() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % ALL_PHOTOS.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const openPhoto = (src) => {
    const idx = ALL_PHOTOS.findIndex((p) => p.src === src);
    if (idx !== -1) setLightboxIdx(idx);
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto flex flex-col gap-5 font-sans select-text text-[#d5dbe3] pb-16">
      <div className="flex flex-col gap-1 select-none text-left">
        <h1 className="text-xl md:text-2xl font-semibold text-[#f5f6f8] tracking-tight">Achievements & Leadership</h1>
        <p className="text-[12.5px] text-[#c9d0d9]/75">
          Hackathon wins at Vidyalankar Polytechnic and GDG on Campus leadership at Amity University Mumbai. Click any photo to enlarge.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {ACHIEVEMENTS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.title}-${item.badge}`}
              className="lg-card lg-card-hover rounded-[24px] p-5 flex flex-col justify-between text-left gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 select-none">
                  <div className={`${item.tileClass} w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0`}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <span className="lg-inner text-[10px] font-medium font-mono text-[#e4eaf0] px-2.5 py-1 rounded-full select-none whitespace-nowrap">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-[15px] font-semibold text-[#f5f6f8] leading-snug mt-4">
                  {item.title}
                </h3>
                <span className="text-[10.5px] text-[#7db8ff] font-medium mt-1 block uppercase tracking-[0.06em] font-mono select-none">
                  {item.subtitle}
                </span>

                <p className="text-[12.5px] text-[#c9d0d9]/78 leading-relaxed font-normal mt-3">
                  {item.desc}
                </p>

                {/* Related Photos */}
                <div className="mt-4 flex flex-col gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.1em] font-mono text-[#a1a1aa]">
                    <ImageIcon className="w-3 h-3" /> Photos ({item.photos.length})
                  </span>
                  <div className={`grid gap-2 ${item.photos.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                    {item.photos.map((photo) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => openPhoto(photo.src)}
                        className="relative aspect-[4/3] rounded-[12px] overflow-hidden border border-white/[0.1] bg-black/40 group cursor-zoom-in"
                      >
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-[10px] font-medium text-white bg-black/65 px-2.5 py-0.5 rounded-full">
                            View
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 select-none">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="lg-chip text-[10px] font-medium px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 bg-black/92 backdrop-blur-md z-[1000005] flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo viewer"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {ALL_PHOTOS.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length);
                  }}
                  aria-label="Previous photo"
                  className="absolute left-4 sm:left-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx + 1) % ALL_PHOTOS.length);
                  }}
                  aria-label="Next photo"
                  className="absolute right-4 sm:right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div
              className="max-w-4xl w-full flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={ALL_PHOTOS[lightboxIdx].src}
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.18 }}
                src={ALL_PHOTOS[lightboxIdx].src}
                alt={ALL_PHOTOS[lightboxIdx].caption}
                className="max-h-[76vh] max-w-full rounded-[18px] object-contain border border-white/10 shadow-2xl"
              />
              <div className="text-center">
                <p className="text-[13px] text-[#f5f6f8] font-medium">{ALL_PHOTOS[lightboxIdx].caption}</p>
                <p className="text-[11px] text-[#a1a1aa] font-mono mt-0.5">
                  {ALL_PHOTOS[lightboxIdx].group} · {lightboxIdx + 1} / {ALL_PHOTOS.length}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
