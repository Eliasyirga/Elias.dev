import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { EditorialSidebar } from "../Components/layout/EditorialSidebar";
import { ModernFooter } from "../Components/layout/ModernFooter";
import { skillCategories } from "../data/skills";
import { experience, education } from "../data/experience";
import { ArrowLeft, FileDown, Mail, ArrowUpRight, Layers, Briefcase, GraduationCap } from "lucide-react";

export const AboutPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#e6e7e9] dark:bg-[#0d0e11] text-[#141416] dark:text-zinc-100">
      <EditorialSidebar />

      <div className="lg:pl-60 xl:pl-64 min-h-screen flex flex-col justify-between overflow-x-hidden">
        <main className="max-w-5xl mx-auto w-full px-4 sm:px-10 lg:px-14 py-10 sm:py-16 space-y-10 sm:space-y-14">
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

          {/* Framed Header */}
          <div className="editorial-header-box">
            <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black tracking-[0.08em] sm:tracking-[0.12em] uppercase text-[#141416] dark:text-white">
              ENGINEER DOSSIER
            </h1>
          </div>

          {/* Summary */}
          <section className="bg-white dark:bg-[#14151a] border border-zinc-200 dark:border-white/10 p-6 sm:p-8 space-y-5 shadow-xs">
            <span className="inline-block bg-[#f5a623] text-[#141416] px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-wider">
              ELIAS YIRGA — FULL-STACK &amp; DISTRIBUTED SYSTEMS
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#141416] dark:text-white leading-tight">
              Building reliable distributed services and zero-latency user interfaces.
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
              I am a full-stack engineer and Computer Engineering graduate from Bahir Dar University specializing in scalable backend data layers (PostgreSQL, PostGIS, Node.js, Redis) and modern frontend architecture (React, Next.js, Flutter).
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="/Elias_Yirga_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f5a623] hover:bg-[#e09612] text-[#141416] font-display font-extrabold text-xs uppercase tracking-wider transition-colors"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>DOWNLOAD CV</span>
              </a>
              <a
                href="mailto:eliasyirga575@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141416] text-white hover:bg-black font-mono text-xs font-bold transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#f5a623]" />
                <span>eliasyirga575@gmail.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </section>

          {/* Technical Domain Matrix */}
          <section className="space-y-6">
            <h3 className="font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.12em] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#f5a623]" />
              <span>TECHNICAL CAPABILITY MATRIX</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {skillCategories.map((group, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-[#14151a] border border-zinc-200 dark:border-white/10 p-6 space-y-4 shadow-xs"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-white/10">
                    <h4 className="font-display font-extrabold text-sm uppercase tracking-wider">
                      {group.category}
                    </h4>
                    <span className="font-mono text-xs font-bold text-[#f5a623]">0{idx + 1}</span>
                  </div>
                  <div className="space-y-2.5">
                    {group.items.map((item, itemIdx) => (
                      <div
                        key={itemIdx}
                        className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#141416] dark:text-zinc-200">{item.name}</span>
                          <span className="font-mono text-[10px] bg-[#f5a623]/20 text-[#141416] dark:text-[#f5a623] px-1.5 py-0.5 font-bold">
                            {item.experienceYears}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                          {item.context}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience & Education */}
          <section className="space-y-6">
            <h3 className="font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.12em] flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#f5a623]" />
              <span>EXPERIENCE &amp; EDUCATION</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {experience.map((exp) => (
                <div
                  key={exp.id}
                  className="bg-[#141416] text-white p-6 space-y-3 shadow-md"
                >
                  <span className="inline-block bg-[#f5a623] text-[#141416] px-2.5 py-0.5 font-mono text-[10px] font-extrabold">
                    {exp.period}
                  </span>
                  <div>
                    <h4 className="font-display text-base font-extrabold">{exp.role}</h4>
                    <p className="font-mono text-xs text-zinc-400">
                      {exp.company} • {exp.location}
                    </p>
                  </div>
                  <ul className="space-y-1.5 text-xs text-zinc-300">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#f5a623] font-bold">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="bg-white dark:bg-[#14151a] border border-zinc-200 dark:border-white/10 p-6 space-y-3 shadow-xs"
                >
                  <span className="inline-block bg-[#f5a623] text-[#141416] px-2.5 py-0.5 font-mono text-[10px] font-extrabold">
                    {edu.period}
                  </span>
                  <div>
                    <h4 className="font-display text-base font-extrabold flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-[#f5a623]" />
                      <span>{edu.degree}</span>
                    </h4>
                    <p className="font-mono text-xs text-zinc-500">
                      {edu.institution} • {edu.location}
                    </p>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {edu.highlights[0]}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </main>

        <ModernFooter />
      </div>
    </div>
  );
};

export default AboutPage;
