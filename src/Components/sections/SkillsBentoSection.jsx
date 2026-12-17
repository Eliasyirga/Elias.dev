import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { skillCategories } from "../../data/skills";
import { Search, Code2, Layers, Server, Terminal, ArrowUpRight } from "lucide-react";

const CATEGORY_ICONS = {
  "Languages & Core": Code2,
  "Frontend Architecture": Layers,
  "Backend & Distributed Systems": Server,
  "DevOps & Tooling": Terminal,
};

export const SkillsBentoSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["ALL", ...skillCategories.map((c) => c.category)];

  const filteredCategories = skillCategories
    .map((cat) => {
      if (selectedCategory !== "ALL" && cat.category !== selectedCategory) return null;
      const filteredItems = cat.items.filter((item) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.context?.toLowerCase().includes(q) ||
          item.proficiency?.toLowerCase().includes(q)
        );
      });
      if (filteredItems.length === 0) return null;
      return { ...cat, items: filteredItems };
    })
    .filter(Boolean);

  return (
    <section
      id="skills"
      className="py-10 sm:py-16 px-4 sm:px-10 lg:px-14 max-w-5xl mx-auto w-full space-y-7 sm:space-y-8"
    >
      {/* Framed Editorial Header */}
      <div className="editorial-header-box">
        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black tracking-[0.08em] sm:tracking-[0.12em] uppercase text-[#141416] dark:text-white">
          SKILLS
        </h2>
      </div>

      {/* Filter Bar + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-[11px] sm:text-xs font-extrabold tracking-[0.08em] uppercase">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`pb-1 border-b-2 transition-colors ${
                  isActive
                    ? "text-[#141416] dark:text-white border-[#f5a623]"
                    : "text-zinc-500 dark:text-zinc-400 border-transparent hover:text-[#141416] dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-60 shrink-0">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter skills..."
            className="w-full pl-9 pr-3 py-2 bg-white dark:bg-[#14151a] border border-zinc-300 dark:border-white/10 text-xs font-mono focus:border-[#f5a623] outline-none"
          />
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {filteredCategories.map((group, idx) => {
          const Icon = CATEGORY_ICONS[group.category] || Code2;
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white dark:bg-[#14151a] border border-zinc-200 dark:border-white/10 p-5 sm:p-6 space-y-4 shadow-xs"
            >
              <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-[#f5a623] text-[#141416] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display font-extrabold text-xs sm:text-sm uppercase tracking-wider">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-xs font-black text-[#f5a623]">
                  0{idx + 1}
                </span>
              </div>

              <div className="space-y-2.5">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="p-2.5 bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-white/5 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display font-bold text-xs text-[#141416] dark:text-white">
                        {item.name}
                      </span>
                      <div className="flex items-center gap-1 font-mono text-[10px]">
                        <span className="px-1.5 py-0.5 bg-[#f5a623] text-[#141416] font-extrabold">
                          {item.proficiency}
                        </span>
                        <span className="px-1.5 py-0.5 bg-[#141416] text-white font-bold">
                          {item.experienceYears}
                        </span>
                      </div>
                    </div>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-snug">
                      {item.context}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Link to Full Skills Page */}
      <div className="flex justify-center pt-1">
        <Link
          to="/skills"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141416] hover:bg-black text-white font-display font-extrabold text-xs uppercase tracking-wider transition-colors"
        >
          <span>OPEN FULL SKILLS MATRIX</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#f5a623]" />
        </Link>
      </div>
    </section>
  );
};

export default SkillsBentoSection;
