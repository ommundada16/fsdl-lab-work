"use client";

import { motion } from "framer-motion";
import { personal } from "@/data/portfolio";
import { GraduationCap, Code2, Cloud } from "lucide-react";
import type { Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const highlights = [
  {
    icon: GraduationCap,
    label: "PCCOE, Pune",
    sublabel: "CGPA 7.97",
  },
  {
    icon: Code2,
    label: "AI / ML + Full-Stack",
    sublabel: "LLMs · RAG · React · Node",
  },
  {
    icon: Cloud,
    label: "Cloud & DevOps",
    sublabel: "AWS · Docker · Linux",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-slate-200">
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
        >
          <p className="section-label">About</p>
          <h2 className="section-title" style={{ fontFamily: "var(--font-outfit)" }}>
            Who I am
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Paragraph */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
          >
            <p className="text-base text-slate-700 leading-8">
              {personal.about}
            </p>
          </motion.div>

          {/* Highlights cards */}
          <div className="flex flex-col gap-3">
            {highlights.map(({ icon: Icon, label, sublabel }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
                className="card flex items-center gap-4"
              >
                <span className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 shrink-0">
                  <Icon size={20} className="text-blue-600" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">{label}</p>
                  <p className="text-xs font-medium text-slate-600 mt-0.5">{sublabel}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
