'use client';

import React from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Globe,
  Mail,
  MapPin,
  Phone,
  Trophy,
} from 'lucide-react';
import { motion } from 'framer-motion';

export const RESUME_PDF_URL = '/resume/Aditya%20Sawant%20Resume%20(6).pdf';
export const RESUME_DOWNLOAD_NAME = 'Aditya Sawant Resume.pdf';

function GithubIcon({ className }) {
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

function LinkedinIcon({ className }) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const EDUCATION = [
  {
    school: 'Amity University Mumbai',
    location: 'Mumbai, Maharashtra',
    degree: 'B.Tech in Computer Engineering',
    period: '2025 – 2028',
  },
  {
    school: 'Vidyalankar Polytechnic',
    location: 'Mumbai, Maharashtra',
    degree: 'Diploma in Computer Engineering',
    period: '2022 – 2025',
  },
  {
    school: 'Omkar International School',
    location: 'Mumbai, Maharashtra',
    degree: 'Secondary Education',
    period: '2010 – 2022',
  },
];

const SKILL_GROUPS = [
  {
    label: 'Programming Languages',
    items: ['Java', 'Python'],
  },
  {
    label: 'Frameworks and Libraries',
    items: ['React.js', 'Node.js', 'Express.js', 'Flutter', 'React Native', 'Tailwind CSS'],
  },
  {
    label: 'Databases',
    items: ['MongoDB', 'Firebase'],
  },
  {
    label: 'AI/ML Technologies',
    items: ['Artificial Neural Networks', 'YOLOv8', 'TensorFlow Lite'],
  },
  {
    label: 'CS Fundamentals',
    items: [
      'Data Structures and Algorithms',
      'Operating Systems',
      'Object-Oriented Programming',
      'DBMS',
      'Computer Networks',
      'Time & Space Complexity',
    ],
  },
  {
    label: 'Developer Tools',
    items: ['Git', 'GitHub'],
  },
];

const EXPERIENCE = [
  {
    role: 'Summer Intern',
    company: 'Jinshaashan Info LLP',
    period: 'May 2024 – Jun 2024',
    bullets: [
      'Contributed to a Fitness Application built with Flutter and Firebase as part of mobile application development work.',
      'Implemented email verification and worked with Firebase Realtime Database.',
      'Supported web content creation and data collection tasks.',
    ],
  },
];

const PROJECTS = [
  {
    title: 'E.D.I.T.H — Local AI-Powered Windows Desktop Assistant',
    status: 'Ongoing development',
    tech: ['Python', 'ONNX', 'Whisper', 'Speech Synthesis', 'OCR', 'Windows UI Automation'],
    links: [
      { label: 'GitHub', href: 'https://github.com/RareDeadPool/E.D.I.T.H', icon: 'github' },
    ],
    bullets: [
      'Architecting a local, voice-driven Windows assistant in Python that combines Whisper-based speech recognition, speech synthesis and ONNX neural network inference for on-device AI processing.',
      'Integrating OCR-based screen understanding with Windows UI automation to interpret on-screen context and control desktop applications.',
    ],
  },
  {
    title: 'CityScan — AI-Based Road Defect Detection',
    tech: ['Flutter', 'YOLOv8', 'TensorFlow Lite'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/RareDeadPool/AI-powered-infrastructure-Damage-Detection',
        icon: 'github',
      },
    ],
    bullets: [
      'Built a Flutter mobile edge AI application using YOLOv8 and TensorFlow Lite for real-time detection of potholes, cracks and pipeline defects.',
      'Implemented severity assessment, geotagged reporting and offline on-device inference.',
    ],
  },
  {
    title: 'Kalpak Insulation — Client Website | Full-Stack Web Development',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Firebase'],
    links: [
      { label: 'Live Website', href: 'https://kalpakinsulation.online', icon: 'external' },
      { label: 'GitHub', href: 'https://github.com/RareDeadPool/kalpakinsulation', icon: 'github' },
    ],
    bullets: [
      'Developed a responsive client website for an industrial insulation company using React, Vite, Tailwind CSS and React Router, with animated UI (GSAP, Framer Motion) and service, project, contact and quote-request pages.',
      'Integrated Firebase (Authentication, Firestore security rules, Cloud Functions) for an admin-only dashboard and certificate verification, with EmailJS handling customer enquiries.',
    ],
  },
  {
    title: 'Voice Guard — AI Voice Clone Detection',
    tech: ['Flutter', 'Artificial Neural Networks', 'TensorFlow Lite'],
    links: [],
    bullets: [
      'Built a custom Artificial Neural Network using 36 acoustic features to detect AI-generated and voice-cloned speech.',
      'Integrated the model with TensorFlow Lite in a Flutter app for privacy-focused, on-device audio analysis.',
    ],
  },
];

const LEADERSHIP = [
  {
    role: 'Web Development Core Member',
    organization: 'Google Developer Groups (GDG) on Campus',
    period: '2025 – 2026',
    bullets: [
      'Core member of the web development team of the GDG on Campus chapter at Amity University Mumbai, collaborating with fellow developers on web development activities.',
    ],
  },
];

