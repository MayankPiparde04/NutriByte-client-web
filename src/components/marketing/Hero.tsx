"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-24 px-6 overflow-hidden">
      {/* Background Aura */}
      <div className="aura-soft translate-x-[-20%] translate-y-[-20%]" />
      <div className="aura-soft translate-x-[20%] translate-y-[20%] opacity-10" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="lg:col-span-7 space-y-10"
        >
          <div className="inline-flex items-center gap-3 bg-brand-500/10 border border-brand-500/20 px-5 py-2.5 rounded-full shadow-sm">
             <Sparkles className="w-4 h-4 text-brand-500" />
             <span className="text-[10px] font-black text-brand-600 tracking-[0.2em] uppercase">Privacy-First AI Nutrition</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-dark-950 leading-[0.9] tracking-tighter">
            Decode Your <br />
            <span className="text-gradient">Daily Fuel.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 max-w-xl font-medium leading-relaxed">
            NutriByte transforms food into deterministic data. Generative AI scanning with 100% on-device privacy. Experience the next generation of health.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Button size="lg" className="h-16 px-10 rounded-2xl bg-slate-950 text-white hover:bg-brand-600 transition-all duration-300 text-lg font-bold gap-3 shadow-premium group">
               Start Decoding
               <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <div className="flex items-center gap-4 py-3 px-5 glass-premium rounded-2xl">
               <ShieldCheck className="w-6 h-6 text-brand-500" />
               <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Security</p>
                  <p className="text-sm font-black text-slate-900 leading-none">Local-First AI</p>
               </div>
            </div>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, type: "spring", bounce: 0.3 }}
           className="lg:col-span-5 relative flex justify-center"
        >
           <div className="relative group">
              <div className="absolute -inset-4 bg-linear-to-tr from-brand-500 to-fresh-400 rounded-[52px] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
              <div className="relative glass-premium p-4 rounded-[48px]">
                 <div className="aspect-9/19 w-full max-w-[340px] relative overflow-hidden rounded-[40px] bg-slate-50 border border-slate-100">
                    <Image 
                       src="/nutribyte-image-scan.png" 
                       alt="NutriByte App"
                       fill
                       className="object-cover"
                       priority
                    />
                 </div>
              </div>
           </div>

           {/* High-Contrast Stats Badge */}
           <motion.div 
             animate={{ y: [0, -10, 0] }}
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             className="absolute -bottom-8 -left-8 md:bottom-20 md:-left-12 bg-white p-6 rounded-3xl shadow-premium border border-slate-100 hidden sm:block"
           >
              <div className="flex items-center gap-4">
                 <div className="relative w-12 h-12">
                    <Image 
                       src="/nutribyte-logo-symbol.png" 
                       alt="NutriByte" 
                       fill 
                       className="object-contain"
                       priority
                    />
                 </div>
                 <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Intelligence</p>
                    <p className="text-sm font-black text-slate-900">98.4% Confidence</p>
                 </div>
              </div>
           </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
