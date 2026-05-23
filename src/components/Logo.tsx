'use client';

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export default function Logo({ className, iconOnly = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3 group select-none cursor-pointer", className)}>
      {/* Dynamic Icon */}
      <div className="relative w-12 h-12 flex-shrink-0">
        {/* Outer Glow Effect */}
        <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full group-hover:bg-blue-500/40 transition-all duration-500 opacity-0 group-hover:opacity-100" />
        
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-2xl group-hover:rotate-[-5deg] transition-all duration-500 ease-out"
        >
          {/* Main Gradient Definitions */}
          <defs>
            <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Background Shape: Dynamic Shield/Circle hybrid */}
          <circle cx="50" cy="50" r="48" fill="url(#logo-gradient)" className="opacity-10 dark:opacity-20" />
          <path 
            d="M50 2C76.5 2 98 23.5 98 50C98 76.5 76.5 98 50 98C23.5 98 2 76.5 2 50C2 23.5 23.5 2 50 2Z" 
            stroke="url(#logo-gradient)" 
            strokeWidth="4" 
            strokeDasharray="10 5"
            className="opacity-40"
          />

          {/* The "R" + "Lightning Bolt" (Jugaad) Hybrid */}
          <path 
            d="M30 75V25H55C65 25 72 32 72 42C72 52 65 59 55 59H45" 
            stroke="url(#logo-gradient)" 
            strokeWidth="10" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            filter="url(#glow)"
          />
          
          {/* The Lightning Bolt (The "Jugaad") */}
          <path 
            d="M50 50L40 70H60L50 90" 
            fill="#fbbf24" 
            stroke="#fbbf24"
            strokeWidth="2"
            strokeLinejoin="round"
            className="animate-pulse"
          />
          
          {/* Success Dot */}
          <circle cx="82" cy="18" r="6" fill="#10b981" />
        </svg>
      </div>

      {/* Modern Typography */}
      {!iconOnly && (
        <div className="flex flex-col">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-[1000] tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400 uppercase italic">
              Rojgar
            </span>
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse mb-1" />
          </div>
          <div className="flex items-center gap-2">
            <div className="h-[2px] w-4 bg-orange-500" />
            <span className="text-[11px] font-black tracking-[0.3em] text-zinc-500 dark:text-zinc-400 uppercase">
              Ka <span className="text-orange-500 underline decoration-2 underline-offset-4">Jugaad</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
