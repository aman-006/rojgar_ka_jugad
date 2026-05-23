'use client';

import { CheckCircle2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PricingPage() {
  return (
    <div className="py-16 sm:py-24 bg-gray-50/50 dark:bg-zinc-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Invest in your <span className="text-blue-600">Future</span></h1>
          <p className="text-lg text-gray-500 leading-relaxed">
            Choose the plan that fits your preparation journey. 
            Get unlimited access to top-tier educators and our TCS iON replica mock test engine.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Single Course Plan */}
          <div className="bg-white dark:bg-zinc-900 rounded-[3rem] p-8 sm:p-12 border dark:border-zinc-800 shadow-sm flex flex-col">
            <h3 className="text-2xl font-black mb-2">Subject Mastery</h3>
            <p className="text-gray-500 text-sm mb-6">Perfect for targeting specific weak areas.</p>
            <div className="mb-8">
              <span className="text-4xl font-black">₹399</span>
              <span className="text-gray-500 font-bold text-sm"> / course</span>
            </div>
            
            <ul className="space-y-4 mb-10 flex-1">
              {[
                'Lifetime access to purchased course',
                'Downloadable PDF notes',
                'Topic-wise practice questions',
                'Community doubt solving',
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-bold text-zinc-700 dark:text-zinc-300">
                  <CheckCircle2 className="h-5 w-5 text-blue-500 shrink-0" /> {feature}
                </li>
              ))}
            </ul>
            <Button variant="outline" className="w-full rounded-2xl h-14 font-black text-lg border-2">Browse Courses</Button>
          </div>

          {/* Mega Pass Plan */}
          <div className="bg-zinc-900 text-white dark:bg-black rounded-[3rem] p-8 sm:p-12 border border-zinc-800 shadow-2xl relative flex flex-col overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px]" />
            
            <div className="absolute top-6 right-6">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg shadow-blue-500/20 flex items-center gap-1">
                <Zap className="h-3 w-3" /> Most Popular
              </span>
            </div>

            <h3 className="text-2xl font-black mb-2 relative z-10">Mega Pass</h3>
            <p className="text-zinc-400 text-sm mb-6 relative z-10">The ultimate preparation arsenal.</p>
            <div className="mb-8 relative z-10">
              <span className="text-4xl font-black">₹1,999</span>
              <span className="text-zinc-500 font-bold text-sm"> / year</span>
            </div>
            
            <ul className="space-y-4 mb-10 flex-1 relative z-10">
              {[
                'Access to ALL present and future courses',
                'Unlimited full-length mock tests',
                'Detailed AI-powered performance analysis',
                'Priority 1-on-1 mentorship sessions',
                'Ad-free premium experience',
                'Offline video downloads in mobile app'
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-bold text-zinc-300">
                  <CheckCircle2 className="h-5 w-5 text-blue-500 shrink-0" /> {feature}
                </li>
              ))}
            </ul>
            <Button className="w-full rounded-2xl h-14 font-black text-lg bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-500/20 relative z-10">Get Mega Pass</Button>
          </div>

        </div>

        {/* Enterprise/Bulk */}
        <div className="mt-16 text-center">
           <p className="text-sm font-bold text-gray-500">
             Running a coaching institute? <a href="/contact" className="text-blue-600 hover:underline">Contact us for bulk licensing</a>
           </p>
        </div>
      </div>
    </div>
  );
}
