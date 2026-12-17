import React from "react";
import { Github, Linkedin, Send, Mail, ArrowUp, FileDown } from "lucide-react";

export const ModernFooter = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#141416] text-zinc-200 border-t border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-10 lg:px-14 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-[#f5a623] text-[#141416] font-display font-black text-xs flex items-center justify-center">
                EY
              </div>
              <span className="font-display font-black text-sm tracking-wider uppercase text-white">
                ELIAS YIRGA
              </span>
              <span className="text-zinc-600">//</span>
              <span className="font-mono text-xs font-bold text-[#f5a623]">
                SOFTWARE_ENGINEER
              </span>
            </div>
            <p className="text-xs text-zinc-400 max-w-md leading-relaxed">
              Computer Engineering graduate building real-time spatial dispatch systems, distributed backends, and high-performance web interfaces.
            </p>
          </div>

          {/* Quick Links & Socials */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://github.com/eliasyirga"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 bg-white/5 hover:bg-[#f5a623] hover:text-[#141416] text-zinc-300 transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/elias-yirga-079337439/"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 bg-white/5 hover:bg-[#f5a623] hover:text-[#141416] text-zinc-300 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://t.me/eliasy_1994"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 bg-white/5 hover:bg-[#f5a623] hover:text-[#141416] text-zinc-300 transition-colors"
              title="Telegram"
            >
              <Send className="w-4 h-4" />
            </a>
            <a
              href="mailto:eliasyirga575@gmail.com"
              className="p-2.5 bg-white/5 hover:bg-[#f5a623] hover:text-[#141416] text-zinc-300 transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="/Elias_Yirga_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#f5a623] hover:bg-[#e09612] text-[#141416] font-display font-extrabold text-xs uppercase tracking-wider transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>CV</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-zinc-500">
          <span>
            &copy; {new Date().getFullYear()} ELIAS YIRGA. ALL RIGHTS RESERVED.
          </span>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-[#f5a623] hover:text-[#141416] text-zinc-300 font-bold uppercase tracking-wider transition-colors"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default ModernFooter;
