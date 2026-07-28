"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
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
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const contactLinks = [
  {
    label: "Email",
    href: `mailto:${personal.email}`,
    Icon: Mail,
    display: personal.email,
  },
  {
    label: "GitHub",
    href: personal.github,
    Icon: GithubIcon,
    display: "ommundada16",
  },
  {
    label: "LinkedIn",
    href: personal.linkedin,
    Icon: LinkedinIcon,
    display: "om-mundada",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-slate-200">
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="text-center max-w-xl mx-auto"
        >
          <p className="section-label" style={{ textAlign: "center" }}>
            Contact
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-4"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Let&apos;s build something.
          </h2>
          <p className="text-slate-600 mb-10 leading-relaxed">
            I&apos;m open to full-time roles, internships, and interesting project collabs.
            Drop me a message — I usually reply within 24 hours.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {contactLinks.map(({ label, href, Icon, display }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                aria-label={`${label}: ${display}`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                  label === "Email"
                    ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-500 shadow-md shadow-blue-500/20"
                    : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-xs"
                }`}
              >
                <Icon size={16} />
                {label}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-slate-500">© 2026 Om Mundada</p>
          <p className="text-xs text-slate-500 text-center">
            Built with Next.js &amp; Tailwind CSS, deployed on Vercel.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="text-slate-500 hover:text-slate-800 transition-colors"
            >
              <Mail size={16} />
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-500 hover:text-slate-800 transition-colors"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-500 hover:text-slate-800 transition-colors"
            >
              <LinkedinIcon size={16} />
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
