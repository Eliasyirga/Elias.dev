import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, Copy, Check, Github, Linkedin, Phone } from "lucide-react";

export const ContactSection = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const copyEmail = () => {
    navigator.clipboard.writeText("eliasyirga575@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-10 sm:py-16 px-4 sm:px-10 lg:px-14 max-w-5xl mx-auto w-full space-y-8 sm:space-y-10"
    >
      {/* Framed Editorial Header */}
      <div className="editorial-header-box">
        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black tracking-[0.08em] sm:tracking-[0.12em] uppercase text-[#141416] dark:text-white">
          CONTACT
        </h2>
      </div>

      {/* Intro Headline */}
      <div className="space-y-2">
        <p className="text-lg sm:text-2xl text-[#141416] dark:text-white font-sans">
          Feel <strong className="font-extrabold">free</strong> to contact me!
        </p>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
          Open for full-time software engineering roles, distributed systems architecture, and modern full-stack web platforms.
        </p>
      </div>

      {/* 2-Column Editorial Channels + Form */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left: Direct Channels */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white dark:bg-[#14151a] border border-zinc-200 dark:border-white/10 p-5 space-y-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#f5a623] text-[#141416] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] text-zinc-400 uppercase">DIRECT EMAIL</div>
                <div className="font-mono text-xs font-bold text-[#141416] dark:text-white break-all">
                  eliasyirga575@gmail.com
                </div>
              </div>
            </div>
            <button
              onClick={copyEmail}
              className="w-full py-2 px-3 bg-[#141416] hover:bg-black text-white font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#f5a623]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "EMAIL COPIED" : "COPY EMAIL ADDRESS"}</span>
            </button>
          </div>

          <div className="bg-white dark:bg-[#14151a] border border-zinc-200 dark:border-white/10 p-5 space-y-3 shadow-xs">
            <div className="font-mono text-[10px] text-zinc-400 uppercase">SOCIAL &amp; DIRECT LINKS</div>
            <div className="grid grid-cols-3 gap-2 font-mono text-xs">
              <a
                href="https://github.com/eliasyirga"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 py-3 border border-zinc-200 dark:border-white/10 hover:border-[#f5a623] hover:text-[#f5a623] text-zinc-700 dark:text-zinc-300 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span className="text-[10px] font-bold">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/elias-yirga-079337439/"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 py-3 border border-zinc-200 dark:border-white/10 hover:border-[#f5a623] hover:text-[#f5a623] text-zinc-700 dark:text-zinc-300 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span className="text-[10px] font-bold">LinkedIn</span>
              </a>
              <a
                href="https://t.me/eliasy_1994"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 py-3 border border-zinc-200 dark:border-white/10 hover:border-[#f5a623] hover:text-[#f5a623] text-zinc-700 dark:text-zinc-300 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span className="text-[10px] font-bold">Telegram</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Message Form */}
        <div className="lg:col-span-7 bg-white dark:bg-[#14151a] border border-zinc-200 dark:border-white/10 p-6 sm:p-8 shadow-xs">
          {formSubmitted ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#f5a623] text-[#141416] flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#141416] dark:text-white">
                Message Received!
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-sm mx-auto">
                Thank you, {formData.name || "friend"}. I will reply to {formData.email || "your email"} promptly.
              </p>
              <button
                onClick={() => {
                  setFormSubmitted(false);
                  setFormData({ name: "", email: "", message: "" });
                }}
                className="px-5 py-2.5 rounded-full bg-[#f5a623] text-[#141416] font-display font-extrabold text-xs uppercase tracking-wider"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold uppercase text-zinc-500">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Sarah Jenkins"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-[#141416] dark:text-white focus:border-[#f5a623] outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold uppercase text-zinc-500">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-[#141416] dark:text-white focus:border-[#f5a623] outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-mono text-[10px] font-bold uppercase text-zinc-500">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell me about your project, team, or role..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-[#141416] dark:text-white focus:border-[#f5a623] outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#f5a623] hover:bg-[#e09612] text-[#141416] font-display font-extrabold text-xs uppercase tracking-wider shadow-md transition-all active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                <span>SEND MESSAGE</span>
              </button>
            </form>
          )}
        </div>
      </motion.div>

      {/* Signature Editorial Sign-off */}
      <div className="pt-8 text-center">
        <p className="font-display text-sm sm:text-base font-black tracking-[0.22em] uppercase text-[#141416] dark:text-white">
          THANKS FOR PATIENCE!
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
