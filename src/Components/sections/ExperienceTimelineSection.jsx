import React from "react";
import { motion } from "framer-motion";
import { experience, education } from "../../data/experience";

export const ExperienceTimelineSection = () => {
  return (
    <section
      id="experience"
      className="py-10 sm:py-16 px-4 sm:px-10 lg:px-14 max-w-5xl mx-auto w-full space-y-8 sm:space-y-10"
    >
      {/* Framed Editorial Header */}
      <div className="editorial-header-box">
        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black tracking-[0.08em] sm:tracking-[0.12em] uppercase text-[#141416] dark:text-white">
          RESUME
        </h2>
      </div>

      {/* EDUCATION ROW */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="space-y-5"
      >
        <h3 className="font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.12em] text-[#141416] dark:text-white">
          EDUCATION
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {education.map((edu) => (
            <div key={edu.id} className="space-y-2.5">
              <span className="inline-block bg-[#f5a623] text-[#141416] px-2.5 py-0.5 font-mono text-[11px] font-extrabold tracking-wide">
                {edu.period}
              </span>
              <div className="space-y-0.5">
                <h4 className="font-display text-sm sm:text-base font-extrabold text-[#141416] dark:text-white">
                  {edu.degree}
                </h4>
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {edu.institution} — {edu.location}
                </p>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                {edu.highlights[0]}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      <hr className="border-t border-zinc-300 dark:border-white/10" />

      {/* EXPERIENCE ROW */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className="space-y-5"
      >
        <h3 className="font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.12em] text-[#141416] dark:text-white">
          EXPERIENCE
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {experience.map((exp) => (
            <div key={exp.id} className="space-y-2.5">
              <span className="inline-block bg-[#f5a623] text-[#141416] px-2.5 py-0.5 font-mono text-[11px] font-extrabold tracking-wide">
                {exp.period}
              </span>
              <div className="space-y-0.5">
                <h4 className="font-display text-sm sm:text-base font-extrabold text-[#141416] dark:text-white">
                  {exp.role}
                </h4>
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {exp.company} — {exp.location}
                </p>
              </div>
              <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                {exp.highlights.slice(0, 2).map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#f5a623] font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ExperienceTimelineSection;
