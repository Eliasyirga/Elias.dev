import React, { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../../data/projects";
import { ArrowUpRight, ExternalLink, Github, FileCode } from "lucide-react";

export const BentoProjectsSection = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const categories = [
    "ALL",
    "DISTRIBUTED SYSTEMS",
    "FULL-STACK",
    "REALTIME",
    "MOBILE",
  ];

  const filteredProjects = projects.filter((project) => {
    if (selectedCategory === "ALL") return true;
    const cat = selectedCategory.toLowerCase();
    return (
      project.category?.toLowerCase().includes(cat) ||
      project.stack?.some((s) => s.toLowerCase().includes(cat))
    );
  });

  return (
    <section
      id="projects"
      className="py-10 sm:py-16 px-4 sm:px-10 lg:px-14 max-w-5xl mx-auto w-full space-y-7 sm:space-y-8"
    >
      {/* Framed Editorial Header */}
      <div className="editorial-header-box">
        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black tracking-[0.08em] sm:tracking-[0.12em] uppercase text-[#141416] dark:text-white">
          PORTFOLIO
        </h2>
      </div>

      {/* Centered Editorial Filter Bar */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-8 font-display text-[11px] sm:text-sm font-extrabold tracking-[0.1em] sm:tracking-[0.12em] uppercase">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`pb-1 transition-all duration-200 border-b-2 ${
                isActive
                  ? "text-[#141416] dark:text-white border-[#f5a623]"
                  : "text-zinc-400 dark:text-zinc-500 border-transparent hover:text-[#141416] dark:hover:text-zinc-200"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 2-Column Editorial Visual Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.2) }}
            className="bg-white dark:bg-[#14151a] border border-zinc-200/90 dark:border-white/10 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col overflow-hidden"
          >
            {/* Thumbnail or Editorial Placeholder */}
            {project.image ? (
              <div
                onClick={() => onSelectProject(project)}
                className="relative aspect-[16/10] bg-zinc-900 overflow-hidden cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#141416]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                  <span className="px-4 py-2 rounded-full bg-[#f5a623] text-[#141416] font-display font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-lg">
                    <FileCode className="w-3.5 h-3.5" />
                    <span>INSPECT RFC SPEC</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                {project.featured && (
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#f5a623] text-[#141416] font-mono text-[10px] font-extrabold uppercase tracking-wider">
                    FEATURED RFC
                  </span>
                )}
              </div>
            ) : (
              <div
                onClick={() => onSelectProject(project)}
                className="relative aspect-[16/10] bg-[#141416] p-6 flex flex-col justify-between overflow-hidden cursor-pointer border-b border-white/10"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 bg-[#f5a623] text-[#141416] font-mono text-[10px] font-extrabold uppercase tracking-wider">
                    GUBA TECHNOLOGIES
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400 uppercase">
                    {project.status || "PRODUCTION"}
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="font-display text-xl sm:text-2xl font-black text-white leading-tight group-hover:text-[#f5a623] transition-colors">
                    {project.title}
                  </div>
                  <div className="font-mono text-[11px] text-zinc-400 line-clamp-2">
                    {project.headline}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#f5a623] font-bold uppercase tracking-wider">
                  <FileCode className="w-3.5 h-3.5" />
                  <span>CLICK TO INSPECT ARCHITECTURE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            )}

            {/* Card Body */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400 uppercase tracking-wider">
                  <span>{project.category}</span>
                  <span>{project.year || "2026"}</span>
                </div>

                <h3
                  onClick={() => onSelectProject(project)}
                  className="font-display text-lg font-extrabold text-[#141416] dark:text-white group-hover:text-[#f5a623] transition-colors cursor-pointer flex items-center justify-between"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" />
                </h3>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed font-sans">
                  {project.headline}
                </p>
              </div>

              {/* Footer Links */}
              <div className="pt-3 border-t border-zinc-200 dark:border-white/10 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack?.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 font-mono text-[10px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {project.liveUrl && project.liveUrl !== "#" && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 text-zinc-500 hover:text-[#f5a623] transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {project.githubUrl && project.githubUrl !== "#" && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 text-zinc-500 hover:text-[#f5a623] transition-colors"
                      title="Source Code"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BentoProjectsSection;
