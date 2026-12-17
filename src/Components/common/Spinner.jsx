import React from "react";
import { cn } from "@/lib/utils";

export const Spinner = ({ className, size = "md", label = "Loading..." }) => {
  const sizeMap = {
    sm: "w-4 h-4 border",
    md: "w-6 h-6 border-2",
    lg: "w-8 h-8 border-2",
  };

  return (
    <div className={cn("flex flex-col items-center justify-center gap-3 p-8", className)}>
      <div
        className={cn(
          "rounded-full border-zinc-300 dark:border-zinc-700 border-t-[#f5a623] animate-spin",
          sizeMap[size]
        )}
      />
      {label && (
        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tracking-wider uppercase">
          {label}
        </span>
      )}
    </div>
  );
};

export const StreamLoader = () => {
  return (
    <div className="min-h-screen w-full bg-[#e6e7e9] dark:bg-[#0d0e11] text-[#141416] dark:text-zinc-100 relative overflow-hidden">
      {/* Top Streaming Amber Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-zinc-300/60 dark:bg-white/10 z-50 overflow-hidden">
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#f5a623] to-transparent animate-stream-slide" />
      </div>

      {/* Split Hero Stream Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[78vh] bg-white dark:bg-[#14151a] border-b border-zinc-200 dark:border-white/10">
        {/* Left Typography Skeleton */}
        <div className="flex flex-col justify-center px-4 sm:px-12 lg:px-16 xl:px-20 py-12 space-y-6">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 bg-[#f5a623] text-[#141416] font-display font-black text-xs flex items-center justify-center">
              EY
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#141416] text-white font-mono text-[10px] font-bold uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f5a623] animate-pulse" />
              <span>STREAMING PORTFOLIO</span>
            </span>
          </div>

          <div className="space-y-3">
            <div className="h-5 w-28 bg-zinc-200 dark:bg-white/10 animate-pulse" />
            <div className="h-12 sm:h-16 w-64 sm:w-80 bg-zinc-200 dark:bg-white/10 animate-pulse" />
            <div className="h-6 w-72 bg-[#f5a623]/30 animate-pulse" />
          </div>

          <div className="space-y-2 max-w-md">
            <div className="h-3.5 w-full bg-zinc-200 dark:bg-white/10 animate-pulse" />
            <div className="h-3.5 w-5/6 bg-zinc-200 dark:bg-white/10 animate-pulse" />
          </div>

          <div className="flex items-center gap-3 pt-1">
            <div className="h-10 w-40 rounded-full bg-[#f5a623]/60 animate-pulse" />
            <div className="h-10 w-24 rounded-full bg-zinc-200 dark:bg-white/10 animate-pulse" />
          </div>
        </div>

        {/* Right Portrait Skeleton */}
        <div className="relative h-[280px] sm:h-[360px] lg:h-auto bg-zinc-200 dark:bg-zinc-900 animate-pulse flex items-end p-5">
          <div className="h-7 w-40 rounded-full bg-[#141416]/40" />
        </div>
      </div>

      {/* Below Hero Stream Preview Skeleton */}
      <div className="lg:flex">
        <div className="hidden lg:block w-60 xl:w-64 h-48 bg-[#f5a623]/80 animate-pulse shrink-0" />
        <div className="flex-1 max-w-5xl mx-auto px-4 sm:px-10 lg:px-14 py-12 space-y-6">
          <div className="editorial-header-box">
            <div className="h-8 w-44 mx-auto bg-zinc-300 dark:bg-white/10 animate-pulse" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-32 bg-[#141416]/90 animate-pulse" />
            <div className="h-32 bg-white dark:bg-[#14151a] border border-zinc-200 dark:border-white/10 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};
