import React from "react";
import { Link } from "react-router-dom";
import { EditorialSidebar } from "../Components/layout/EditorialSidebar";
import { ModernFooter } from "../Components/layout/ModernFooter";
import { ArrowLeft, Terminal } from "lucide-react";

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen w-full bg-[#e6e7e9] dark:bg-[#0d0e11] text-[#141416] dark:text-zinc-100">
      <EditorialSidebar />

      <div className="lg:pl-60 xl:pl-64 min-h-screen flex flex-col justify-between">
        <main className="flex-1 flex items-center justify-center px-6 py-24">
          <div className="max-w-lg w-full bg-white dark:bg-[#14151a] border border-zinc-200 dark:border-white/10 p-8 sm:p-10 text-center space-y-5 shadow-md">
            <div className="inline-flex p-3 bg-[#141416] text-[#f5a623]">
              <Terminal className="w-6 h-6" />
            </div>

            <div className="editorial-header-box">
              <h1 className="font-display text-2xl sm:text-4xl font-black tracking-[0.08em] sm:tracking-[0.12em] uppercase">
                404 — NOT FOUND
              </h1>
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              The requested route is not part of the active portfolio routing table.
            </p>

            <div className="pt-2">
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f5a623] hover:bg-[#e09612] text-[#141416] font-display font-extrabold text-xs uppercase tracking-wider transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>RETURN HOME</span>
              </Link>
            </div>
          </div>
        </main>

        <ModernFooter />
      </div>
    </div>
  );
};

export default NotFoundPage;
