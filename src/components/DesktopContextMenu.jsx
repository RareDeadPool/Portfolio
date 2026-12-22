'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, Check } from 'lucide-react';

export default function DesktopContextMenu({ menu, onClose }) {
  const ref = useRef(null);
  const [openSubIndex, setOpenSubIndex] = useState(null);

  useEffect(() => {
    if (!menu) return;

    const handleClose = (e) => {
      if (ref.current && ref.current.contains(e.target)) return;
      onClose();
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('pointerdown', handleClose);
    window.addEventListener('keydown', handleKey);
    window.addEventListener('blur', onClose);
    return () => {
      window.removeEventListener('pointerdown', handleClose);
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('blur', onClose);
    };
  }, [menu, onClose]);

  if (!menu) return null;

  const menuW = 224;
  const approxH = Math.min(400, menu.items.length * 32 + 16);
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  const left = menu.x + menuW > vw - 12 ? Math.max(12, vw - menuW - 12) : Math.max(12, menu.x);
  const top = menu.y + approxH > vh - 12 ? Math.max(12, vh - approxH - 12) : Math.max(12, menu.y);
  const flipSubLeft = left + menuW + 190 > vw - 12;

  return (
    <div
      ref={ref}
      role="menu"
      onContextMenu={(e) => e.preventDefault()}
      style={{ left, top, width: menuW }}
      className="lg-modal fixed z-[1000000] rounded-[16px] p-1.5 select-none text-[12.5px] text-[#e5e5ea]"
    >
      {menu.items.map((item, idx) => {
        if (item.type === 'divider') {
          return <div key={`div-${idx}`} className="my-1 mx-2 h-px bg-white/[0.09]" />;
        }

        const Icon = item.icon;
        const hasSub = Array.isArray(item.submenu) && item.submenu.length > 0;

        return (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => setOpenSubIndex(hasSub ? idx : null)}
          >
            <button
              type="button"
              disabled={item.disabled}
              onClick={() => {
                if (item.disabled) return;
                if (hasSub) {
                  setOpenSubIndex(openSubIndex === idx ? null : idx);
                  return;
                }
                onClose();
                item.onClick?.();
              }}
              className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-1.5 rounded-[10px] text-left transition-colors ${
                item.disabled
                  ? 'opacity-40 cursor-not-allowed'
                  : item.danger
                  ? 'text-[#ff7b72] hover:bg-[#ff5f57]/20 hover:text-[#ff9c95] cursor-pointer'
                  : 'hover:bg-[#0a84ff] hover:text-white cursor-pointer'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                {Icon ? (
                  <Icon className="w-3.5 h-3.5 flex-shrink-0 opacity-85" />
                ) : (
                  <span className="w-3.5 h-3.5 flex-shrink-0" />
                )}
                <span className="truncate font-medium">{item.label}</span>
              </span>

              {hasSub ? (
                <ChevronRight className="w-3.5 h-3.5 opacity-65 flex-shrink-0" />
              ) : item.shortcut ? (
                <span className="text-[10px] opacity-55 font-mono flex-shrink-0">{item.shortcut}</span>
              ) : item.checked ? (
                <Check className="w-3.5 h-3.5 flex-shrink-0" />
              ) : null}
            </button>

            {hasSub && openSubIndex === idx && (
              <div
                style={{ width: 196 }}
                className={`lg-modal absolute top-[-6px] ${
                  flipSubLeft ? 'right-full mr-1' : 'left-full ml-1'
                } rounded-[15px] p-1.5 z-10`}
              >
                {item.submenu.map((sub, sIdx) => {
                  if (sub.type === 'divider') {
                    return <div key={`sdiv-${sIdx}`} className="my-1 mx-2 h-px bg-white/[0.09]" />;
                  }
                  const SubIcon = sub.icon;
                  return (
                    <button
                      key={sub.label}
                      type="button"
                      disabled={sub.disabled}
                      onClick={() => {
                        if (sub.disabled) return;
                        onClose();
                        sub.onClick?.();
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[9px] text-left transition-colors ${
                        sub.disabled
                          ? 'opacity-40 cursor-not-allowed'
                          : 'hover:bg-[#0a84ff] hover:text-white cursor-pointer'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        {SubIcon ? (
                          <SubIcon className="w-3.5 h-3.5 flex-shrink-0 opacity-85" />
                        ) : (
                          <span className="w-3.5 h-3.5 flex-shrink-0" />
                        )}
                        <span className="truncate font-medium">{sub.label}</span>
                      </span>
                      {sub.checked && <Check className="w-3.5 h-3.5 flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
