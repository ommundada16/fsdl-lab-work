"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, type ProjectCategory } from "@/data/portfolio";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

type FilterType = "All" | ProjectCategory;

const filters: FilterType[] = ["All", "AI/ML", "Full-Stack", "Cloud/DevOps", "Security"];

const categoryColors: Record<ProjectCategory, string> = {
  "AI/ML": "bg-violet-50 text-violet-700 border-violet-200",
  "Full-Stack": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Cloud/DevOps": "bg-orange-50 text-orange-700 border-orange-200",
  "Security": "bg-rose-50 text-rose-700 border-rose-200",
};

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(activeFilter as ProjectCategory));

  return (
    <section id="projects" className="border-t border-slate-200">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">Projects</p>
          <h2 className="section-title" style={{ fontFamily: "var(--font-outfit)" }}>
            Things I&apos;ve built
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-8"
          role="group"
          aria-label="Project category filters"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              aria-pressed={activeFilter === f}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 border ${
                activeFilter === f
                  ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-2 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="card card-hover flex flex-col"
              >
                {/* Categories */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.categories.map((cat) => (
                    <span
                      key={cat}
                      className={`inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-md border ${categoryColors[cat]}`}
                    >
                      {cat}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3
                  className="text-base font-bold text-slate-900 mb-2 leading-snug"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  {project.title}
                </h3>

                {/* Summary */}
                <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  {project.summary}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="tag text-xs">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-3 border-t border-slate-200">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex items-center gap-1.5 text-sm text-slate-700 hover:text-slate-900 transition-colors font-semibold"
                  >
                    <GithubIcon size={15} />
                    GitHub
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center text-slate-500 py-12">No projects in this category.</p>
        )}
      </div>
    </section>
  );
}
