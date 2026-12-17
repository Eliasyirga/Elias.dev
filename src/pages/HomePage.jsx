import React, { useState, useEffect } from "react";
import { TerminalCommandView } from "../Components/features/terminal/TerminalCommandView";
import { EditorialSidebar } from "../Components/layout/EditorialSidebar";
import { ModernFooter } from "../Components/layout/ModernFooter";
import { HeroSection } from "../Components/sections/HeroSection";
import { AboutSection } from "../Components/sections/AboutSection";
import { BentoProjectsSection } from "../Components/sections/BentoProjectsSection";
import { SkillsBentoSection } from "../Components/sections/SkillsBentoSection";
import { ExperienceTimelineSection } from "../Components/sections/ExperienceTimelineSection";
import { CertificatesSection } from "../Components/sections/CertificatesSection";
import { ContactSection } from "../Components/sections/ContactSection";
import { ProjectModal } from "../Components/features/ProjectModal";
import { CommandPalette } from "../Components/features/command-palette/CommandPalette";
import { LayoutGrid, Terminal } from "lucide-react";

export const HomePage = () => {
  // layoutMode: "stream" (default streamline scroll portfolio) | "terminal" (desktop interactive terminal)
  const [layoutMode, setLayoutMode] = useState("stream");
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth < 768;
    }
    return false;
  });

  // Track window resizing for mobile responsiveness
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        // Mobile only allows streamline portfolio
        setLayoutMode("stream");
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Global hotkey listener for Cmd+K / Ctrl+K and custom event
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };

    const handleCustomOpen = () => setCommandPaletteOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, []);

  // When on mobile, always force stream mode
  const effectiveMode = isMobile ? "stream" : layoutMode;

  return (
    <div className="relative selection:bg-[#f5a623] selection:text-[#141416]">
      {/* View Mode Switcher Floating Pill: ONLY on desktop (hidden on mobile) */}
      {!isMobile && (
        <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-[99990] hidden md:flex items-center gap-1 p-1.5 rounded-full bg-[#141416] border border-white/15 shadow-2xl font-display text-[10px] sm:text-[11px] select-none">
          {/* Classic Scroll Stream */}
          <button
            onClick={() => setLayoutMode("stream")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all duration-200 uppercase tracking-wider ${
              effectiveMode === "stream"
                ? "bg-[#f5a623] text-[#141416] font-extrabold shadow-sm"
                : "text-zinc-400 hover:text-white font-bold"
            }`}
            title="Standard Streamline Portfolio View"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>STREAM</span>
          </button>

          {/* Interactive Terminal Command Mode */}
          <button
            onClick={() => setLayoutMode("terminal")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all duration-200 uppercase tracking-wider ${
              effectiveMode === "terminal"
                ? "bg-[#f5a623] text-[#141416] font-extrabold shadow-sm"
                : "text-zinc-400 hover:text-white font-bold"
            }`}
            title="Interactive Developer Terminal Command Mode"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>TERMINAL</span>
          </button>
        </div>
      )}

      {/* Render selected experience */}
      {effectiveMode === "terminal" ? (
        <TerminalCommandView
          onSwitchToStream={() => setLayoutMode("stream")}
          onSelectProject={(p) => setActiveProjectModal(p)}
        />
      ) : (
        <div className="min-h-screen w-full overflow-x-clip bg-[#e6e7e9] dark:bg-[#0d0e11] text-[#141416] dark:text-zinc-100 relative">
          {/* Full-Width Split 50/50 Editorial Hero (No Sidebar) */}
          <HeroSection
            onSwitchToTerminal={!isMobile ? () => setLayoutMode("terminal") : undefined}
          />

          {/* Below Hero: Sticky/Pinned Left Amber Sidebar + Main Content */}
          <div className="lg:flex items-stretch">
            <EditorialSidebar
              sticky
              onOpenCommandPalette={() => setCommandPaletteOpen(true)}
              onSwitchToTerminal={!isMobile ? () => setLayoutMode("terminal") : undefined}
            />

            <div className="flex-1 min-w-0">
              <main className="divide-y divide-zinc-300/70 dark:divide-white/10">
                <AboutSection />
                <ExperienceTimelineSection />
                <SkillsBentoSection />
                <BentoProjectsSection onSelectProject={(p) => setActiveProjectModal(p)} />
                <CertificatesSection />
                <ContactSection />
              </main>

              <ModernFooter />
            </div>
          </div>
        </div>
      )}

      {/* Project Modal for interactive RFC exploration */}
      {activeProjectModal && (
        <ProjectModal
          project={activeProjectModal}
          onClose={() => setActiveProjectModal(null)}
        />
      )}

      {/* Global Command Palette */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSwitchToTerminal={!isMobile ? () => setLayoutMode("terminal") : undefined}
      />
    </div>
  );
};

export default HomePage;
