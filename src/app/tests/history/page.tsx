'use client';

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Calendar, ChevronRight, Trophy, Target, Zap } from "lucide-react";
import Link from "next/link";

const HISTORY = [
  {
    id: "h1",
    testTitle: "SSC CGL Full Mock Test - 01",
    date: "22 May, 2026",
    score: "158/200",
    percentile: "98.2%",
    accuracy: "92%",
    timeTaken: "52 mins",
    rank: "412/12450",
    status: "Completed"
  },
  {
    id: "h2",
    testTitle: "RRB NTPC Stage-1 Practice Set",
    date: "20 May, 2026",
    score: "82/100",
    percentile: "94.5%",
    accuracy: "88%",
    timeTaken: "78 mins",
    rank: "842/8500",
    status: "Completed"
  },
  {
    id: "h3",
    testTitle: "Mathematics Sectional Test",
    date: "18 May, 2026",
    score: "45/50",
    percentile: "99.1%",
    accuracy: "96%",
    timeTaken: "18 mins",
    rank: "12/2400",
    status: "Completed"
  }
];

export default function HistoryPage() {
  return (
    <div className="py-8 sm:py-12 bg-gray-50/50 dark:bg-zinc-950 min-h-screen">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/tests">
            <Button variant="ghost" size="sm" className="rounded-xl">← Back</Button>
          </Link>
          <h1 className="text-3xl font-black">My <span className="text-blue-600">Attempts</span></h1>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-[2rem] border dark:border-zinc-800 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-600">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Avg Accuracy</p>
              <p className="text-xl font-black">92%</p>
            </div>
          </div>
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-[2rem] border dark:border-zinc-800 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-50 dark:bg-purple-900/20 rounded-2xl flex items-center justify-center text-purple-600">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tests Taken</p>
              <p className="text-xl font-black">12</p>
            </div>
          </div>
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-[2rem] border dark:border-zinc-800 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-2xl flex items-center justify-center text-green-600">
              <Trophy className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Global Rank</p>
              <p className="text-xl font-black">#412</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {HISTORY.map((item) => (
            <div key={item.id} className="bg-white dark:bg-zinc-900 border dark:border-zinc-800 p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-all group">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-lg">{item.testTitle}</h3>
                    <Badge className="bg-blue-50 text-blue-600 dark:bg-blue-900/30 border-none rounded-lg text-[10px] font-black uppercase tracking-wider">
                      {item.status}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-500 font-medium">
                    <span className="flex items-center gap-1.5"><Calendar className="h-3.3 w-3.3" /> {item.date}</span>
                    <span className="flex items-center gap-1.5"><Clock className="h-3.3 w-3.3" /> Time: {item.timeTaken}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 min-w-fit">
                  <div className="text-center md:text-left">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Score</p>
                    <p className="text-sm font-black text-blue-600">{item.score}</p>
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Accuracy</p>
                    <p className="text-sm font-black text-zinc-800 dark:text-white">{item.accuracy}</p>
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Percentile</p>
                    <p className="text-sm font-black text-purple-600">{item.percentile}</p>
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Rank</p>
                    <p className="text-sm font-black text-zinc-800 dark:text-white">{item.rank}</p>
                  </div>
                </div>

                <Button variant="ghost" size="icon-sm" className="hidden md:flex group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
