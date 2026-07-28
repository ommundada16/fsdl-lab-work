"use client";

import { motion } from "framer-motion";
import { Mail, ArrowDown, Download } from "lucide-react";
import { personal } from "@/data/portfolio";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

import type { Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center relative overflow-hidden bg-slate-50"
    >
      {/* Subtle background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(37,99,235,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="section-container relative z-10 pt-32 pb-20">
        <motion.div
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          {/* Greeting badge */}
          <motion.div custom={0} variants={fadeUp} className="mb-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              Open to opportunities · Final year B.Tech
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-4 text-slate-900"
            style={{
              fontFamily: "var(--font-outfit)",
              lineHeight: 1.05,
            }}
          >
            Om{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 50%, #3b82f6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Mundada
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            custom={2}
            variants={fadeUp}
            className="text-lg md:text-xl font-semibold text-slate-800 mb-4 leading-snug"
          >
            {personal.tagline}
          </motion.p>

          {/* Intro */}
          <motion.p
            custom={3}
            variants={fadeUp}
            className="text-base text-slate-600 mb-10 max-w-xl leading-relaxed"
          >
            {personal.intro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            custom={4}
            variants={fadeUp}
            className="flex flex-wrap gap-3 mb-10"
          >
            <button
              onClick={scrollToProjects}
              className="btn-primary"
              aria-label="View Projects"
            >
              <ArrowDown size={16} />
              View Projects
            </button>
            {personal.resumeLink !== "[RESUME_PDF_LINK]" && (
              <a
                href={personal.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                aria-label="Download Resume"
              >
                <Download size={16} />
                Download Resume
              </a>
            )}
          </motion.div>

          {/* Social Links */}
          <motion.div custom={5} variants={fadeUp} className="flex items-center gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors group"
            >
              <span className="p-2 rounded-lg bg-white border border-slate-200 group-hover:border-slate-400 group-hover:bg-slate-50 transition-colors shadow-xs">
                <GithubIcon size={16} />
              </span>
              GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors group"
            >
              <span className="p-2 rounded-lg bg-white border border-slate-200 group-hover:border-blue-300 group-hover:bg-blue-50 transition-colors shadow-xs">
                <LinkedinIcon size={16} />
              </span>
              LinkedIn
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Send email"
              className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors group"
            >
              <span className="p-2 rounded-lg bg-white border border-slate-200 group-hover:border-slate-400 group-hover:bg-slate-50 transition-colors shadow-xs">
                <Mail size={16} />
              </span>
              Email
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400"
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
