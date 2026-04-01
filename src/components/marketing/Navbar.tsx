"use client";

import { useState } from "react";
import Image from "next/image";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Platform", href: "#" },
  { name: "Privacy", href: "#" },
  { name: "Engine", href: "#" },
  { name: "Roadmap", href: "#" },
];

export const Navbar = () => {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  return (
    <nav className="fixed top-0 left-0 right-0 z-100 px-6 py-6 md:py-8 transition-all duration-300">
      <div className="max-w-6xl mx-auto glass-premium rounded-[32px] px-6 md:px-8 py-3 flex items-center justify-between border-white/20">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="relative w-10 h-10">
             <Image 
                src="/nutribyte-logo-symbol.png" 
                alt="NutriByte Symbol" 
                fill 
                className="object-contain group-hover:rotate-12 transition-transform duration-500"
                priority
             />
          </div>
          <div className="relative h-6 w-32 hidden sm:block opacity-90 group-hover:opacity-100 transition-opacity">
             <Image 
                src="/nutribyte-logo-name.png" 
                alt="NutriByte" 
                fill 
                className="object-contain"
                priority
             />
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-8 text-[10px] uppercase tracking-[0.25em] font-black">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onMouseEnter={() => setHoveredLink(link.name)}
              onMouseLeave={() => setHoveredLink(null)}
              className="relative py-2 text-slate-400 hover:text-slate-950 transition-colors duration-300"
            >
              {link.name}
              {hoveredLink === link.name && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-500 rounded-full"
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>

        <Button className="bg-slate-950 text-white hover:bg-brand-600 rounded-2xl px-6 py-6 font-bold text-xs gap-3 group shadow-premium border border-white/10 transition-all duration-500 active:scale-95">
          <span className="hidden md:inline">GET NUTRIBYTE</span>
          <span className="md:hidden">GET APP</span>
          <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
        </Button>
      </div>
    </nav>
  );
};
