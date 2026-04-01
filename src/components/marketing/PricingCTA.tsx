"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Download, Smartphone } from "lucide-react";

export const PricingCTA = () => {
  return (
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto relative group">
        <div className="aura-soft translate-x-1/4 opacity-10" />
        
        <div className="glass-premium rounded-[48px] p-10 md:p-20 overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-12">
              <h2 className="text-5xl md:text-8xl font-black text-slate-950 leading-[0.85] tracking-tighter">
                Decoded. <br />
                <span className="text-gradient">Unlimited.</span> <br />
                Private.
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "No Cloud Logs",
                  "Verified Accuracy",
                  "Cross-Platform",
                  "Local Engine"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-fresh-100 flex items-center justify-center border border-fresh-200">
                       <CheckCircle2 className="w-3.5 h-3.5 text-fresh-600" />
                    </div>
                    <span className="text-lg font-bold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>

              <Button size="lg" className="w-full sm:w-auto h-16 px-12 rounded-2xl bg-slate-950 text-white hover:bg-brand-600 transition-all duration-300 text-lg font-bold gap-3 shadow-premium group">
                 Get NutriByte Free
                 <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </Button>
            </div>

            <div className="relative group hidden lg:block">
               <div className="aspect-4/3 bg-linear-to-tr from-brand-50/50 via-white to-fresh-50/50 rounded-[40px] flex items-center justify-center relative overflow-hidden border border-slate-100 shadow-inner">
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="flex flex-col items-center gap-6"
                  >
                     <Smartphone className="w-20 h-20 text-brand-200" />
                     <p className="text-[10px] font-black text-brand-400 uppercase tracking-[0.5em] leading-none">Integrated Core</p>
                  </motion.div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
