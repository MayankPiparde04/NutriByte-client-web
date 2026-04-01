"use client";

import { motion } from "framer-motion";
import { Upload, Scan, Activity } from "lucide-react";

export const DemoSection = () => {
  return (
    <section className="py-20 px-6 container mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">How NutriByte <br /><span className="text-sage-100 italic">Decodes</span> Your Meal</h2>
          <p className="text-xl text-white/80 mb-10">Our local TFJS scanner analyzes food stability before sending data. No trash images, just pure nutritional clarity.</p>
          
          <div className="space-y-6">
            {[ 
              { icon: <Upload />, title: "Image Compression", text: "70% reduction in data payload." },
              { icon: <Scan />, title: "Local OCR", text: "Scan labels without internet reliance." },
              { icon: <Activity />, title: "Health Mirroring", text: "Insights mapped to your daily recovery." }
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-6 bg-white/10 p-6 rounded-2xl backdrop-blur-sm">
                <div className="bg-white p-3 rounded-xl text-sage-600">{f.icon}</div>
                <div>
                   <h3 className="font-bold text-white text-lg">{f.title}</h3>
                   <p className="text-white/60">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="relative group cursor-pointer"
        >
          <div className="bg-white rounded-3xl p-10 h-[500px] flex flex-col items-center justify-center border-4 border-dashed border-sage-200 hover:border-white transition-all shadow-2xl">
             <div className="bg-sage-50 p-8 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <Upload size={60} className="text-sage-600" />
             </div>
             <p className="text-2xl font-bold text-sage-600">Drag & Drop Food Scan</p>
             <p className="text-gray-400 mt-2">See how REE AI extracts nutritional data locally.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
