'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Medal, Search, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";

const LEADERBOARD = [
  { rank: 1, name: "Rahul Sharma", score: 1450, change: "up", avatar: "RS" },
  { rank: 2, name: "Priya Singh", score: 1420, change: "down", avatar: "PS" },
  { rank: 3, name: "Ankit Kumar", score: 1390, change: "same", avatar: "AK" },
  { rank: 4, name: "Sneha Patil", score: 1350, change: "up", avatar: "SP" },
  { rank: 5, name: "Vikram Singh", score: 1310, change: "down", avatar: "VS" },
  { rank: 6, name: "Mohit Verma", score: 1280, change: "up", avatar: "MV" },
  { rank: 7, name: "Deepak Raj", score: 1240, change: "same", avatar: "DR" },
  { rank: 8, name: "Neha Gupta", score: 1200, change: "up", avatar: "NG" },
  { rank: 9, name: "Sandeep Rao", score: 1180, change: "down", avatar: "SR" },
  { rank: 10, name: "Pooja Das", score: 1150, change: "same", avatar: "PD" },
];

export default function LeaderboardPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="py-8 sm:py-12 bg-gray-50/50 dark:bg-zinc-950 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-4">
            <Link href="/tests">
              <Button variant="ghost" size="sm" className="rounded-xl">← Back</Button>
            </Link>
            <h1 className="text-3xl font-black">Global <span className="text-blue-600">Leaderboard</span></h1>
          </div>
          <div className="relative group flex-1 max-w-xs hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
            <Input 
              placeholder="Find your rank..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 py-6 bg-white dark:bg-zinc-900 border-none rounded-2xl shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500"
            />
          </div>
        </div>

        {/* Top 3 Podiums */}
        <div className="grid grid-cols-3 gap-4 mb-16 items-end">
          {/* Rank 2 */}
          <div className="flex flex-col items-center">
            <div className="relative mb-4 group">
               <Avatar className="h-16 w-16 sm:h-24 sm:w-24 border-4 border-zinc-200 dark:border-zinc-800 shadow-xl group-hover:scale-105 transition-transform">
                 <AvatarFallback className="bg-zinc-100 text-zinc-600 font-bold text-xl">{LEADERBOARD[1].avatar}</AvatarFallback>
               </Avatar>
               <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-zinc-400 text-white w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-black shadow-lg">2</div>
            </div>
            <p className="font-bold text-sm text-center truncate w-full">{LEADERBOARD[1].name}</p>
            <p className="text-blue-600 font-black text-xs sm:text-sm">{LEADERBOARD[1].score} pts</p>
          </div>

          {/* Rank 1 */}
          <div className="flex flex-col items-center">
            <div className="relative mb-6 group">
               <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-yellow-500 animate-bounce">
                 <Trophy className="h-8 w-8 fill-current" />
               </div>
               <Avatar className="h-24 w-24 sm:h-32 sm:w-32 border-4 border-yellow-400 shadow-2xl group-hover:scale-105 transition-transform ring-8 ring-yellow-400/10">
                 <AvatarFallback className="bg-yellow-50 text-yellow-700 font-bold text-2xl">{LEADERBOARD[0].avatar}</AvatarFallback>
               </Avatar>
               <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-black shadow-xl ring-4 ring-white dark:ring-zinc-900">1</div>
            </div>
            <p className="font-black text-lg text-center truncate w-full">{LEADERBOARD[0].name}</p>
            <p className="text-blue-600 font-black text-sm sm:text-base">{LEADERBOARD[0].score} pts</p>
          </div>

          {/* Rank 3 */}
          <div className="flex flex-col items-center">
            <div className="relative mb-4 group">
               <Avatar className="h-16 w-16 sm:h-20 sm:w-20 border-4 border-orange-200 dark:border-orange-900/30 shadow-xl group-hover:scale-105 transition-transform">
                 <AvatarFallback className="bg-orange-50 text-orange-700 font-bold text-xl">{LEADERBOARD[2].avatar}</AvatarFallback>
               </Avatar>
               <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-orange-400 text-white w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-black shadow-lg">3</div>
            </div>
            <p className="font-bold text-sm text-center truncate w-full">{LEADERBOARD[2].name}</p>
            <p className="text-blue-600 font-black text-xs sm:text-sm">{LEADERBOARD[2].score} pts</p>
          </div>
        </div>

        {/* List Table */}
        <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border dark:border-zinc-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b dark:border-zinc-800 flex justify-between items-center bg-gray-50/50 dark:bg-zinc-800/50">
            <h3 className="text-xs font-black uppercase text-gray-400 tracking-widest">Rankings</h3>
            <p className="text-[10px] font-bold text-gray-400">Updates every 1 hour</p>
          </div>
          <div className="divide-y dark:divide-zinc-800">
            {LEADERBOARD.slice(3).map((user) => (
              <div key={user.rank} className="p-6 flex items-center gap-6 hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors">
                <span className="w-6 text-sm font-black text-gray-400">#{user.rank}</span>
                <Avatar className="h-10 w-10 border dark:border-zinc-800">
                  <AvatarFallback className="bg-blue-50 text-blue-600 font-bold text-xs">{user.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                   <p className="font-bold text-sm">{user.name}</p>
                </div>
                <div className="flex flex-col items-end">
                   <p className="font-black text-sm text-blue-600">{user.score}</p>
                   <div className="flex items-center gap-1">
                      {user.change === 'up' && <TrendingUp className="h-3 w-3 text-green-500" />}
                      {user.change === 'down' && <TrendingDown className="h-3 w-3 text-red-500" />}
                      {user.change === 'same' && <Minus className="h-3 w-3 text-gray-300" />}
                      <span className={`text-[10px] font-bold ${user.change === 'up' ? 'text-green-500' : user.change === 'down' ? 'text-red-500' : 'text-gray-300'}`}>
                        {user.change === 'up' ? '+12' : user.change === 'down' ? '-4' : '0'}
                      </span>
                   </div>
                </div>
              </div>
            ))}
          </div>
          {/* User's Rank Sticky (Placeholder) */}
          <div className="p-6 bg-blue-600 text-white flex items-center gap-6 shadow-2xl relative z-10">
             <span className="w-6 text-sm font-black opacity-80">#412</span>
             <Avatar className="h-10 w-10 border-2 border-white/20 ring-4 ring-white/10">
               <AvatarFallback className="bg-white/10 text-white font-bold text-xs">YOU</AvatarFallback>
             </Avatar>
             <div className="flex-1">
                <p className="font-black text-sm">Your Current Rank</p>
                <p className="text-[10px] opacity-80 font-bold uppercase tracking-widest italic">Keep pushing!</p>
             </div>
             <p className="font-black text-lg">742 pts</p>
          </div>
        </div>
      </div>
    </div>
  );
}
