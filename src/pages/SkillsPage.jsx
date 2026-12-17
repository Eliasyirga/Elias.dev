import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { EditorialSidebar } from "../Components/layout/EditorialSidebar";
import { ModernFooter } from "../Components/layout/ModernFooter";
import { CommandPalette } from "../Components/features/command-palette/CommandPalette";
import { skillCategories } from "../data/skills";
import { ArrowLeft, Search, Code2, Layers, Server, Terminal } from "lucide-react";

const CATEGORY_ICONS = {
  "Languages & Core": Code2,
  "Frontend Architecture": Layers,
  "Backend & Distributed Systems": Server,
  "DevOps & Tooling": Terminal,
};

export const SkillsPage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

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

  const totalSkills = skillCategories.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <div className="min-h-screen w-full bg-[#e6e7e9] dark:bg-[#0d0e11] text-[#141416] dark:text-zinc-100">
      <EditorialSidebar onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

      <div className="lg:pl-60 xl:pl-64 min-h-screen flex flex-col justify-between overflow-x-hidden">
        <main className="max-w-5xl mx-auto w-full px-4 sm:px-10 lg:px-14 py-10 sm:py-16 space-y-8 sm:space-y-10">
          {/* Back Link */}
          <div>
            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#14151a] border border-zinc-300 dark:border-white/10 text-xs font-mono font-bold uppercase tracking-wider hover:border-[#f5a623] hover:text-[#f5a623] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>BACK TO HOME</span>
            </button>
          </div>

          {/* Framed Editorial Header */}
          <div className="editorial-header-box">
            <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black tracking-[0.08em] sm:tracking-[0.12em] uppercase text-[#141416] dark:text-white">
              SKILLS &amp; STACK
            </h1>
          </div>

          {/* Dark Charcoal Summary Bar */}
          <div className="bg-[#141416] text-white grid grid-cols-2 sm:grid-cols-4 shadow-lg">
            {[
              { val: `${skillCategories.length}`, label: "CORE DOMAINS" },
              { val: `${totalSkills}+`, label: "TECHNOLOGIES" },
              { val: "4+ YRS", label: "PRODUCTION EXP" },
              { val: "FULL-STACK", label: "ARCHITECTURE" },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={`p-4 sm:p-6 text-center space-y-1 ${
                  idx < 3 ? "border-r border-dashed border-white/15" : ""
                } ${idx < 2 ? "border-b sm:border-b-0 border-dashed border-white/15" : ""}`}
              >
                <div className="font-display text-xl sm:text-3xl font-black text-[#f5a623]">
                  {stat.val}
                </div>
                <div className="font-mono text-[9px] sm:text-[10px] tracking-[0.12em] text-zinc-400 uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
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

            <div className="relative w-full md:w-64 shrink-0">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skill (e.g. React, Redis)..."
                className="w-full pl-9 pr-3 py-2 bg-white dark:bg-[#14151a] border border-zinc-300 dark:border-white/10 text-xs font-mono focus:border-[#f5a623] outline-none"
              />
            </div>
          </div>

          {/* Skills Domain Grid */}
          {filteredCategories.length === 0 ? (
            <div className="bg-white dark:bg-[#14151a] border border-zinc-200 dark:border-white/10 p-10 text-center space-y-2">
              <p className="font-display font-bold text-sm uppercase">No matching skills found</p>
              <button
                onClick={() => {
                  setSelectedCategory("ALL");
                  setSearchQuery("");
                }}
                className="px-4 py-1.5 rounded-full bg-[#f5a623] text-[#141416] font-mono text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCategories.map((group, idx) => {
                const Icon = CATEGORY_ICONS[group.category] || Code2;
                return (
                  <motion.div
                    key={group.category}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="bg-white dark:bg-[#14151a] border border-zinc-200 dark:border-white/10 p-5 sm:p-6 space-y-4 shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-3 pb-3 border-b border-zinc-200 dark:border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-[#f5a623] text-[#141416] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h2 className="font-display font-extrabold text-sm uppercase tracking-wider">
                            {group.category}
                          </h2>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                            {group.description}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-black text-[#f5a623]">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {group.items.map((item) => (
                        <div
                          key={item.name}
                          className="p-3 bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-white/5 space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-display font-extrabold text-xs sm:text-sm text-[#141416] dark:text-white">
                              {item.name}
                            </span>
                            <div className="flex items-center gap-1.5 font-mono text-[10px]">
                              <span className="px-2 py-0.5 bg-[#f5a623] text-[#141416] font-extrabold">
                                {item.proficiency}
                              </span>
                              <span className="px-2 py-0.5 bg-[#141416] text-white font-bold">
                                {item.experienceYears}
                              </span>
                            </div>
                          </div>
                          <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            {item.context}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </main>

        <ModernFooter />
      </div>

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
    </div>
  );
};

export default SkillsPage;
