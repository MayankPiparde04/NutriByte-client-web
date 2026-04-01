"use client";

import { Navbar } from "@/components/marketing/Navbar";
import { Hero } from "@/components/marketing/Hero";
import { BentoFeatures } from "@/components/marketing/BentoFeatures";
import { PricingCTA } from "@/components/marketing/PricingCTA";
import { Footer } from "@/components/marketing/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-50 overflow-x-hidden">
      {/* Subtle Dynamic Background */}
      <div className="fixed inset-0 mesh-gradient pointer-events-none opacity-40" />
      
      <Navbar />

      <article className="relative z-10 pt-20">
        {/* Hero Section */}
        <Hero />

        {/* Feature Bento Grid */}
        <BentoFeatures />

        {/* High-Impact Insight Section */}
        <section className="py-24 px-6">
           <div className="max-w-6xl mx-auto bg-slate-900 rounded-[48px] p-12 md:p-24 overflow-hidden relative shadow-premium border border-slate-800">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-500/10 blur-[120px] rounded-full translate-x-1/4 -translate-y-1/4" />
              
              <div className="relative z-10 max-w-2xl">
                 <h2 className="text-4xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter mb-8">
                    Your Health isn&apos;t a <br />
                    <span className="text-brand-400 italic">Guessing Game.</span>
                 </h2>
                 <p className="text-lg md:text-xl text-slate-400 font-medium leading-relaxed mb-12 max-w-xl">
                    Most nutrition trackers are estimates. We process real data with on-device AI. No cloud, no lag, no guesses. Just the raw truth of your fuel.
                 </p>
                 <div className="h-2 w-40 bg-brand-500 rounded-full" />
              </div>
           </div>
        </section>

        {/* Closing CTA */}
        <PricingCTA />
      </article>

      <Footer />
    </main>
  );
}
