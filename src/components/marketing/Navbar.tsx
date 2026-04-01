"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-8 transition-all duration-300">
      <div className="max-w-6xl mx-auto glass-premium rounded-[32px] px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-950 rounded-2xl flex items-center justify-center shadow-xl">
             <span className="text-white font-black text-xl">N</span>
          </div>
          <span className="text-xl font-black text-slate-950 tracking-tighter">NUTRIBYTE</span>
        </div>

        <div className="hidden lg:flex items-center gap-10 font-black text-[10px] text-slate-400 uppercase tracking-[0.3em]">
          <a href="#" className="hover:text-brand-600 transition-colors">Platform</a>
          <a href="#" className="hover:text-brand-600 transition-colors">Privacy</a>
          <a href="#" className="hover:text-brand-600 transition-colors">Engine</a>
        </div>

        <Button className="bg-brand-600 text-white hover:bg-brand-700 rounded-2xl px-6 py-6 font-bold text-xs gap-2 group shadow-premium">
          <span className="hidden md:inline">GET NUTRIBYTE</span>
          <span className="md:hidden">GET APP</span>
          <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
        </Button>
      </div>
    </nav>
  );
};
