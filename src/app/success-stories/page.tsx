'use client';

import { useState, useMemo } from 'react';
import { Star, Quote, Search, Filter, Trophy, ArrowRight, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const STORIES = [
  {
    name: "Vikram Singh",
    role: "Excise Inspector (SSC CGL 2022)",
    story: "Coming from a small village in Bihar, I never thought I could compete with students from big cities. Rojgar Ka Jugaad gave me the same quality of tests and classes right on my phone.",
    achievement: "AIR 412",
    category: "SSC",
    img: "🏆",
    color: "from-blue-600 to-indigo-700"
  },
  {
    name: "Sneha Patil",
    role: "Probationary Officer (SBI PO)",
    story: "I was working a full-time job while preparing. The drip-content scheduling helped me manage my time effectively. I could watch classes at night without any buffering.",
    achievement: "Cleared in 1st Attempt",
    category: "Banking",
    img: "🏦",
    color: "from-purple-600 to-violet-700"
  },
  {
    name: "Mohit Verma",
    role: "Station Master (RRB NTPC)",
    story: "The community feature was my favorite. Whenever I got stuck on a reasoning puzzle, I'd post a photo, and the mentors would guide me. It felt like having a personal tutor.",
    achievement: "100%ile in Quant",
    category: "Railways",
    img: "🚄",
    color: "from-orange-500 to-red-600"
  },
  {
    name: "Anjali Gupta",
    role: "Delhi Police Sub-Inspector",
    story: "The physical endurance tips shared by the mentors were as important as the mock tests. This platform is a complete package for any serious aspirant.",
    achievement: "Physical Test Qualified",
    category: "Police",
    img: "🚓",
    color: "from-green-600 to-emerald-700"
  },
  {
    name: "Rahul Meena",
    role: "Income Tax Assistant",
    story: "The micro-courses allowed me to focus only on my weak areas without buying expensive full batches. It's the smartest way to prepare for CGL.",
    achievement: "Final Selection",
    category: "SSC",
    img: "💰",
    color: "from-cyan-600 to-blue-700"
  }
];

const CATEGORIES = ["All", "SSC", "Banking", "Railways", "Police"];

export default function SuccessStoriesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStories = useMemo(() => {
    return STORIES.filter(s => 
      (activeCategory === "All" || s.category === activeCategory) &&
      (s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.role.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [activeCategory, searchQuery]);

  return (
    <div className="py-12 sm:py-24 space-y-24">
      
      {/* Hero Header */}
      <section className="text-center space-y-8 max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-100 dark:border-yellow-900 mb-4">
          <Trophy className="h-4 w-4 text-yellow-600" />
          <span className="text-[10px] font-black uppercase tracking-widest text-yellow-700 dark:text-yellow-400">The Wall of Selection</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-[1000] tracking-tighter uppercase italic leading-none">
          Real Stories. <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400">Real Results.</span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-zinc-400 font-medium max-w-2xl mx-auto">
          From small towns to government offices. Join the thousands who turned their 
          ambition into a career with our high-performance tools.
        </p>
      </section>

      {/* Filters & Search */}
      <section className="sticky top-24 z-30 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl py-6 border-y dark:border-zinc-800 -mx-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 justify-between items-center">
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all shrink-0 ${
                  activeCategory === cat 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 scale-105' 
                    : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search by name or post..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 py-6 bg-zinc-50 dark:bg-zinc-900 border-none rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
        {filteredStories.map((story, idx) => (
          <div key={idx} className="group relative bg-white dark:bg-zinc-900 rounded-[3rem] p-10 border dark:border-zinc-800 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 overflow-hidden flex flex-col h-full">
            {/* Top Indicator */}
            <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${story.color}`} />
            
            {/* Achievement Badge */}
            <div className="flex justify-between items-start mb-8">
               <div className="w-16 h-16 rounded-2xl bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-500 shadow-inner">
                 {story.img}
               </div>
               <Badge className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-none font-black text-[10px] uppercase tracking-widest px-3 py-1">
                 {story.achievement}
               </Badge>
            </div>

            {/* Content */}
            <div className="flex-1 space-y-6">
              <div>
                <h3 className="text-2xl font-black group-hover:text-blue-600 transition-colors">{story.name}</h3>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mt-1">{story.role}</p>
              </div>

              <div className="relative">
                <Quote className="h-10 w-10 text-blue-600/10 absolute -top-4 -left-4" />
                <p className="text-gray-500 dark:text-zinc-400 leading-relaxed italic text-sm relative z-10 font-medium">
                  {story.story}
                </p>
              </div>
            </div>

            {/* Footer Action */}
            <div className="pt-8 border-t dark:border-zinc-800 mt-10">
               <button className="flex items-center gap-2 text-xs font-black uppercase text-blue-600 tracking-widest group/btn">
                 View Selection proof <ArrowRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
               </button>
            </div>
          </div>
        ))}
      </section>

      {/* Hall of Fame Counter */}
      <section className="bg-zinc-900 text-white rounded-[4rem] p-12 sm:p-24 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="relative z-10 max-w-4xl mx-auto space-y-12">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { val: "12k+", label: "Final Selections" },
                { val: "450+", label: "AIR Top 1000" },
                { val: "2M+", label: "Hours Studied" },
                { val: "98%", label: "Selection Rate" }
              ].map((stat, i) => (
                <div key={i} className="space-y-2">
                   <div className="text-4xl md:text-5xl font-[1000] tracking-tighter text-blue-400 italic">{stat.val}</div>
                   <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{stat.label}</p>
                </div>
              ))}
           </div>
           
           <div className="pt-12 border-t border-white/5 space-y-8">
             <h2 className="text-3xl md:text-5xl font-black italic tracking-tight">You could be next.</h2>
             <Button className="h-16 px-12 rounded-[2rem] bg-blue-600 hover:bg-blue-700 font-black text-xl shadow-2xl shadow-blue-500/20">
               Start Free Mock Test
             </Button>
           </div>
        </div>
      </section>

    </div>
  );
}
