'use client';

import { Zap, ShieldCheck, Users, Smartphone, ArrowRight, Target, Rocket } from "lucide-react";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-24 space-y-32">
      
      {/* Hero Section */}
      <section className="text-center relative max-w-5xl mx-auto px-4">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] -z-10" />
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 mb-8">
          <Zap className="h-3 w-3 text-blue-600 fill-current" />
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">Our Story</span>
        </div>
        <h1 className="text-5xl md:text-8xl font-[1000] tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 uppercase italic">
          High Performance <br />Learning.
        </h1>
        <p className="text-xl text-gray-500 dark:text-zinc-400 leading-relaxed font-medium max-w-2xl mx-auto">
          Democraticing elite education for every government job aspirant in India. 
          Engineered for speed, optimized for selection.
        </p>
      </section>

      {/* Mission & Vision Cards */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-zinc-900 p-10 sm:p-16 rounded-[3rem] border dark:border-zinc-800 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
          <Target className="h-12 w-12 text-blue-600 mb-8" />
          <h2 className="text-3xl font-black mb-6 tracking-tight">The Problem</h2>
          <p className="text-gray-500 dark:text-zinc-400 leading-relaxed font-medium text-lg">
            Millions of students in rural India face two major hurdles: 
            <span className="text-zinc-900 dark:text-white font-bold italic"> expensive coaching</span> and 
            <span className="text-zinc-900 dark:text-white font-bold italic"> slow internet</span>. 
            Traditional platforms fail to work on low-bandwidth 4G networks common in small villages.
          </p>
        </div>

        <div className="bg-zinc-900 text-white p-10 sm:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-600/20 rounded-full -ml-16 -mb-16 group-hover:scale-150 transition-transform duration-700" />
          <Rocket className="h-12 w-12 text-blue-500 mb-8" />
          <h2 className="text-3xl font-black mb-6 tracking-tight">The "Jugaad"</h2>
          <p className="text-zinc-400 leading-relaxed font-medium text-lg">
            We solved both by creating a high-performance engine that works seamlessly even in the most remote areas. 
            Our <span className="text-blue-400 font-bold">"Zero-Buffer"</span> tech and affordable micro-courses ensure 
            that no dream is too far from a smartphone.
          </p>
        </div>
      </section>

      {/* Platform Pillars */}
      <section className="space-y-16">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4 uppercase italic">Our Pillars</h2>
          <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Smartphone />, label: "Mobile First", desc: "Native-app like performance on any browser." },
            { icon: <Zap />, label: "Ultra Fast", desc: "Classes that start instantly, even on 4G." },
            { icon: <ShieldCheck />, label: "Secure Tech", desc: "Enterprise grade DRM protection for your data." },
            { icon: <Users />, label: "Community", desc: "24/7 mentor support and peer-to-peer solving." },
          ].map((pillar, i) => (
            <div key={i} className="p-8 rounded-[2.5rem] bg-white dark:bg-zinc-900 border dark:border-zinc-800 hover:border-blue-500/50 transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-black mb-3">{pillar.label}</h3>
              <p className="text-sm text-gray-500 dark:text-zinc-400 font-medium leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Founder Message / Logo */}
      <section className="bg-zinc-50 dark:bg-zinc-900/30 rounded-[4rem] p-12 sm:p-24 text-center border dark:border-zinc-800">
         <Logo className="justify-center scale-150 mb-16" iconOnly />
         <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-8">Built by Aspirants, <br />For Aspirants.</h2>
         <p className="text-gray-500 dark:text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed mb-12">
           Rojgar Ka Jugaad isn&apos;t just a platform; it&apos;s a mission to ensure that merit, 
           not money or location, determines your future in the public sector.
         </p>
         <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="h-14 px-10 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-lg shadow-xl shadow-blue-500/20">
              Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" className="h-14 px-10 rounded-2xl border-2 font-black text-lg">
              Watch Success Stories
            </Button>
         </div>
      </section>

    </div>
  );
}
