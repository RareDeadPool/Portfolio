'use client';

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable);
}

// Education artwork (Papirus icon theme, GPL-3.0).
const CAP = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgdmVyc2lvbj0iMS4xIj4KIDxwYXRoIHN0eWxlPSJvcGFjaXR5OjAuMiIgZD0iTSAxMiwyNy4yMDAxMDcgSCA1MiBWIDQyLjYwMDAzOCBDIDUyLDQyLjYwMDAzOCA0OS4xNDI4NTgsNTEgMzIsNTEgMTQuODU3MTQzLDUxIDEyLDQyLjYwMDAzOCAxMiw0Mi42MDAwMzggWiIvPgogPHBhdGggc3R5bGU9ImZpbGw6IzRkNGQ0ZCIgZD0iTSAxMiwyNi4yMDAxMDcgSCA1MiBWIDQxLjYwMDAzOCBDIDUyLDQxLjYwMDAzOCA0OS4xNDI4NTgsNTAgMzIsNTAgMTQuODU3MTQzLDUwIDEyLDQxLjYwMDAzOCAxMiw0MS42MDAwMzggWiIvPgogPHBhdGggc3R5bGU9Im9wYWNpdHk6MC4yIiBkPSJtIDMxLjM0MTM4LDEyLjAxODY3MiBhIDUuODkwOTI2LDIuOTQ1NDg0IDAgMCAwIC0zLjUwNDcxNiwwLjg0MjE3MyBMIDUuNzIyMTYzNywyMy45MTk3OTcgYSA1Ljg5MDkyNiwyLjk0NTQ4NCAwIDAgMCAwLDQuMTYyMjg5IEwgMjcuODM2NjY0LDM5LjEzODMzNCBhIDUuODkwOTI2LDIuOTQ1NDg0IDAgMCAwIDguMzI2Njc3LDAgTCA1OC4yNzc4MzksMjguMDgyMDg2IGEgNS44OTA5MjYsMi45NDU0ODQgMCAwIDAgMCwtNC4xNjIyODkgTCAzNi4xNjMzNDEsMTIuODYwODQ1IEEgNS44OTA5MjYsMi45NDU0ODQgMCAwIDAgMzEuMzQxMzgsMTIuMDE4NjcyIFoiLz4KIDxwYXRoIHN0eWxlPSJmaWxsOiM2NjY2NjYiIGQ9Im0gMzEuMzQxMzgsMTEuMDE4NjcyIGEgNS44OTA5MjYsMi45NDU0ODQgMCAwIDAgLTMuNTA0NzE2LDAuODQyMTczIEwgNS43MjIxNjM3LDIyLjkxOTc5NyBhIDUuODkwOTI2LDIuOTQ1NDg0IDAgMCAwIDAsNC4xNjIyODkgTCAyNy44MzY2NjQsMzguMTM4MzM0IGEgNS44OTA5MjYsMi45NDU0ODQgMCAwIDAgOC4zMjY2NzcsMCBMIDU4LjI3NzgzOSwyNy4wODIwODYgYSA1Ljg5MDkyNiwyLjk0NTQ4NCAwIDAgMCAwLC00LjE2MjI4OSBMIDM2LjE2MzM0MSwxMS44NjA4NDUgQSA1Ljg5MDkyNiwyLjk0NTQ4NCAwIDAgMCAzMS4zNDEzOCwxMS4wMTg2NzIgWiIvPgogPHBhdGggc3R5bGU9Im9wYWNpdHk6MC4yIiBkPSJNIDMyLjI3MTQ4NCwyMy4wMTc1NzggMTEuNDgyNDIyLDI2LjIyNDYwOSBDIDkuNTE0NTA1MiwyNi4zODg4MjcgOC4xNzk1NTc3LDI3LjU2OTUzOSA3LjYwMTU2MjUsMjguNjQ2NDg0IDcuMDE2MDE4MiwyOS43Mzc0OTYgNywzMC43OTg4MjggNywzMC43OTg4MjggYSAxLjUwMDE1LDEuNTAwMTUgMCAwIDAgMCwwLjAzNzExIHYgOS4yMzgyODEgYSAxLjEyNTM3OTMsMS4xNjY3NzgxIDAgMCAwIC0wLjcyODUxNTYsMC44NjUyMzQgbCAtMi4yNSwxMS42NjYwMTYgQSAxLjEyNTM3OTMsMS4xNjY3NzgxIDAgMCAwIDUuMTI1LDU0IGggNi43NTE5NTMgYSAxLjEyNTM3OTMsMS4xNjY3NzgxIDAgMCAwIDEuMTAzNTE2LC0xLjM5NDUzMSBMIDEwLjcyODUxNiw0MC45Mzk0NTMgQSAxLjEyNTM3OTMsMS4xNjY3NzgxIDAgMCAwIDEwLDQwLjA3NDIxOSBWIDMwLjg3NSBjIDAsMCAwLjAyMDQ1LC0wLjM5Mzc1MiAwLjI0NDE0MSwtMC44MTA1NDcgMC4yMjM2OTMsLTAuNDE2Nzk1IDAuNDQ0OTgyLC0wLjc3ODk3IDEuNTIxNDg0LC0wLjg1MzUxNSBhIDEuNTAwMTUsMS41MDAxNSAwIDAgMCAwLjEyNSwtMC4wMTM2NyBsIDIwLjgzNzg5MSwtMy4yMTQ4NDQgYSAxLjUsMS41IDAgMCAwIDEuMjUzOTA2LC0xLjcxMDkzOCAxLjUsMS41IDAgMCAwIC0xLjcxMDkzOCwtMS4yNTM5MDYgeiIvPgogPHBhdGggc3R5bGU9ImZpbGw6bm9uZTtzdHJva2U6I2ZmYmQyMTtzdHJva2Utd2lkdGg6MztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQiIGQ9Ik0gMzIuNSwyMy41IDExLjY2MTk2LDI2LjcxNDA2MyBDIDguNTc1MDcyOSwyNi45Mjc4MjEgOC41MDAwMzk3LDI5LjgzNjU1OSA4LjUwMDAzOTcsMjkuODM2NTU5IFYgNDEuNzk5OTQ2Ii8+CiA8cGF0aCBzdHlsZT0iZmlsbDojZmY4MDAwIiBkPSJtIDcuMzc1NDY5MywzOC45OTk5NTggYSAxLjEyNTM3OTMsMS4xNjY3NzgxIDAgMCAwIC0xLjEwMzI4OTEsMC45Mzg4IEwgNC4wMjE2NDY3LDUxLjYwNTM3MSBhIDEuMTI1Mzc5MywxLjE2Njc3ODEgMCAwIDAgMS4xMDMyODg4LDEuMzk0NTI0IGggNi43NTE2MDE1IGEgMS4xMjUzNzkzLDEuMTY2Nzc4MSAwIDAgMCAxLjEwMzI4OCwtMS4zOTQ1MjQgTCAxMC43MjkyOTIsMzkuOTM4NzU4IGEgMS4xMjUzNzkzLDEuMTY2Nzc4MSAwIDAgMCAtMS4xMDMyODkzLC0wLjkzODggeiIvPgogPHBhdGggc3R5bGU9ImZpbGw6I2ZmZmZmZjtvcGFjaXR5OjAuMSIgZD0iTSAzMi42NjAxNTYgMTEuMDE3NTc4IEEgNS44OTA5MjYgMi45NDU0ODQgMCAwIDAgMzEuMzQxNzk3IDExLjAxOTUzMSBBIDUuODkwOTI2IDIuOTQ1NDg0IDAgMCAwIDI3LjgzNTkzOCAxMS44NjEzMjggTCA1LjcyMjY1NjIgMjIuOTE5OTIyIEEgNS44OTA5MjYgMi45NDU0ODQgMCAwIDAgNC4xMzI4MTI1IDI1LjUgQSA1Ljg5MDkyNiAyLjk0NTQ4NCAwIDAgMSA1LjcyMjY1NjIgMjMuOTE5OTIyIEwgMjcuODM1OTM4IDEyLjg2MTMyOCBBIDUuODkwOTI2IDIuOTQ1NDg0IDAgMCAxIDMxLjM0MTc5NyAxMi4wMTk1MzEgQSA1Ljg5MDkyNiAyLjk0NTQ4NCAwIDAgMSAzNi4xNjQwNjIgMTIuODYxMzI4IEwgNTguMjc3MzQ0IDIzLjkxOTkyMiBBIDUuODkwOTI2IDIuOTQ1NDg0IDAgMCAxIDU5LjkwODIwMyAyNS41IEEgNS44OTA5MjYgMi45NDU0ODQgMCAwIDAgNTguMjc3MzQ0IDIyLjkxOTkyMiBMIDM2LjE2NDA2MiAxMS44NjEzMjggQSA1Ljg5MDkyNiAyLjk0NTQ4NCAwIDAgMCAzMi42NjAxNTYgMTEuMDE3NTc4IHoiLz4KPC9zdmc+Cg==";

