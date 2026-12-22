'use client';

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(Draggable);
}

const NOTE_TINTS = {
  peach: { bar: 'bg-[#f3a988]/[0.16]', label: 'text-[#f6c4ae]', dot: 'bg-[#f3a988]' },
  blue: { bar: 'bg-[#7db8ff]/[0.16]', label: 'text-[#a8d1ff]', dot: 'bg-[#7db8ff]' },
  mint: { bar: 'bg-[#2dd4bf]/[0.15]', label: 'text-[#99f6e4]', dot: 'bg-[#2dd4bf]' },
  amber: { bar: 'bg-[#fbbf24]/[0.15]', label: 'text-[#fde68a]', dot: 'bg-[#fbbf24]' },
};

export default function StickyNote({
  note,
  onDelete,
  onUpdateText,
  onUpdateTitle,
  onUpdateColor,
  onFocus,
  onDragEnd,
}) {
  const outerRef = useRef(null);
  const dragInstanceRef = useRef(null);
  const textareaRef = useRef(null);
  const onDragEndRef = useRef(onDragEnd);
  const onFocusRef = useRef(onFocus);

  useEffect(() => {
    onDragEndRef.current = onDragEnd;
    onFocusRef.current = onFocus;
  });

  useEffect(() => {
    const el = outerRef.current;
    if (typeof window === 'undefined' || !el) return;

    gsap.set(el, { x: note.x ?? 180, y: note.y ?? 140 });

    const [inst] = Draggable.create(el, {
      type: 'x,y',
      trigger: el.querySelector('.note-handle'),
      cancel: 'button, input, textarea',
      edgeResistance: 0.65,
      bounds: '#desktop-canvas',
      allowContextMenu: true,
      onPress() {
        onFocusRef.current?.();
      },
      onDragEnd() {
        onDragEndRef.current?.(this.x, this.y);
      },
    });
    dragInstanceRef.current = inst;

    if (note.autoFocus && textareaRef.current) {
      setTimeout(() => textareaRef.current?.focus(), 60);
    }

    return () => {
      dragInstanceRef.current?.kill();
      dragInstanceRef.current = null;
    };
    // Only initialize GSAP Draggable once per note mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [note.id]);

  const tint = NOTE_TINTS[note.color] || NOTE_TINTS.peach;

  return (
    <div
      ref={outerRef}
      onPointerDown={() => onFocus?.()}
      className="fixed left-0 top-0 pointer-events-auto"
      style={{ zIndex: note.zIndex ?? 40 }}
    >
      <motion.div
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.88, opacity: 0 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="lg-glass w-60 h-60 p-4 rounded-[22px] flex flex-col"
      >
        {/* Drag handle bar */}
        <div
          className={`note-handle h-9 -mx-4 -mt-4 mb-2.5 flex items-center justify-between gap-2 px-3.5 cursor-grab active:cursor-grabbing select-none rounded-t-[22px] border-b border-white/[0.08] ${tint.bar}`}
        >
          <input
            type="text"
            value={note.title ?? 'Note'}
            onChange={(e) => onUpdateTitle?.(e.target.value)}
            aria-label="Note title"
            placeholder="Note"
            className={`w-24 bg-transparent border-none outline-none text-[10px] font-semibold tracking-[0.08em] uppercase ${tint.label} placeholder:opacity-50 select-text`}
          />

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <div className="flex items-center gap-1">
              {Object.keys(NOTE_TINTS).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => onUpdateColor?.(key)}
                  aria-label={`Set note color ${key}`}
                  className={`w-2.5 h-2.5 rounded-full ${NOTE_TINTS[key].dot} transition-transform cursor-pointer ${
                    (note.color || 'peach') === key
                      ? 'scale-125 ring-1 ring-white/80'
                      : 'opacity-50 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={onDelete}
              aria-label="Delete note"
              className="ml-1 text-[16px] font-medium text-[#d5dce4]/75 hover:text-white cursor-pointer leading-none"
            >
              ×
            </button>
          </div>
        </div>

        <textarea
          ref={textareaRef}
          value={note.text}
          onChange={(e) => onUpdateText?.(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none resize-none font-sans text-[12.5px] leading-relaxed text-[#e8ecf2] placeholder:text-[#c9d0d9]/40 focus:ring-0 p-0 font-normal select-text"
          placeholder="Type your note here..."
        />
      </motion.div>
    </div>
  );
}
