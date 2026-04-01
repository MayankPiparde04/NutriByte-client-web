"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const footerLinks = [
  {
    title: "Architecture",
    links: ["Decoding Engine", "Deterministic Math", "Local Identifiers"],
  },
  {
    title: "Resources",
    links: ["API Access", "Documentation", "System Status"],
  },
  {
    title: "Organization",
    links: ["Our DNA", "Contact", "Privacy Roadmap"],
  },
  {
    title: "Trust",
    links: ["Security Engine", "Transparency", "Cookie Policy"],
  },
];

export const Footer = () => {
  return (
    <footer className="relative py-24 md:py-32 px-6 border-t border-slate-200 bg-white overflow-hidden z-10">
      {/* Soft background aura */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-24">
          <div className="lg:col-span-4 space-y-8">
            <div className="flex flex-col gap-4 group w-fit">
              <div className="relative w-14 h-14">
                <Image 
                  src="/nutribyte-logo-symbol.png" 
                  alt="NutriByte Symbol" 
                  fill 
                  className="object-contain transition-transform duration-500 group-hover:rotate-6"
                  priority
                />
              </div>
              <div className="relative h-6 w-32 opacity-80">
                <Image 
                  src="/nutribyte-logo-name.png" 
                  alt="NutriByte" 
                  fill 
                  className="object-contain"
                  priority
                />
              </div>
            </div>
            <p className="text-slate-500 font-medium leading-relaxed max-w-xs">
              The next generation of nutrition intelligence. 100% On-device AI. 100% Private.
            </p>
            <div className="flex gap-6 pt-4">
              <SocialIcon icon={<TwitterIcon />} />
              <SocialIcon icon={<GithubIcon />} />
              <SocialIcon icon={<InstagramIcon />} />
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-12">
            {footerLinks.map((section) => (
              <div key={section.title} className="space-y-6">
                <h3 className="text-[10px] font-black text-slate-950 uppercase tracking-[0.2em]">
                  {section.title}
                </h3>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link}>
                      <a 
                        href="#" 
                        className="text-sm font-bold text-slate-400 hover:text-brand-600 transition-colors duration-300"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            © 2026 NutriByte Engine. All logic is self-hosted.
          </p>
          <div className="flex gap-10 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-slate-950 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-950 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-950 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }: { icon: React.ReactNode }) => (
  <motion.button
    whileHover={{ y: -3, scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    className="w-10 h-10 rounded-xl glass-premium flex items-center justify-center text-slate-400 hover:text-brand-600 transition-colors border border-slate-200"
  >
    {icon}
  </motion.button>
);

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