// Free-standing objects (no background tile), lit from above like classic Mac icons.
const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const obj = (art) =>
  "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><defs>
${grad("paper", "#ffffff", "#d9dde5")}${grad("blue", "#6cc0ff", "#1560c9")}${grad("tan", "#c98a4e", "#7a431d")}${grad("gold", "#ffeb9a", "#d18a06")}${grad("red", "#ff6b5e", "#b51f1f")}${grad("steel", "#f4f6f9", "#8d96a5")}${grad("dark", "#5d6370", "#23262d")}
</defs>${art}</svg>`
  );

// Also use these in your dock: import { ART } from "./DesktopIcons"
export const ART = {
  education: CAP,
  about: obj(
    '<g transform="translate(0 2)"><rect x="5" y="11" width="54" height="42" rx="6" fill="#1a569f"/></g><rect x="5" y="11" width="54" height="42" rx="6" fill="#2f86eb"/><path d="M5 22v-5q0-6 6-6h42q6 0 6 6v5z" fill="#1b63bd"/><rect x="26" y="14" width="12" height="4" rx="2" fill="#fff"/><rect x="11" y="27" width="18" height="20" rx="3" fill="#fff"/><circle cx="20" cy="34" r="4.500" fill="#2f86eb"/><path d="M13 47c0-11 14-11 14 0z" fill="#2f86eb"/><path d="M34 30h19M34 37h19M34 44h12" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>'),
  experience: obj(
    '<path d="M20 25v-9q0-8 8-8h8q8 0 8 8v9" fill="none" stroke="#7a431d" stroke-width="5"/><g transform="translate(0 2)"><rect x="7" y="22" width="50" height="35" rx="9" fill="#8a4f22"/></g><rect x="7" y="22" width="50" height="35" rx="9" fill="#c97b3c"/><path d="M7 31q0-9 9-9h32q9 0 9 9v4q-25 15-50 0z" fill="#a85f2a"/><g fill="#7a431d"><rect x="17" y="35" width="6" height="15" rx="2" fill="#7a431d"/><rect x="41" y="35" width="6" height="15" rx="2" fill="#7a431d"/></g><g fill="#ffca28"><rect x="16" y="40" width="8" height="6" rx="1.5" fill="#ffca28"/><rect x="40" y="40" width="8" height="6" rx="1.5" fill="#ffca28"/></g>'),
  skills: obj(
    '<g transform="translate(0 2)"><rect x="5" y="9" width="54" height="46" rx="7" fill="#44279a"/></g><rect x="5" y="9" width="54" height="46" rx="7" fill="#6f4bd8"/><path d="M5 20v-4q0-7 7-7h40q7 0 7 7v4z" fill="#dcd3fb"/><circle cx="12" cy="14.500" r="2.200" fill="#ff5f57"/><circle cx="19" cy="14.500" r="2.200" fill="#febc2e"/><circle cx="26" cy="14.500" r="2.200" fill="#28c840"/><path d="m21 29-9 8.500 9 8.500M43 29l9 8.500-9 8.500" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/><path d="m36 27-8 21" stroke="#ffca28" stroke-width="4.500" stroke-linecap="round"/>'),
  achievements: obj(
    '<path d="M17 10H6c0 14 7 20 16 21M47 10h11c0 14-7 20-16 21" fill="none" stroke="url(#gold)" stroke-width="5"/><path d="M15 5h34v19c0 12-8 20-17 20s-17-8-17-20z" fill="url(#gold)"/><ellipse cx="32" cy="6" rx="17" ry="3" fill="#a66c00"/><path d="M20 11v13q0 9 6 13" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/><path d="M28 43h8l2 9H26z" fill="url(#gold)"/><rect x="17" y="50" width="30" height="11" rx="2" fill="url(#dark)"/><rect x="24" y="53" width="16" height="4" rx="1" fill="url(#gold)"/>'),
  playground: obj(
    '<path d="M32 18c0-10 9-6 9-15" fill="none" stroke="#777e8c" stroke-width="3" stroke-linecap="round"/><path d="M18 17h28c11 0 17 18 17 30 0 13-11 13-17 1-2-3-3-4-6-4H24c-3 0-4 1-6 4C12 60 1 60 1 47c0-12 6-30 17-30z" fill="url(#steel)"/><path d="M18 19h28c7 0 12 7 14 16-5-10-9-13-15-13H19c-6 0-10 3-15 13 2-9 7-16 14-16z" fill="#fff" fill-opacity=".8"/><path d="M18 26v14M11 33h14" stroke="url(#dark)" stroke-width="5" stroke-linecap="round"/><circle cx="44" cy="38" r="4.500" fill="url(#blue)"/><circle cx="51" cy="29" r="4.500" fill="url(#red)"/>'),
  mail: obj(
    '<path d="M4 27 32 7l28 20z" fill="#1350a8"/><rect x="11" y="13" width="42" height="34" rx="3" fill="url(#paper)"/><path d="M19 22h26M19 28h26M19 34h16" stroke="#a9b2c0" stroke-width="2"/><path d="m4 27 28 19 28-19v28q0 4-4 4H8q-4 0-4-4z" fill="url(#blue)"/><path d="m6 57 26-18 26 18" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.500"/>'),
};

const ITEMS = [
  ["about", "About.app"], ["resume", "Resume.pdf"],
  ["education", "Education.app"], ["city", "CityScan.app"],
  ["experience", "Experience.app"], ["kalpak", "Kalpak Web"],
  ["skills", "Skills.app"], ["edith", "E.D.I.T.H"],
  ["achievements", "Achievements.app"], ["ngo", "Shivner NGO"],
  ["playground", "Playground.app"], ["other", "Other Projects"],
];

const GLYPH = {
  city: "M7 28V6h13v22M20 13h6v15M4 28h25M11 11h5M11 16h5M11 21h5",
  kalpak: "M4 8h24v16H4zM4 13h24M9 18h6M19 18h4",
  edith: "M16 5a3 3 0 0 1 3 3v8a3 3 0 0 1-6 0V8a3 3 0 0 1 3-3zM9 15a7 7 0 0 0 14 0M16 22v5M12 27h8",
  ngo: "M11 9l-7 7 7 7M21 9l7 7-7 7",
  other: "M5 11h22v15H5zM12 11V6h8v5",
};

function AppIcon({ id }) {
  return <img className="di-app" src={ART[id]} alt="" draggable="false" />;
}

export function DesktopFileArt({ badge = "TXT", color = "#0a84ff" }) {
  return (
    <svg className="di-app di-pdf" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M14 4h26l12 12v42a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#fdfdfd" />
      <path d="M40 4v10a2 2 0 0 0 2 2h10z" fill="#c9ced6" />
      <path d="M19 24h26M19 30h26M19 36h18" stroke="#c3c8d0" strokeWidth="2" />
      <rect x="18" y="42" width="28" height="13" rx="3" fill={color} />
      <text x="32" y="52" fontSize="9" fontWeight="700" fill="#fff" textAnchor="middle">{badge}</text>
    </svg>
  );
}

export function DesktopFolderArt({ glyphPath, preview, showSheets = true }) {
  return (
    <span className="di-folder" aria-hidden="true">
      <span className="di-back" />
      {showSheets &&
        [0, 1, 2].map((n) => (
          <span key={n} className={`di-sheet di-s${n}`}>
            {n === 2 && preview ? <img src={preview} alt="" draggable="false" /> : <><i /><i /><i /></>}
          </span>
        ))}
      <span className="di-front">
        {glyphPath && (
          <svg viewBox="0 0 32 32"><path d={glyphPath} /></svg>
        )}
      </span>
    </span>
  );
}

// Shared hit-test helper for dragging desktop icons/files into built-in or custom folders
export function findDropFolderTarget(draggedEl, pointerX, pointerY) {
  const candidates = document.querySelectorAll("[data-drop-folder-id]");
  for (const el of candidates) {
    if (el === draggedEl || draggedEl?.contains(el)) continue;
    const rect = el.getBoundingClientRect();
    if (
      pointerX >= rect.left &&
      pointerX <= rect.right &&
      pointerY >= rect.top &&
      pointerY <= rect.bottom
    ) {
      return el;
    }
  }
  return null;
}

export function clearDropHighlights() {
  document.querySelectorAll(".di-drop-target").forEach((el) => {
    el.classList.remove("di-drop-target");
  });
}

function Resume() {
  return <DesktopFileArt badge="PDF" color="#d93025" />;
}

// preview: optional screenshot URL shown on the front sheet
function Folder({ id, preview }) {
  return <DesktopFolderArt glyphPath={GLYPH[id]} preview={preview} showSheets={true} />;
}

const BUILTIN_FOLDER_IDS = new Set(["city", "kalpak", "edith", "ngo", "other"]);

export default function DesktopIcons({
  onOpen,
  onContextMenu,
  onDropIntoFolder,
  previews = {},
  folderCounts = {},
  iconSize = 'medium',
  sortOrder = 'default',
  hiddenIds = [],
  resetKey = 0,
}) {
  const [sel, setSel] = useState(null);
  const gridRef = useRef(null);
  const didDragRef = useRef(false);
  const onDropRef = useRef(onDropIntoFolder);

  useEffect(() => {
    onDropRef.current = onDropIntoFolder;
  });

  const visibleItems = (() => {
    const filtered = ITEMS.filter(([id]) => !hiddenIds.includes(id));
    if (sortOrder === 'name') {
      return [...filtered].sort((a, b) => a[1].localeCompare(b[1]));
    }
    if (sortOrder === 'type') {
      const rank = (id) => (ART[id] ? 0 : id === 'resume' ? 1 : 2);
      return [...filtered].sort((a, b) => rank(a[0]) - rank(b[0]) || a[1].localeCompare(b[1]));
    }
    return filtered;
  })();

  const sizeClass = iconSize === 'small' ? 'di-small' : iconSize === 'large' ? 'di-large' : '';

  useEffect(() => {
    if (sel === null) return;
    const clear = () => setSel(null);
    window.addEventListener("click", clear);
    return () => window.removeEventListener("click", clear);
  }, [sel]);

  // Reset all dragged icon transforms cleanly when resetKey increments
  useEffect(() => {
    if (resetKey === 0) return;
    const grid = gridRef.current;
    if (!grid) return;
    gsap.to(grid.querySelectorAll(".di-item"), {
      x: 0,
      y: 0,
      duration: 0.35,
      ease: "power2.out",
    });
  }, [resetKey]);

  // Enable smooth drag-and-drop for every desktop icon (including dropping into any folder)
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const buttons = grid.querySelectorAll(".di-item");
    if (buttons.length === 0) return;

    const instances = Draggable.create(buttons, {
      type: "x,y",
      edgeResistance: 0.65,
      bounds: "#desktop-canvas",
      dragClickables: true,
      minimumMovement: 6,
      allowContextMenu: true,
      onPress() {
        didDragRef.current = false;
      },
      onDragStart() {
        didDragRef.current = true;
        this.target.style.zIndex = "45";
      },
      onDrag() {
        clearDropHighlights();
        const dropEl = findDropFolderTarget(this.target, this.pointerX, this.pointerY);
        if (dropEl) dropEl.classList.add("di-drop-target");
      },
      onDragEnd() {
        const el = this.target;
        el.style.zIndex = "";
        const dropEl = findDropFolderTarget(el, this.pointerX, this.pointerY);
        clearDropHighlights();

        const draggedId = el.getAttribute("data-drag-id");
        const targetFolderKey = dropEl?.getAttribute("data-drop-folder-id");
        if (draggedId && targetFolderKey && targetFolderKey !== `builtin:${draggedId}`) {
          onDropRef.current?.({ kind: "builtin", id: draggedId }, targetFolderKey);
        }

        setTimeout(() => {
          didDragRef.current = false;
        }, 0);
      },
    });

    return () => {
      instances.forEach((inst) => inst.kill());
    };
  }, [hiddenIds.length, sortOrder]);

  return (
    <div className={`di-desk ${sizeClass}`} onClick={() => setSel(null)}>
      <style>{css}</style>
      <div className="di-grid" ref={gridRef}>
        {visibleItems.map(([id, name]) => {
          const isFolder = BUILTIN_FOLDER_IDS.has(id);
          const count = folderCounts[id] || 0;
          return (
            <button
              key={id}
              type="button"
              data-drag-id={id}
              data-drop-folder-id={isFolder ? `builtin:${id}` : undefined}
              className={`di-item ${sel === id ? "di-sel" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                setSel(id);
                if (didDragRef.current) return;
                if (e.detail === 0 || window.matchMedia("(pointer: coarse)").matches) onOpen?.(id);
              }}
              onDoubleClick={() => {
                if (didDragRef.current) return;
                onOpen?.(id);
              }}
              onContextMenu={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSel(id);
                onContextMenu?.(e, id, name);
              }}
            >
              <span className="di-art">
                {ART[id] ? <AppIcon id={id} /> : id === "resume" ? <Resume /> : <Folder id={id} preview={previews[id]} />}
                {count > 0 && <span className="di-badge">{count}</span>}
              </span>
              <span className="di-label">{name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const css = `
.di-desk{font:600 11px -apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,sans-serif;color:#f2f2f4;user-select:none;overflow:visible}
.di-grid{display:grid;grid-template-columns:repeat(2,108px);row-gap:8px;column-gap:14px;overflow:visible}
.di-item{position:relative;pointer-events:auto;display:flex;flex-direction:column;align-items:center;gap:5px;padding:0;background:none;border:0;color:inherit;font:inherit;cursor:grab;outline:none}
.di-item:active{cursor:grabbing}
.di-item:hover,.di-item:focus-visible{z-index:10}
.di-art{position:relative;width:88px;height:72px;display:flex;align-items:flex-end;justify-content:center;border-radius:12px;transition:transform .16s ease,box-shadow .16s ease,background .16s ease}
.di-badge{position:absolute;top:2px;right:4px;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:#0a84ff;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,0.45);border:1.5px solid rgba(255,255,255,0.28);pointer-events:none;z-index:5}
.di-drop-target .di-art{background:rgba(10,132,255,0.18);box-shadow:0 0 0 2px #5aa7ff;transform:scale(1.06)}
.di-drop-target .di-folder .di-front{transform:perspective(220px) rotateX(-26deg)}
.di-drop-target .di-s2{transform:translateY(-14px)}
.di-app{width:60px;height:60px;margin-bottom:4px;overflow:visible;filter:drop-shadow(0 6px 8px #0009);transition:transform .2s;pointer-events:none}
.di-item:hover .di-app{transform:scale(1.07)}
.di-item:active .di-app{filter:brightness(.82)}
.di-label{padding:1px 6px;border-radius:6px;white-space:nowrap;line-height:1.25}
.di-sel .di-label{background:#0a64d8}
.di-item:focus-visible .di-art{box-shadow:0 0 0 2px #5aa7ff}
.di-folder{position:relative;width:76px;height:60px;margin-bottom:3px;filter:drop-shadow(0 6px 8px #0008);pointer-events:none}
.di-back{position:absolute;inset:6px 0 0;border-radius:3px 9px 9px 9px;background:#a9641a}
.di-back::before{content:"";position:absolute;left:0;top:-6px;width:32px;height:8px;border-radius:8px 8px 0 0;background:inherit}
.di-sheet{position:absolute;left:9px;bottom:6px;width:58px;height:42px;padding:6px;border-radius:5px;background:#f7f4ee;box-shadow:0 1px 4px #0006;transition:transform .35s cubic-bezier(.3,1.4,.5,1);overflow:hidden}
.di-sheet i{display:block;height:3px;margin-bottom:5px;border-radius:2px;background:#c9c3b8}
.di-sheet i:first-child{width:55%;background:#c77d14}
.di-sheet img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.di-s0{transform:translateY(-2px) rotate(-3deg)}
.di-s1{transform:translateY(0) rotate(3deg)}
.di-s2{transform:translateY(3px)}
.di-item:hover .di-s0,.di-item:focus-visible .di-s0{transform:translate(-10px,-21px) rotate(-13deg)}
.di-item:hover .di-s1,.di-item:focus-visible .di-s1{transform:translate(10px,-22px) rotate(12deg);transition-delay:.04s}
.di-item:hover .di-s2,.di-item:focus-visible .di-s2{transform:translateY(-26px);transition-delay:.08s}
.di-front{position:absolute;left:0;right:0;bottom:0;height:43px;display:grid;place-items:center;border-radius:7px 7px 10px 10px;background:linear-gradient(#e9a72f,#c47a12);box-shadow:inset 0 1px 0 #ffd98a,inset 0 -2px 2px #0003;transform-origin:bottom;transition:transform .3s}
.di-item:hover .di-folder .di-front{transform:perspective(220px) rotateX(-22deg)}
.di-front svg{width:20px;height:20px;fill:none;stroke:#7d4a06;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.di-small .di-grid{grid-template-columns:repeat(2,92px);row-gap:6px;column-gap:10px}
.di-small .di-art{width:72px;height:58px}
.di-small .di-app{width:48px;height:48px}
.di-small .di-folder{width:60px;height:48px}
.di-small .di-front{height:34px}
.di-small .di-sheet{width:46px;height:34px;left:7px}
.di-small .di-label{font-size:10px}
.di-large .di-grid{grid-template-columns:repeat(2,126px);row-gap:12px;column-gap:18px}
.di-large .di-art{width:104px;height:86px}
.di-large .di-app{width:72px;height:72px}
.di-large .di-folder{width:92px;height:72px}
.di-large .di-front{height:52px}
.di-large .di-sheet{width:70px;height:50px;left:11px}
.di-large .di-label{font-size:12px}
@media(prefers-reduced-motion:reduce){.di-sheet,.di-front,.di-app{transition:none}}
`;
