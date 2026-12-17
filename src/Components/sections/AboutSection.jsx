import React from "react";
import { motion } from "framer-motion";
import { Layers, Database, Cpu } from "lucide-react";

export const AboutSection = () => {
  const stats = [
    { value: "4+", label: "YEARS EXPERIENCE" },
    { value: "8+", label: "PROJECTS DONE" },
    { value: "99.98%", label: "SYSTEM UPTIME" },
    { value: "B.SC.", label: "COMPUTER ENG." },
  ];

  const services = [
    {
      title: "FULL-STACK WEB",
      desc: "Architecting responsive React & Next.js interfaces backed by performant Node.js REST & WebSocket APIs.",
      icon: Layers,
    },
    {
      title: "SPATIAL & DATA",
      desc: "Designing normalized PostgreSQL schemas, PostGIS geospatial bounding queries, and Redis caching pipelines.",
      icon: Database,
    },
    {
      title: "DEVOPS & CLOUD",
      desc: "Containerized Docker workflows, automated CI/CD pipelines, and low-latency distributed infrastructure.",
      icon: Cpu,
    },
  ];

  return (
    <section
      id="about"
      className="py-10 sm:py-16 px-4 sm:px-10 lg:px-14 max-w-5xl mx-auto w-full space-y-7 sm:space-y-8"
    >
      {/* Framed Editorial Header */}
      <div className="editorial-header-box">
        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black tracking-[0.08em] sm:tracking-[0.12em] uppercase text-[#141416] dark:text-white">
          ABOUT ME
        </h2>
      </div>

      {/* Intro Copy */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="space-y-2.5"
      >
        <p className="text-base sm:text-xl text-[#141416] dark:text-zinc-100 font-sans">
          I&apos;m <strong className="font-extrabold">Elias Yirga</strong>, Full-Stack Software Engineer
        </p>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl font-sans">
          A Computer Engineering graduate from Bahir Dar University with 4+ years of hands-on production engineering. I bridge robust backend concurrency—such as{" "}
          <strong className="text-[#141416] dark:text-zinc-200">BahirLink</strong> real-time municipal dispatch and{" "}
          <strong className="text-[#141416] dark:text-zinc-200">Jobify</strong> aggregation systems—with clean, accessible frontend craftsmanship.
        </p>
      </motion.div>

      {/* 2-Column Split: 2x2 Dark Charcoal Stats + "What I Do?" */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
      >
        {/* Left: 2x2 Dark Charcoal Stats Grid */}
        <div className="lg:col-span-7 bg-[#141416] text-white rounded-sm shadow-xl overflow-hidden grid grid-cols-2">
          {stats.map((stat, idx) => {
            const borderClasses = [
              "border-r border-b border-dashed border-white/20",
              "border-b border-dashed border-white/20",
              "border-r border-dashed border-white/20",
              "",
            ][idx];

            return (
              <div
                key={stat.label}
                className={`p-5 sm:p-8 lg:p-10 flex flex-col items-center justify-center text-center space-y-1.5 ${borderClasses}`}
              >
                <span className="font-display text-2xl sm:text-4xl lg:text-5xl font-black text-[#f5a623] tracking-tight tabular-nums">
                  {stat.value}
                </span>
                <span className="font-mono text-[9px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase text-zinc-300">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right: "What I Do?" */}
        <div className="lg:col-span-5 space-y-5">
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#141416] dark:text-white tracking-tight">
            What I Do?
          </h3>

          <div className="space-y-5">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#14151a] flex items-center justify-center shrink-0 group-hover:border-[#f5a623] transition-colors shadow-xs">
                    <Icon className="w-5 h-5 text-[#141416] dark:text-zinc-200 group-hover:text-[#f5a623] transition-colors stroke-[1.6]" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#141416] dark:text-white">
                      {service.title}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                      {service.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
