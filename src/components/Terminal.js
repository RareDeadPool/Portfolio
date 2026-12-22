'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';

const PROJECT_LINKS = {
  cityscan: 'https://github.com/RareDeadPool/AI-powered-infrastructure-Damage-Detection',
  kalpak: 'https://github.com/RareDeadPool/kalpakinsulation',
  edith: 'https://github.com/RareDeadPool/E.D.I.T.H',
  shivner: 'https://github.com/KishuKing/Shivner-Pratishthan-Frontend',
  github: 'https://github.com/RareDeadPool',
  linkedin: 'https://www.linkedin.com/in/aditya-sawant-2480adi/',
  website: 'https://www.aditya-sawant.online',
};

export default function Terminal({ onRunCommand, onClose, desktopItems = [] }) {
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [logs, setLogs] = useState([
    { text: 'Welcome to Aditya OS Terminal v2.5', type: 'welcome' },
    { text: 'Type /menu to see the full list of commands (e.g. /skill, /education, /resume, /download resume).', type: 'accent' },
  ]);
  const [inputVal, setInputVal] = useState('');

  const inputRef = useRef(null);
  const logsBottomRef = useRef(null);
  const onRunCommandRef = useRef(onRunCommand);
  const onCloseRef = useRef(onClose);
  const desktopItemsRef = useRef(desktopItems);

  useEffect(() => {
    onRunCommandRef.current = onRunCommand;
    onCloseRef.current = onClose;
    desktopItemsRef.current = desktopItems;
  });

  const executeCommand = useCallback((cmdText) => {
    const raw = (cmdText || '').trim();
    if (!raw) return;

    const normalized = raw.replace(/^\//, '').trim();
    const parts = normalized.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const rest = parts.slice(1).join(' ');
    const restLower = rest.toLowerCase();

    const promptRow = { text: `aditya@portfolio:~# ${raw}`, type: 'prompt' };
    let outputRows = [];

    const run = (type, val) => onRunCommandRef.current?.(type, val);

    if (cmd === 'clear' || cmd === 'cls') {
      setLogs([]);
      setHistory((prev) => [...prev, raw]);
      setHistoryIndex(-1);
      setInputVal('');
      return;
    }

    switch (cmd) {
      case 'menu':
      case 'help':
      case '?':
        outputRows = [
          { text: '─── Aditya OS Command Menu ───────────────────────', type: 'accent' },
          { text: '  /menu              Show this list of commands', type: 'info' },
          { text: '  /about             Open About.app & summary', type: 'info' },
          { text: '  /skill             Open Skills.app (/skills)', type: 'info' },
          { text: '  /education         Open Education.app timeline', type: 'info' },
          { text: '  /experience        Open Experience & GDG leadership', type: 'info' },
          { text: '  /achievements      Open Achievements & photos', type: 'info' },
          { text: '  /resume            Open interactive Resume.pdf', type: 'info' },
          { text: '  /download resume   Download Aditya Sawant Resume.pdf', type: 'info' },
          { text: '  /projects [name]   List or open cityscan, kalpak, edith, shivner, other', type: 'info' },
          { text: '  /playground        Open Motion Playground', type: 'info' },
          { text: '  /contact           Open Contact.mail window', type: 'info' },
          { text: '─── Desktop OS Commands ──────────────────────────', type: 'accent' },
          { text: '  /ls                List desktop apps & created files', type: 'info' },
          { text: '  /note [text]       Add a new editable sticky note', type: 'info' },
          { text: '  /mkdir <name>      Create a session folder on desktop', type: 'info' },
          { text: '  /touch <name>      Create a session .txt file on desktop', type: 'info' },
          { text: '  /copy <name>       Copy GitHub link (cityscan|kalpak|edith|shivner)', type: 'info' },
          { text: '  /github            Show & copy GitHub profile URL', type: 'info' },
          { text: '  /linkedin          Show & copy LinkedIn profile URL', type: 'info' },
          { text: '  /website           Show & copy portfolio URL', type: 'info' },
          { text: '  /refresh           Refresh desktop icons', type: 'info' },
          { text: '  /restore           Restore hidden desktop icons', type: 'info' },
          { text: '  /neofetch          System & developer specs', type: 'info' },
          { text: '  /whoami  /date  /pwd  /clear  /exit', type: 'info' },
          { text: '──────────────────────────────────────────────────', type: 'accent' },
        ];
        break;

      case 'about':
        run('open', 'about');
        outputRows = [
          { text: 'Opening About.app...', type: 'accent' },
          { text: 'Aditya Sawant — Software Development Engineer (Mumbai, India).' },
          { text: 'Full-stack, mobile, and AI-integrated development with Java, Python, React.js, Node.js, and Flutter.' },
        ];
        break;

      case 'skill':
      case 'skills':
        run('open', 'skills');
        outputRows = [
          { text: 'Opening Skills.app...', type: 'accent' },
          { text: '  Languages:   Java, Python' },
          { text: '  Frameworks:  React.js, Node.js, Express.js, Flutter, React Native, Tailwind CSS' },
          { text: '  Databases:   MongoDB, Firebase' },
          { text: '  AI / ML:     Artificial Neural Networks, YOLOv8, TensorFlow Lite' },
          { text: '  CS Core:     DSA, Operating Systems, OOP, DBMS, Computer Networks, Complexity' },
          { text: '  Tools:       Git, GitHub' },
        ];
        break;

      case 'education':
      case 'edu':
        run('open', 'education');
        outputRows = [
          { text: 'Opening Education.app...', type: 'accent' },
          { text: '  2025 – 2028  Amity University Mumbai — B.Tech in Computer Engineering' },
          { text: '  2022 – 2025  Vidyalankar Polytechnic — Diploma in Computer Engineering' },
          { text: '  2010 – 2022  Omkar International School — Secondary Education' },
        ];
        break;

      case 'experience':
      case 'exp':
        run('open', 'experience');
        outputRows = [
          { text: 'Opening Experience.app...', type: 'accent' },
          { text: '  Summer Intern | Jinshaashan Info LLP (May 2024 – Jun 2024)' },
          { text: '  Web Dev Core Member | GDG on Campus, Amity University Mumbai (2025 – 2026)' },
        ];
        break;

      case 'achievements':
      case 'achievement':
      case 'awards':
        run('open', 'achievements');
        outputRows = [
          { text: 'Opening Achievements.app (with photos)...', type: 'accent' },
          { text: '  Winner — Industrial Hackathon, Vidyalankar Polytechnic (AY 2024–2025)' },
          { text: '  Winner — Industrial Hackathon, Vidyalankar Polytechnic (AY 2023–2024)' },
          { text: '  Web Dev Core Member — GDG on Campus, Amity University Mumbai (2025 – 2026)' },
        ];
        break;

      case 'resume':
      case 'cv':
        run('open', 'resume');
        outputRows = [
          { text: 'Opening interactive Resume.pdf...', type: 'accent' },
          { text: 'Tip: run /download resume to download the PDF file.' },
        ];
        break;

      case 'download':
        if (!restLower || restLower === 'resume' || restLower === 'cv' || restLower === 'pdf') {
          run('download', 'resume');
          outputRows = [{ text: 'Downloading Aditya Sawant Resume.pdf...', type: 'accent' }];
        } else {
          outputRows = [{ text: 'Usage: /download resume', type: 'error' }];
        }
        break;

      case 'projects':
      case 'project':
        if (restLower) {
          const map = {
            cityscan: 'cityscan',
            kalpak: 'kalpak',
            edith: 'edith',
            'e.d.i.t.h': 'edith',
            shivner: 'shivner',
            other: 'projects',
            projects: 'projects',
          };
          const target = map[restLower];
          if (target) {
            run('project', target);
            outputRows = [{ text: `Launching ${target}...`, type: 'accent' }];
            break;
          }
          outputRows = [{ text: `Unknown project "${rest}". Try: cityscan, kalpak, edith, shivner, other`, type: 'error' }];
          break;
        }
        outputRows = [
          { text: 'Featured Projects:', type: 'accent' },
          { text: '  cityscan  — AI-Based Road Defect Detection (Flutter, YOLOv8, TFLite)' },
          { text: '  kalpak    — Kalpak Insulation Client Website (React, Vite, Firebase)' },
          { text: '  edith     — Local AI Windows Assistant (Python, ONNX, Whisper, OCR)' },
          { text: '  shivner   — Shivner Pratishthan NGO Website & App (MERN, React Native)' },
          { text: '  other     — Voice Guard, Fitness App, Portfolio OS' },
          { text: 'Tip: run /projects <name> or /copy <name> for its GitHub link.' },
        ];
        break;

      case 'cityscan':
      case 'kalpak':
      case 'edith':
      case 'shivner':
        run('project', cmd);
        outputRows = [{ text: `Launching ${cmd}...`, type: 'accent' }];
        break;

      case 'other':
        run('open', 'projects');
        outputRows = [{ text: 'Opening Other Projects...', type: 'accent' }];
        break;

      case 'playground':
        run('open', 'playground');
        outputRows = [{ text: 'Opening Playground.app...', type: 'accent' }];
        break;

      case 'contact':
      case 'mail':
        run('open', 'contact');
        outputRows = [{ text: 'Opening Contact.mail...', type: 'accent' }];
        break;

      case 'note':
        run('note', rest);
        outputRows = [{ text: rest ? `Created sticky note: "${rest}"` : 'Added a new editable sticky note to the desktop.', type: 'accent' }];
        break;

      case 'mkdir':
      case 'newfolder': {
        const folderName = rest || 'New Folder';
        run('mkdir', folderName);
        outputRows = [{ text: `Created folder "${folderName}" on Desktop (resets on refresh).`, type: 'accent' }];
        break;
      }

      case 'touch':
      case 'newfile': {
        const fileName = rest || 'Untitled.txt';
        run('touch', fileName);
        outputRows = [{ text: `Created file "${fileName}" on Desktop (resets on refresh).`, type: 'accent' }];
        break;
      }

      case 'ls':
      case 'dir': {
        const builtIn = [
          'About.app', 'Resume.pdf', 'Education.app', 'CityScan.app',
          'Experience.app', 'Kalpak Web', 'Skills.app', 'E.D.I.T.H',
          'Achievements.app', 'Shivner NGO', 'Playground.app', 'Other Projects',
        ];
        const custom = desktopItemsRef.current.map((i) => i.name);
        outputRows = [
          { text: 'Desktop contents:', type: 'accent' },
          { text: '  ' + builtIn.join('   ') },
          ...(custom.length > 0
            ? [{ text: '  [Session] ' + custom.join('   '), type: 'info' }]
            : []),
        ];
        break;
      }

      case 'copy': {
        const key = restLower;
        const url = PROJECT_LINKS[key];
        if (!url) {
          outputRows = [{ text: 'Usage: /copy [cityscan | kalpak | edith | shivner | github | linkedin | website]', type: 'error' }];
        } else {
          run('copy', url);
          outputRows = [{ text: `Copied to clipboard: ${url}`, type: 'accent' }];
        }
        break;
      }

      case 'github':
        run('copy', PROJECT_LINKS.github);
        outputRows = [{ text: `GitHub: ${PROJECT_LINKS.github} (copied!)`, type: 'accent' }];
        break;

      case 'linkedin':
        run('copy', PROJECT_LINKS.linkedin);
        outputRows = [{ text: `LinkedIn: ${PROJECT_LINKS.linkedin} (copied!)`, type: 'accent' }];
        break;

      case 'website':
        run('copy', PROJECT_LINKS.website);
        outputRows = [{ text: `Website: ${PROJECT_LINKS.website} (copied!)`, type: 'accent' }];
        break;

      case 'refresh':
        run('refresh', '');
        outputRows = [{ text: 'Desktop refreshed.', type: 'accent' }];
        break;

      case 'restore':
        run('restore', '');
        outputRows = [{ text: 'All hidden desktop shortcuts restored.', type: 'accent' }];
        break;

      case 'whoami':
        outputRows = [{ text: 'aditya-sawant (Software Development Engineer · Mumbai, India)' }];
        break;

      case 'pwd':
        outputRows = [{ text: '/Users/aditya/Desktop' }];
        break;

      case 'date':
        outputRows = [{ text: new Date().toString() }];
        break;

      case 'neofetch':
        outputRows = [
          {
            text: `<pre class="text-emerald-400 font-bold leading-none select-none">
    _   ___ ___ _____   __ _   
   /_\\ |   \\_ _|_   _| /_\\  \\  
  / _ \\| |) | |  | |  / _ \\  \\ 
 /_/ \\_\\___/___| |_| /_/ \\_\\ _\\
</pre>`,
            type: 'raw',
          },
          { text: '──────────────────────────────────────────', type: 'accent' },
          { text: 'aditya@aditya-sawant.online', type: 'info' },
          { text: 'Role:    Software Development Engineer', type: 'info' },
          { text: 'OS:      Aditya Portfolio OS (Next.js 16)', type: 'info' },
          { text: `Screen:  ${window.innerWidth}x${window.innerHeight}`, type: 'info' },
          { text: 'Shell:   portfolio-sh (/menu for commands)', type: 'info' },
          { text: 'Stack:   Java, Python, React.js, Node.js, Flutter', type: 'info' },
          { text: '──────────────────────────────────────────', type: 'accent' },
        ];
        break;

      case 'exit':
        onCloseRef.current?.();
        return;

      default:
        outputRows = [
          { text: `Command not found: "${raw}". Type /menu to see all available commands.`, type: 'error' },
        ];
    }

    setLogs((prev) => [...prev, promptRow, ...outputRows]);
    setHistory((prev) => [...prev, raw]);
    setHistoryIndex(-1);
    setInputVal('');
  }, []);

  useEffect(() => {
    inputRef.current?.focus();
    const handleQuickExec = (e) => {
      if (e.detail?.command) executeCommand(e.detail.command);
    };
    window.addEventListener('runcommand', handleQuickExec);
    return () => window.removeEventListener('runcommand', handleQuickExec);
  }, [executeCommand]);

  useEffect(() => {
    logsBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const newIdx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(newIdx);
      setInputVal(history[newIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      const newIdx = historyIndex + 1;
      if (newIdx >= history.length) {
        setHistoryIndex(-1);
        setInputVal('');
      } else {
        setHistoryIndex(newIdx);
        setInputVal(history[newIdx]);
      }
    }
  };

  return (
    <div
      className="bg-[#141416] text-[#d4ece3] font-mono text-[13px] h-full flex flex-col relative select-text rounded-b-[26px]"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex-1 p-4 overflow-y-auto z-10 flex flex-col gap-1.5 relative">
        {logs.map((log, index) => {
          let cName = 'text-emerald-400';
          if (log.type === 'welcome') cName = 'text-zinc-400 italic';
          if (log.type === 'prompt') cName = 'text-sky-300';
          if (log.type === 'error') cName = 'text-red-400';
          if (log.type === 'accent') cName = 'text-[#7db8ff] font-semibold';
          if (log.type === 'info') cName = 'text-zinc-200 whitespace-pre-wrap';

          if (log.type === 'raw') {
            return (
              <div
                key={index}
                className="terminal-log-row leading-none"
                dangerouslySetInnerHTML={{ __html: log.text }}
              />
            );
          }

          return (
            <div key={index} className={`terminal-log-row ${cName}`}>
              {log.text}
            </div>
          );
        })}

        <div ref={logsBottomRef} />
      </div>

      {/* Quick command pills */}
      <div className="px-4 py-2 bg-[#19191d] border-t border-white/[0.06] flex items-center gap-1.5 overflow-x-auto select-none flex-shrink-0 z-10">
        {['/menu', '/skill', '/education', '/resume', '/download resume', '/projects', '/achievements', '/note'].map((quick) => (
          <button
            key={quick}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              executeCommand(quick);
              inputRef.current?.focus();
            }}
            className="text-[10.5px] font-mono px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-[#0a84ff]/25 border border-white/[0.09] text-[#d5dbe3] hover:text-white whitespace-nowrap cursor-pointer transition"
          >
            {quick}
          </button>
        ))}
      </div>

      {/* Input prompt */}
      <div className="h-11 bg-[#1e1e21] border-t border-white/[0.08] flex items-center px-4 gap-2 flex-shrink-0 z-10">
        <span className="text-[#0a84ff] select-none">aditya@portfolio:~#</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type /menu..."
          className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-zinc-500 focus:ring-0 p-0 font-mono text-[13px]"
          autoComplete="off"
          spellCheck={false}
          autoFocus
        />
      </div>

      <div className="terminal-scanlines" />
    </div>
  );
}
