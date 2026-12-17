import React from "react";
import { motion } from "framer-motion";
import { FileDown, Terminal, ArrowDown, Github, Linkedin, Send } from "lucide-react";

export const HeroSection = ({ onSwitchToTerminal }) => {
  const scrollToAbout = (e) => {
    e.preventDefault();
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[88vh] lg:min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-[#14151a] border-b border-zinc-200 dark:border-white/10 overflow-hidden"
    >
      {/* Left 50%: Editorial Typography & CTA */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col justify-center px-4 sm:px-12 lg:px-16 xl:px-20 py-10 sm:py-14 lg:py-20 space-y-5 sm:space-y-6"
      >
        <div className="space-y-3">
          <p className="font-display text-lg sm:text-xl font-extrabold tracking-wide uppercase text-[#141416] dark:text-zinc-200">
            HI THERE!
          </p>

          <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight uppercase leading-[0.95] text-[#141416] dark:text-white">
            I&apos;M <span className="text-[#f5a623]">ELIAS</span>
          </h1>

          <div className="inline-block bg-[#f5a623] text-[#141416] px-3 py-1 font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-wider">
            FULL-STACK SOFTWARE ENGINEER / COMPUTER ENGINEER
          </div>
        </div>

        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md font-sans">
          Computer Engineering graduate from Bahir Dar University specializing in distributed web architectures, real-time PostGIS spatial dispatch systems, and high-performance React user interfaces.
        </p>

        {/* Primary & Secondary Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#about"
            onClick={scrollToAbout}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f5a623] hover:bg-[#e09612] text-[#141416] font-display font-extrabold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            <span>MORE ABOUT ME</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>

          <a
            href="/Elias_Yirga_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-zinc-300 dark:border-white/15 text-[#141416] dark:text-zinc-200 hover:border-[#f5a623] hover:text-[#f5a623] font-mono font-bold text-xs uppercase tracking-wider transition-colors"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>

          {onSwitchToTerminal && (
            <button
              onClick={onSwitchToTerminal}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-[#141416] dark:hover:text-white hover:border-zinc-400 font-mono text-xs uppercase tracking-wider transition-colors"
              title="Launch Interactive Terminal Mode"
            >
              <Terminal className="w-3.5 h-3.5 text-[#f5a623]" />
              <span>CLI</span>
            </button>
          )}
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3 pt-2 text-zinc-500 dark:text-zinc-400">
          <a
            href="https://github.com/eliasyirga"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full border border-zinc-200 dark:border-white/10 hover:border-[#f5a623] hover:text-[#f5a623] transition-colors"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/elias-yirga-44a19b2a7"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full border border-zinc-200 dark:border-white/10 hover:border-[#f5a623] hover:text-[#f5a623] transition-colors"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://t.me/Elawazza"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full border border-zinc-200 dark:border-white/10 hover:border-[#f5a623] hover:text-[#f5a623] transition-colors"
            title="Telegram @Elawazza"
          >
            <Send className="w-4 h-4" />
          </a>
          <span className="text-[11px] font-mono text-zinc-400 ml-1">
            Addis Ababa / Remote (UTC+3)
          </span>
        </div>
      </motion.div>

      {/* Right 50%: Full-Bleed Editorial Portrait */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="relative h-[300px] sm:h-[400px] lg:h-auto lg:min-h-full bg-[#e6e7e9] dark:bg-zinc-900 overflow-hidden group"
      >
        <img
          src="/vv.webp"
          alt="Elias Yirga"
          className="w-full h-full object-cover object-top grayscale contrast-115 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

        {/* Minimal Availability Pill */}
        <div className="absolute bottom-5 left-5 px-3.5 py-1.5 rounded-full bg-[#141416]/85 backdrop-blur-md text-white font-mono text-[11px] flex items-center gap-2 border border-white/15">
          <span className="w-2 h-2 rounded-full bg-[#f5a623] animate-pulse" />
          <span>AVAILABLE FOR ROLES</span>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
