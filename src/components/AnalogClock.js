'use client';

import React, { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';

export default function AnalogClock() {
  const [secDeg, setSecDeg] = useState(0);
  const [minDeg, setMinDeg] = useState(0);
  const [hrDeg, setHrDeg] = useState(0);
  const [dateStr, setDateStr] = useState('');
  const [timeStr, setTimeStr] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    let animId;

    const updateClock = () => {
      const d = new Date();
      const ms = d.getMilliseconds();
      const s = d.getSeconds() + ms / 1000;
      const m = d.getMinutes() + s / 60;
      const h = (d.getHours() % 12) + m / 60;

      setSecDeg((s / 60) * 360);
      setMinDeg((m / 60) * 360);
      setHrDeg((h / 12) * 360);

      // Time zone string
      let hh = d.getHours();
      const mm = d.getMinutes().toString().padStart(2, '0');
      const ampm = hh >= 12 ? 'PM' : 'AM';
      hh = hh % 12 || 12;
      setTimeStr(`${hh}:${mm} ${ampm} IST`);

      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      setDateStr(`${days[d.getDay()]} | ${d.getDate()} ${months[d.getMonth()]}`);

      animId = requestAnimationFrame(updateClock);
    };

    updateClock();
    return () => cancelAnimationFrame(animId);
  }, []);

  if (!isMounted) {
    return (
      <div className="lg-glass flex items-center justify-between p-4 w-full h-[104px] select-none rounded-[24px]">
        <div className="w-[70px] h-[70px] flex items-center justify-center flex-shrink-0">
          <div className="w-[70px] h-[70px] rounded-full border border-white/10 bg-white/[0.04]" />
        </div>
      </div>
    );
  }

  // Polar to Cartesian conversion helper for ticks
  const polarToCartesian = (angle, radius) => {
    const radians = ((angle - 90) * Math.PI) / 180;
    return {
      x: 50 + Math.cos(radians) * radius,
      y: 50 + Math.sin(radians) * radius,
    };
  };

  const tickOuterRadius = 46;
  const tickInnerMajorRadius = 42.2;
  const tickInnerMinorRadius = 44.0;

  return (
    <div className="lg-glass rounded-[24px] p-4 flex items-center justify-between w-full select-none">
      <div className="flex items-center gap-4 w-full">
        
        {/* Minimal Dark Dial */}
        <div className="relative w-[70px] h-[70px] flex-shrink-0">
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible block">
            <defs>
              <linearGradient id="dm-dial-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(147, 184, 217, 0.72)" />
                <stop offset="55%" stopColor="rgba(255, 255, 255, 0.14)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.06)" />
              </linearGradient>
            </defs>
            {/* Smooth Matte Dial Face */}
            <circle cx="50" cy="50" r="48" fill="rgba(14, 15, 19, 0.72)" />
            <circle cx="50" cy="50" r="48" fill="none" stroke="url(#dm-dial-ring)" strokeWidth="2" />

            {/* Minor & Major Ticks */}
            {Array.from({ length: 60 }).map((_, index) => {
              const angle = index * 6;
              const isMajor = index % 5 === 0;
              const outer = polarToCartesian(angle, tickOuterRadius);
              const inner = polarToCartesian(angle, isMajor ? tickInnerMajorRadius : tickInnerMinorRadius);
              return (
                <line
                  key={index}
                  x1={outer.x}
                  y1={outer.y}
                  x2={inner.x}
                  y2={inner.y}
                  stroke={isMajor ? "rgba(240, 243, 247, 0.65)" : "rgba(240, 243, 247, 0.18)"}
                  strokeWidth={isMajor ? 0.9 : 0.35}
                  strokeLinecap="round"
                />
              );
            })}

            {/* Hour Numbers: 12, 3, 6, 9 for a cleaner minimal dial */}
            {[12, 3, 6, 9].map((numeral) => {
              const angle = numeral === 12 ? 0 : numeral * 30;
              const point = polarToCartesian(angle, 33);
              return (
                <text
                  key={numeral}
                  x={point.x}
                  y={point.y + 0.5}
                  fill="rgba(242, 244, 248, 0.88)"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="9"
                  fontWeight="600"
                  fontFamily="var(--font-geist-sans), Inter, system-ui, sans-serif"
                >
                  {numeral}
                </text>
              );
            })}

            {/* Hour Hand */}
            <g transform={`rotate(${hrDeg} 50 50)`}>
              <line x1="50" y1="51.5" x2="50" y2="28" stroke="#f5f6f8" strokeWidth="2.8" strokeLinecap="round" />
            </g>

            {/* Minute Hand */}
            <g transform={`rotate(${minDeg} 50 50)`}>
              <line x1="50" y1="52" x2="50" y2="18.5" stroke="rgba(242, 244, 248, 0.92)" strokeWidth="1.8" strokeLinecap="round" />
            </g>

            {/* Soft Peach Second Hand */}
            <g transform={`rotate(${secDeg} 50 50)`}>
              <line x1="50" y1="54.5" x2="50" y2="14.5" stroke="#f3a988" strokeWidth="1" strokeLinecap="round" />
            </g>

            {/* Center Axis Pin */}
            <circle cx="50" cy="50" r="2.7" fill="#f5f6f8" />
            <circle cx="50" cy="50" r="0.95" fill="#121316" />
          </svg>
        </div>

        {/* Location & Time Info */}
        <div className="flex flex-col text-left gap-1 flex-1">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#b9d4ec] leading-none">
            <MapPin className="w-3 h-3" />
            <span>Mumbai, India</span>
          </div>
          <span className="font-sans text-[12px] font-medium text-[#cfd4dc]/75 leading-none mt-0.5">
            {dateStr || "Saturday, 24 May"}
          </span>
          <span className="font-sans text-[20px] font-semibold text-[#f5f6f8] tracking-tight mt-0.5 leading-none tabular-nums">
            {timeStr || "10:30 PM IST"}
          </span>
        </div>

      </div>
    </div>
  );
}