const ACHIEVEMENTS = [
  {
    title: 'Winner — Industrial Hackathon',
    organization: 'Vidyalankar Polytechnic',
    period: 'Academic Year 2024–2025',
  },
  {
    title: 'Winner — Internal Hackathon',
    organization: 'Vidyalankar Polytechnic',
    period: 'Academic Year 2023–2024',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { y: 12, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 150, damping: 20 } },
};

function SectionHeading({ children }) {
  return (
    <div className="mb-3.5">
      <h2 className="text-[12px] font-semibold tracking-[0.14em] text-[#7db8ff] uppercase">
        {children}
      </h2>
      <div className="mt-1.5 h-px w-full bg-white/[0.09]" />
    </div>
  );
}

export default function ResumePage({ onDownload }) {
  const handleDownload = () => {
    if (onDownload) {
      onDownload();
      return;
    }
    const link = document.createElement('a');
    link.href = RESUME_PDF_URL;
    link.download = RESUME_DOWNLOAD_NAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 sm:p-6 md:p-10 max-w-4xl mx-auto flex flex-col font-sans select-text pb-24">
      {/* Top Action Bar */}
      <div className="lg-card flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[20px] p-4 sm:p-5 mb-5 select-none">
        <div className="flex items-center gap-3 min-w-0">
          <span className="lg-tile-blue w-9 h-9 rounded-[11px] flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4" />
          </span>
          <div className="flex flex-col min-w-0">
            <span className="text-[12px] text-[#f5f6f8] font-semibold uppercase tracking-[0.12em] font-mono">
              Interactive Resume
            </span>
            <span className="text-[11px] text-[#a1a1aa] truncate">
              Aditya Sawant · Web View & PDF
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <a
            href={RESUME_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="lg-inner flex items-center gap-1.5 font-medium text-[12px] text-[#e5e5ea] px-3.5 py-2 rounded-full hover:bg-white/[0.1] hover:text-white transition"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Open PDF
          </a>
          <button
            type="button"
            onClick={handleDownload}
            className="lg-btn-accent flex items-center gap-1.5 font-semibold text-[12px] px-4 py-2 rounded-full cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Download Resume.pdf
          </button>
        </div>
      </div>

      {/* Main Resume Sheet */}
      <motion.article
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="lg-card rounded-[26px] text-[#d5dbe3] p-6 sm:p-8 md:p-11 flex flex-col gap-7"
      >
        {/* Header / Masthead */}
        <motion.header variants={itemVariants} className="text-center flex flex-col items-center">
          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold tracking-[0.04em] text-[#7db8ff] uppercase leading-tight">
            Aditya Sawant
          </h1>
          <p className="text-[12px] sm:text-[13px] font-medium text-[#b9c0ca] tracking-[0.16em] uppercase mt-1.5">
            Software Development Engineer
          </p>

          <div className="mt-4 flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-[12.5px] text-[#d5dbe3]">
            <span className="inline-flex items-center gap-1.5 text-[#c7cdd6]">
              <MapPin className="w-3.5 h-3.5 text-[#8e8e93]" />
              Mumbai, Maharashtra, India
            </span>
            <span className="hidden sm:inline text-white/15">|</span>
            <a
              href="tel:+918591211342"
              className="inline-flex items-center gap-1.5 hover:text-white transition"
            >
              <Phone className="w-3.5 h-3.5 text-[#8e8e93]" />
              +91 85912 11342
            </a>
            <span className="hidden sm:inline text-white/15">|</span>
            <a
              href="mailto:sawantaditya0708@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-white transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#8e8e93]" />
              sawantaditya0708@gmail.com
            </a>
          </div>

          <div className="mt-3 flex flex-wrap justify-center items-center gap-2 text-[12px]">
            <a
              href="https://www.linkedin.com/in/aditya-sawant-2480adi/"
              target="_blank"
              rel="noopener noreferrer"
              className="lg-chip inline-flex items-center gap-1.5 px-3 py-1 rounded-full"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              linkedin.com/in/aditya-sawant-2480adi
            </a>
            <a
              href="https://github.com/RareDeadPool"
              target="_blank"
              rel="noopener noreferrer"
              className="lg-chip inline-flex items-center gap-1.5 px-3 py-1 rounded-full"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              github.com/RareDeadPool
            </a>
            <a
              href="https://www.aditya-sawant.online"
              target="_blank"
              rel="noopener noreferrer"
              className="lg-chip inline-flex items-center gap-1.5 px-3 py-1 rounded-full"
            >
              <Globe className="w-3.5 h-3.5" />
              www.aditya-sawant.online
            </a>
          </div>
        </motion.header>

        {/* Summary */}
        <motion.section variants={itemVariants}>
          <SectionHeading>Summary</SectionHeading>
          <p className="text-[13.5px] leading-[1.7] text-[#d5dbe3]">
            Software developer with hands-on experience in full-stack, mobile and AI-integrated development using Java, Python, React.js and Node.js. Built a live client website and on-device AI apps, with a solid foundation in data structures, algorithms, OOP and DBMS. Interested in software engineering, problem-solving and building practical applications.
          </p>
        </motion.section>

        {/* Education */}
        <motion.section variants={itemVariants}>
          <SectionHeading>Education</SectionHeading>
          <div className="flex flex-col gap-3">
            {EDUCATION.map((edu) => (
              <div
                key={edu.school}
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-4"
              >
                <div className="min-w-0">
                  <p className="text-[13.5px] text-[#f5f6f8] font-semibold">
                    {edu.school}
                    <span className="text-[#a1a1aa] font-normal">, {edu.location}</span>
                  </p>
                  <p className="text-[13px] text-[#c7cdd6]">{edu.degree}</p>
                </div>
                <span className="text-[12px] font-mono text-[#a1a1aa] shrink-0">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Technical Skills */}
        <motion.section variants={itemVariants}>
          <SectionHeading>Technical Skills</SectionHeading>
          <div className="flex flex-col gap-2.5">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.label}
                className="grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-1.5 sm:gap-3 items-start"
              >
                <span className="text-[12.5px] font-semibold text-[#f5f6f8] sm:pt-1">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="lg-chip text-[11.5px] px-2.5 py-0.5 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Work Experience */}
        <motion.section variants={itemVariants}>
          <SectionHeading>Work Experience</SectionHeading>
          <div className="flex flex-col gap-4">
            {EXPERIENCE.map((exp) => (
              <div key={exp.company} className="lg-inner rounded-[16px] p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <p className="text-[14px] text-[#f5f6f8] font-semibold">
                    {exp.role}{' '}
                    <span className="text-white/25 font-normal mx-1">|</span>{' '}
                    <span className="text-[#d5dbe3] font-medium">{exp.company}</span>
                  </p>
                  <span className="text-[12px] font-mono text-[#a1a1aa] shrink-0">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-2.5 space-y-1.5 list-disc pl-5 text-[13px] leading-[1.6] text-[#c7cdd6] marker:text-[#7db8ff]">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Projects */}
        <motion.section variants={itemVariants}>
          <SectionHeading>Projects</SectionHeading>
          <div className="flex flex-col gap-3.5">
            {PROJECTS.map((project) => (
              <div key={project.title} className="lg-inner rounded-[16px] p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="text-[14px] font-semibold text-[#f5f6f8]">
                    {project.title}
                  </h3>
                  {project.status && (
                    <span className="text-[11px] font-mono text-[#f6c0a6] bg-[#f3a988]/10 border border-[#f3a988]/20 px-2.5 py-0.5 rounded-full w-fit shrink-0">
                      {project.status}
                    </span>
                  )}
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="text-[11px] text-[#c7cdd6] bg-white/[0.05] border border-white/[0.07] px-2 py-0.5 rounded-md"
                    >
                      {item}
                    </span>
                  ))}

                  {project.links.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 sm:ml-auto mt-1 sm:mt-0">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#7db8ff] hover:text-[#a8d1ff] transition px-2 py-0.5 rounded-md bg-[#0a84ff]/10 border border-[#0a84ff]/20"
                        >
                          {link.icon === 'github' ? (
                            <GithubIcon className="w-3 h-3" />
                          ) : (
                            <ExternalLink className="w-3 h-3" />
                          )}
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <ul className="mt-3 space-y-1.5 list-disc pl-5 text-[13px] leading-[1.6] text-[#c7cdd6] marker:text-[#7db8ff]">
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Leadership Experience */}
        <motion.section variants={itemVariants}>
          <SectionHeading>Leadership Experience</SectionHeading>
          <div className="flex flex-col gap-3">
            {LEADERSHIP.map((item) => (
              <div key={item.organization} className="lg-inner rounded-[16px] p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <p className="text-[14px] text-[#f5f6f8] font-semibold">
                    {item.role}{' '}
                    <span className="text-white/25 font-normal mx-1">|</span>{' '}
                    <span className="text-[#d5dbe3] font-medium">{item.organization}</span>
                  </p>
                  <span className="text-[12px] font-mono text-[#a1a1aa] shrink-0">
                    {item.period}
                  </span>
                </div>
                <ul className="mt-2.5 space-y-1.5 list-disc pl-5 text-[13px] leading-[1.6] text-[#c7cdd6] marker:text-[#7db8ff]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Achievements */}
        <motion.section variants={itemVariants}>
          <SectionHeading>Achievements</SectionHeading>
          <div className="flex flex-col gap-2.5">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="lg-tile-peach w-7 h-7 rounded-[9px] flex items-center justify-center shrink-0">
                    <Trophy className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-[13.5px] text-[#f5f6f8] font-medium">
                    <span className="font-semibold">{item.title}</span>
                    <span className="text-[#a1a1aa] font-normal">, {item.organization}</span>
                  </p>
                </div>
                <span className="text-[12px] font-mono text-[#a1a1aa] sm:shrink-0 pl-9 sm:pl-0">
                  {item.period}
                </span>
              </div>
            ))}
          </div>
        </motion.section>
      </motion.article>
    </div>
  );
}
