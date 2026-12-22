'use client';

import React, { useState } from 'react';
import {
  X,
  Copy,
  ExternalLink,
  FileText,
  Folder,
  FolderPlus,
  FilePlus,
  Trash2,
  Download,
  Info,
  CornerUpLeft,
  AppWindow,
} from 'lucide-react';

export function PropertiesModal({ item, onClose, onCopy }) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[1000001] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="lg-modal w-full max-w-sm rounded-[24px] p-5 text-[#e5e5ea] select-text"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="lg-tile-blue w-8 h-8 rounded-[10px] flex items-center justify-center flex-shrink-0">
              <Info className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h3 className="text-[14px] font-semibold text-[#f5f6f8] truncate">{item.name}</h3>
              <span className="text-[11px] text-[#a1a1aa]">Properties</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full hover:bg-white/[0.1] flex items-center justify-center text-[#a1a1aa] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-2.5 text-[12px]">
          <PropRow label="Type" value={item.typeLabel} />
          <PropRow label="Location" value={item.location || 'Desktop'} />
          {item.size && <PropRow label="Size" value={item.size} />}
          {item.note && <PropRow label="Persistence" value={item.note} />}
          {item.github && (
            <div className="lg-inner rounded-[12px] p-3 flex flex-col gap-1.5">
              <span className="text-[10px] uppercase tracking-wider text-[#a1a1aa] font-mono">GitHub Link</span>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#7db8ff] hover:underline truncate text-[11.5px]"
                >
                  {item.github}
                </a>
                <button
                  type="button"
                  onClick={() => onCopy?.(item.github, 'GitHub link copied!')}
                  className="p-1.5 rounded-lg hover:bg-white/[0.1] text-[#d5dbe3] cursor-pointer flex-shrink-0"
                  title="Copy GitHub Link"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
          {item.live && (
            <div className="lg-inner rounded-[12px] p-3 flex flex-col gap-1.5">
              <span className="text-[10px] uppercase tracking-wider text-[#a1a1aa] font-mono">Live URL</span>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={item.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2dd4bf] hover:underline truncate text-[11.5px]"
                >
                  {item.live}
                </a>
                <a
                  href={item.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg hover:bg-white/[0.1] text-[#d5dbe3] flex-shrink-0"
                  title="Open Live Site"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="lg-btn-accent text-[12px] font-semibold px-5 py-1.5 rounded-full cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

function PropRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1 border-b border-white/[0.05]">
      <span className="text-[#a1a1aa]">{label}</span>
      <span className="text-[#f5f6f8] font-medium text-right truncate">{value}</span>
    </div>
  );
}

export function TextEditorView({ file, onRename, onUpdateContent, onCopy }) {
  if (!file) return null;

  const content = file.content || '';
  const words = content.trim() ? content.trim().split(/\s+/).length : 0;

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name.endsWith('.txt') ? file.name : `${file.name}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full p-5 gap-3 text-[#e5e5ea]">
      <div className="lg-card rounded-[16px] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <FileText className="w-4 h-4 text-[#7db8ff] flex-shrink-0" />
          <input
            type="text"
            value={file.name}
            onChange={(e) => onRename(e.target.value)}
            aria-label="File name"
            className="bg-transparent border-none outline-none text-[13px] font-semibold text-[#f5f6f8] w-full max-w-xs"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onCopy(content, 'File contents copied to clipboard!')}
            className="lg-inner flex items-center gap-1.5 text-[11.5px] font-medium px-3 py-1.5 rounded-full hover:bg-white/[0.1] cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" /> Copy
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="lg-btn-accent flex items-center gap-1.5 text-[11.5px] font-semibold px-3.5 py-1.5 rounded-full cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Download .txt
          </button>
        </div>
      </div>

      <textarea
        value={content}
        onChange={(e) => onUpdateContent(e.target.value)}
        placeholder="Start typing here... (Saved for this session; resets when the page refreshes)"
        className="lg-input flex-1 w-full rounded-[18px] p-4 font-mono text-[13px] leading-relaxed resize-none min-h-[280px]"
        autoFocus
      />

      <div className="flex items-center justify-between text-[11px] text-[#8e8e93] px-1 font-mono">
        <span>{words} words · {content.length} chars</span>
        <span>Session file (resets on refresh)</span>
      </div>
    </div>
  );
}

export function CustomFolderView({
  folder,
  onRenameFolder,
  onCreateChild,
  onOpenFile,
  onMoveToDesktop,
  onDeleteChild,
}) {
  const [newName, setNewName] = useState('');
  if (!folder) return null;
  const children = folder.children || [];

  const handleAdd = (kind) => {
    const label = newName.trim() || (kind === 'folder' ? `New Folder ${children.length + 1}` : `Note ${children.length + 1}.txt`);
    onCreateChild(kind, label);
    setNewName('');
  };

  return (
    <div className="flex flex-col h-full p-5 gap-4 text-[#e5e5ea]">
      <div className="lg-card rounded-[18px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <Folder className="w-5 h-5 text-[#e9a72f] flex-shrink-0" />
          <input
            type="text"
            value={folder.name}
            onChange={(e) => onRenameFolder(e.target.value)}
            aria-label="Folder name"
            className="bg-transparent border-none outline-none text-[14px] font-semibold text-[#f5f6f8] w-full max-w-xs"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Item name..."
            className="lg-input rounded-full px-3 py-1.5 text-[12px] w-36"
          />
          <button
            type="button"
            onClick={() => handleAdd('file')}
            className="lg-inner flex items-center gap-1.5 text-[11.5px] font-medium px-3 py-1.5 rounded-full hover:bg-white/[0.1] cursor-pointer"
          >
            <FilePlus className="w-3.5 h-3.5" /> File
          </button>
          <button
            type="button"
            onClick={() => handleAdd('folder')}
            className="lg-btn-accent flex items-center gap-1.5 text-[11.5px] font-semibold px-3 py-1.5 rounded-full cursor-pointer"
          >
            <FolderPlus className="w-3.5 h-3.5" /> Folder
          </button>
        </div>
      </div>

      {children.length === 0 ? (
        <div className="lg-card flex-1 rounded-[22px] flex flex-col items-center justify-center p-10 text-center text-[#8e8e93] gap-2 min-h-[240px]">
          <Folder className="w-10 h-10 text-white/15" />
          <p className="text-[13px] font-medium text-[#c9d0d9]">This folder is empty</p>
          <p className="text-[11.5px]">Drag desktop icons/folders onto this folder, or create one above (resets on page refresh).</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 content-start">
          {children.map((child) => (
            <div
              key={child.id}
              onDoubleClick={() => onOpenFile(child)}
              className="lg-card lg-card-hover rounded-[18px] p-4 flex flex-col items-center text-center gap-2 relative group cursor-pointer"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteChild(child.id);
                }}
                title="Delete"
                className="absolute top-2 right-2 p-1 rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-500/20 text-[#a1a1aa] hover:text-red-400 transition cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
              </button>
              {child.kind === 'folder' ? (
                <Folder className="w-9 h-9 text-[#e9a72f] fill-[#e9a72f]/30" />
              ) : child.kind === 'builtin' ? (
                <AppWindow className="w-9 h-9 text-[#b9d4ec]" />
              ) : (
                <FileText className="w-9 h-9 text-[#7db8ff]" />
              )}
              <span className="text-[12px] font-medium text-[#f5f6f8] truncate w-full">{child.name}</span>
              <div className="flex items-center gap-2.5 text-[10px]">
                <button
                  type="button"
                  onClick={() => onOpenFile(child)}
                  className="text-[#7db8ff] hover:underline cursor-pointer"
                >
                  Open
                </button>
                {onMoveToDesktop && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onMoveToDesktop(child);
                    }}
                    title="Move back to Desktop"
                    className="inline-flex items-center gap-0.5 text-[#a1a1aa] hover:text-white cursor-pointer"
                  >
                    <CornerUpLeft className="w-3 h-3" /> Desktop
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
