"use client";

import { motion } from "framer-motion";
import { Brain, ShieldCheck, Database, Sparkles } from "lucide-react";

const features = [
  {
    title: "AI Decoding",
    description: "Gemini 1.5 Flash processes your food with deep deterministic logic.",
    icon: <Brain className="w-8 h-8 text-brand-600" />,
    className: "lg:col-span-2 bg-white",
  },
  {
    title: "Privacy First",
    description: "100% Local-First on-device storage.",
    icon: <ShieldCheck className="w-8 h-8 text-fresh-500" />,
    className: "bg-brand-50",
  },
  {
    title: "Global Cache",
    description: "Vector lookups synchronized across identifiers.",
    icon: <Database className="w-8 h-8 text-brand-500" />,
    className: "bg-white",
  },
  {
    title: "Recovery Mode",
    description: "Adaptive roadmap for dietary deviations.",
    icon: <Sparkles className="w-8 h-8 text-brand-400" />,
    className: "lg:col-span-2 bg-slate-950 text-white",
  },
];

export const BentoFeatures = () => {
  return (
    <section className="px-6 max-w-6xl mx-auto pt-12 pb-32">
      <div className="text-center mb-20 space-y-4">
        <h2 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tighter leading-none">
           Built for the <br /> 
           <span className="text-gradient underline decoration-brand-200 decoration-8 underline-offset-8 uppercase">Future.</span>
        </h2>
        <p className="text-lg md:text-xl text-slate-500 max-w-xl mx-auto font-medium">
          Sophisticated health technology, simplified into a single interaction.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className={`group rounded-[48px] p-10 border border-slate-200/60 shadow-premium flex flex-col justify-between hover:shadow-2xl transition-all duration-500 ${feature.className}`}
          >
            <div className="space-y-6">
               <div className="p-4 bg-slate-50 rounded-[28px] w-fit shadow-inner border border-slate-100 flex items-center justify-center">
                  {feature.icon}
               </div>
               <div>
                  <h3 className="text-2xl font-bold tracking-tight mb-2 leading-none">{feature.title}</h3>
                  <p className={`text-sm md:text-base font-medium leading-relaxed ${feature.className.includes('text-white') ? 'text-slate-400' : 'text-slate-500'}`}>
                    {feature.description}
                  </p>
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
