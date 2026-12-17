import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { skillCategories } from "../../data/skills";
import { Code2, Layers, Server, Terminal, ArrowUpRight } from "lucide-react";

const CATEGORY_ICONS = {
  "Languages & Core": Code2,
  "Frontend Architecture": Layers,
  "Backend & Distributed Systems": Server,
  "DevOps & Tooling": Terminal,
};

export const SkillsBentoSection = () => {
  return (
    <section
      id="skills"
      className="py-10 sm:py-14 px-4 sm:px-10 lg:px-14 max-w-5xl mx-auto w-full space-y-6 sm:space-y-8"
    >
      {/* Framed Editorial Header */}
      <div className="editorial-header-box">
        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black tracking-[0.08em] sm:tracking-[0.12em] uppercase text-[#141416] dark:text-white">
          SKILLS
        </h2>
      </div>

      {/* Compact 2x2 Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {skillCategories.map((group, idx) => {
          const Icon = CATEGORY_ICONS[group.category] || Code2;
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="bg-white dark:bg-[#14151a] border border-zinc-200 dark:border-white/10 p-5 space-y-3.5 shadow-xs"
            >
              <div className="flex items-center justify-between pb-2.5 border-b border-zinc-200 dark:border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 bg-[#f5a623] text-[#141416] flex items-center justify-center shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="font-display font-extrabold text-xs sm:text-sm uppercase tracking-wider">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-[11px] font-black text-[#f5a623]">
                  0{idx + 1}
                </span>
              </div>

              {/* Short Compact Skill Pills */}
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-white/10 text-xs font-medium text-[#141416] dark:text-zinc-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f5a623]" />
                    <span>{item.name}</span>
                    <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                      {item.experienceYears}
                    </span>
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Link to Full Skills Page */}
      <div className="flex justify-center">
        <Link
          to="/skills"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#141416] hover:bg-black text-white font-display font-extrabold text-xs uppercase tracking-wider transition-colors"
        >
          <span>FULL SKILLS MATRIX</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#f5a623]" />
        </Link>
      </div>
    </section>
  );
};

export default SkillsBentoSection;
