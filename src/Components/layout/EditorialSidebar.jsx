import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import {
  Home,
  User,
  Briefcase,
  Code2,
  LayoutGrid,
  MessageSquareQuote,
  Send,
  Search,
  Sun,
  Moon,
  Terminal,
  Menu,
  X,
  FileDown,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "hero", label: "HOME", href: "#hero", icon: Home },
  { id: "about", label: "ABOUT ME", href: "#about", icon: User },
  { id: "experience", label: "RESUME", href: "#experience", icon: Briefcase },
  { id: "skills", label: "SKILLS", href: "#skills", icon: Code2 },
  { id: "projects", label: "PORTFOLIO", href: "#projects", icon: LayoutGrid },
  { id: "certificates", label: "TESTIMONIALS", href: "#certificates", icon: MessageSquareQuote },
  { id: "contact", label: "CONTACT", href: "#contact", icon: Send },
];

export const EditorialSidebar = ({ onOpenCommandPalette, onSwitchToTerminal, sticky = false }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const navigate = useNavigate();
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (location.pathname === "/skills") {
      setActiveSection("skills");
      return;
    }
    if (location.pathname !== "/") {
      setActiveSection("");
      return;
    }

    const handleScroll = () => {
      const scrollPos = window.scrollY + 260;
      for (const item of NAV_ITEMS) {
        if (!item.href) continue;
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setMobileOpen(false);

    if (item.route) {
      navigate(item.route);
      return;
    }

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const target = document.querySelector(item.href);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }

    const target = document.querySelector(item.href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside
        className={`hidden lg:flex flex-col w-60 xl:w-64 shrink-0 h-screen bg-[#f5a623] text-[#141416] select-none shadow-xl z-30 ${
          sticky ? "sticky top-0" : "fixed top-0 left-0"
        }`}
      >
        {/* Top Square Portrait */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
          className="block w-full aspect-square overflow-hidden bg-zinc-900 relative group"
        >
          <img
            src="/vv.webp"
            alt="Elias Yirga"
            className="w-full h-full object-cover object-top grayscale contrast-115 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
          />
          <div className="absolute inset-x-0 bottom-0 h-1 bg-[#f5a623]" />
        </a>

        {/* Amber Navigation Links with Dotted Connectors */}
        <nav className="flex-1 flex flex-col items-center justify-center px-6 py-4 overflow-y-auto">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <React.Fragment key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`py-2 text-xs font-extrabold tracking-[0.18em] uppercase transition-all duration-200 ${
                    isActive
                      ? "text-white scale-105 drop-shadow-xs"
                      : "text-[#141416]/85 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
                {idx < NAV_ITEMS.length - 1 && (
                  <span
                    className="h-3.5 border-l border-dotted border-[#141416]/35"
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Bottom Utility Strip */}
        <div className="px-4 py-3 border-t border-black/10 bg-black/5 flex items-center justify-between gap-1.5">
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#141416]/10 hover:bg-[#141416] hover:text-white text-[#141416] text-[11px] font-mono font-bold transition-colors"
            title="Command Palette (⌘K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span>⌘K</span>
          </button>

          <div className="flex items-center gap-1">
            {onSwitchToTerminal && (
              <button
                onClick={onSwitchToTerminal}
                className="p-1.5 rounded-lg bg-[#141416]/10 hover:bg-[#141416] hover:text-white text-[#141416] transition-colors"
                title="Terminal Mode"
              >
                <Terminal className="w-3.5 h-3.5" />
              </button>
            )}
            <a
              href="/Elias_Yirga_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-[#141416]/10 hover:bg-[#141416] hover:text-white text-[#141416] transition-colors"
              title="Download CV"
            >
              <FileDown className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-[#141416]/10 hover:bg-[#141416] hover:text-white text-[#141416] transition-colors"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Top Bar (< lg) */}
      <header className="lg:hidden sticky top-0 z-50 w-full bg-[#f5a623] text-[#141416] shadow-md">
        <div className="flex items-center justify-between px-4 py-2.5">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
            className="flex items-center gap-2.5"
          >
            <img
              src="/vv.webp"
              alt="Elias Yirga"
              className="w-8 h-8 rounded-full object-cover object-top grayscale border-2 border-[#141416]/20"
            />
            <span className="font-display font-black text-sm tracking-wider uppercase">
              ELIAS YIRGA
            </span>
          </a>

          <div className="flex items-center gap-1.5">
            <button
              onClick={onOpenCommandPalette}
              className="p-2 rounded-lg bg-[#141416]/10 hover:bg-[#141416]/20"
              aria-label="Open Search"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-[#141416]/10 hover:bg-[#141416]/20"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg bg-[#141416] text-white"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="bg-[#141416] text-white px-4 py-3 flex flex-col gap-1 border-t border-white/10">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.route || item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-bold tracking-widest uppercase transition-colors ${
                    isActive
                      ? "bg-[#f5a623] text-[#141416]"
                      : "text-zinc-300 hover:bg-white/10"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </span>
                  <span>→</span>
                </a>
              );
            })}
            <a
              href="/Elias_Yirga_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-[#f5a623] text-[#141416] text-xs font-extrabold tracking-widest uppercase"
            >
              <FileDown className="w-4 h-4" />
              <span>DOWNLOAD CV</span>
            </a>
          </div>
        )}
      </header>

      {/* Floating Right Amber Icon Rail (Desktop / Tablet) */}
      <div className="hidden md:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-1.5 py-2.5 px-1.5 rounded-full bg-[#f5a623] shadow-xl border border-black/10">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.route || item.href}
              onClick={(e) => handleNavClick(e, item)}
              title={item.label}
              className={`p-2 rounded-full transition-all duration-200 ${
                isActive
                  ? "bg-[#141416] text-[#f5a623] scale-110 shadow-sm"
                  : "text-[#141416]/80 hover:text-white hover:bg-[#141416]/20"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
            </a>
          );
        })}
      </div>
    </>
  );
};

export default EditorialSidebar;
