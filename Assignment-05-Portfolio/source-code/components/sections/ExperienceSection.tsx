"use client";

import { motion } from "framer-motion";
import { experience, achievements } from "@/data/portfolio";
import { Briefcase, Trophy, MapPin, Calendar } from "lucide-react";
import type { Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-slate-200">
      <div className="section-container">
        {/* Experience */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
        >
          <p className="section-label">Experience</p>
          <h2 className="section-title" style={{ fontFamily: "var(--font-outfit)" }}>
            Where I&apos;ve worked
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Timeline */}
        <div className="relative mb-16">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-slate-200" aria-hidden="true" />

          <div className="flex flex-col gap-8">
            {experience.map((exp, i) => (
              <motion.div
                key={`${exp.org}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
                className="pl-14 relative"
              >
                {/* Dot */}
                <div
                  className="absolute left-3.5 top-1.5 w-3 h-3 rounded-full border-2 border-blue-600 bg-white"
                  aria-hidden="true"
                />

                {/* Icon */}
                <div className="absolute left-0 top-0 p-1.5 rounded-lg bg-blue-50 border border-blue-200">
                  <Briefcase size={15} className="text-blue-600" />
                </div>

                <div className="card">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                    <div>
                      <h3
                        className="text-base font-bold text-slate-900 leading-snug"
                        style={{ fontFamily: "var(--font-outfit)" }}
                      >
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-blue-600 mt-0.5">
                        {exp.org}
                        {exp.program && (
                          <span className="text-slate-500 font-normal"> · {exp.program}</span>
                        )}
                      </p>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                      <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
                        <Calendar size={12} />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
                        <MapPin size={12} />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  <ul className="flex flex-col gap-2">
                    {exp.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
        >
          <p className="section-label">Achievements</p>
          <h2 className="text-2xl font-bold text-slate-900 mb-4" style={{ fontFamily: "var(--font-outfit)" }}>
            Recognition &amp; certifications
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-3">
          {achievements.map((ach, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="card flex items-start gap-3"
            >
              <span className="p-2 rounded-lg bg-amber-50 border border-amber-200 shrink-0 mt-0.5">
                <Trophy size={16} className="text-amber-600" />
              </span>
              <p className="text-sm font-medium text-slate-800 leading-relaxed">{ach}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
