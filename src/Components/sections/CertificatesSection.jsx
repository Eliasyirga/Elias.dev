import React, { useState } from "react";
import { motion } from "framer-motion";
import { certificates, testimonials } from "../../data/testimonials";
import { Star, Award, Maximize2, X, ShieldCheck } from "lucide-react";

export const CertificatesSection = () => {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section
      id="certificates"
      className="py-10 sm:py-16 px-4 sm:px-10 lg:px-14 max-w-5xl mx-auto w-full space-y-8 sm:space-y-10"
    >
      {/* Framed Editorial Header */}
      <div className="editorial-header-box">
        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black tracking-[0.08em] sm:tracking-[0.12em] uppercase text-[#141416] dark:text-white">
          TESTIMONIALS
        </h2>
      </div>

      {/* 2x2 Dark Charcoal Testimonial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {testimonials.map((item, idx) => {
          const initials = item.name
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="bg-[#141416] text-white p-5 sm:p-6 shadow-lg flex flex-col justify-between space-y-4 border border-white/5"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                {/* Square Initials Badge */}
                <div className="w-11 h-11 sm:w-14 sm:h-14 shrink-0 bg-[#f5a623] text-[#141416] font-display font-black text-base sm:text-lg flex items-center justify-center">
                  {initials}
                </div>

                <div className="space-y-1 min-w-0">
                  <h3 className="font-display text-sm sm:text-base font-extrabold text-[#f5a623]">
                    {item.name}
                  </h3>
                  <p className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider">
                    {item.role} • {item.organization}
                  </p>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans pt-1">
                    &ldquo;{item.comment}&rdquo;
                  </p>
                </div>
              </div>

              {/* 5 Amber Stars + Verified Tag */}
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <div className="flex items-center gap-1 text-[#f5a623]">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-[#f5a623]" />
                  ))}
                </div>
                <span className="font-mono text-[10px] text-zinc-400 uppercase">
                  VERIFIED ENDORSEMENT
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Verified Credentials Strip */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-[#141416] dark:text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-[#f5a623]" />
            <span>VERIFIED CREDENTIALS &amp; CERTIFICATIONS</span>
          </h3>
          <span className="font-mono text-[11px] text-zinc-500">
            {certificates.length} Accreditations
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certificates.map((cert) => {
            const imgSrc = cert.src || cert.image;
            return (
              <div
                key={cert.id}
                onClick={() => setActiveCert(cert)}
                className="bg-white dark:bg-[#14151a] border border-zinc-200 dark:border-white/10 p-4 cursor-pointer hover:border-[#f5a623] transition-all group space-y-2.5 shadow-xs"
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span className="font-bold text-[#141416] dark:text-zinc-200 truncate pr-2">
                    {cert.issuer}
                  </span>
                  <span className="shrink-0 text-[#f5a623] font-bold">{cert.date}</span>
                </div>

                <h4 className="font-display text-xs font-extrabold text-[#141416] dark:text-white group-hover:text-[#f5a623] transition-colors line-clamp-2">
                  {cert.title}
                </h4>

                {imgSrc && (
                  <div className="relative aspect-[16/10] bg-zinc-900 overflow-hidden">
                    <img
                      src={imgSrc}
                      alt={cert.title}
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-2.5 py-1 bg-[#f5a623] text-[#141416] font-mono text-[10px] font-extrabold uppercase flex items-center gap-1">
                        <Maximize2 className="w-3 h-3" />
                        <span>VIEW</span>
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>VERIFIED</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for Certificate */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="bg-white dark:bg-[#14151a] max-w-2xl w-full p-5 sm:p-6 space-y-4 shadow-2xl border border-zinc-200 dark:border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] text-[#f5a623] font-bold uppercase">
                  {activeCert.issuer} • {activeCert.date}
                </p>
                <h3 className="font-display text-lg font-extrabold text-[#141416] dark:text-white">
                  {activeCert.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveCert(null)}
                className="p-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-[#f5a623] hover:text-[#141416]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {(activeCert.src || activeCert.image) && (
              <img
                src={activeCert.src || activeCert.image}
                alt={activeCert.title}
                className="w-full max-h-[60vh] object-contain bg-zinc-950"
              />
            )}

            {activeCert.description && (
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {activeCert.description}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default CertificatesSection;
