'use client';

import { useState, useMemo } from 'react';
import { Input } from "@/components/ui/input";
import { Search, Filter, History, Star, Clock, Trophy } from "lucide-react";
import InstructionModal from "@/components/tests/InstructionModal";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const TESTS = [
  { id: "ssc-cgl-full-1", title: "SSC CGL Full Mock Test - 01", questions: 100, time: "60 mins", marks: 200, category: "Full Mock", exam: "SSC", status: "New", attempts: "45k+" },
  { id: "rrb-ntpc-stage1", title: "RRB NTPC Stage-1 Practice Set", questions: 100, time: "90 mins", marks: 100, category: "Practice Set", exam: "Railways", status: "Attempted", attempts: "12k+", score: "82/100" },
  { id: "bank-po-pre", title: "IBPS PO Prelims Mock Test", questions: 100, time: "60 mins", marks: 100, category: "Full Mock", exam: "Banking", status: "New", attempts: "28k+" },
  { id: "math-sectional", title: "Mathematics Sectional Test", questions: 25, time: "20 mins", marks: 50, category: "Sectional", exam: "General", status: "New", attempts: "85k+" },
  { id: "ssc-cgl-pyp", title: "SSC CGL 2023 Previous Year Paper", questions: 100, time: "60 mins", marks: 200, category: "PYP", exam: "SSC", status: "Attempted", attempts: "150k+", score: "145/200" },
  { id: "reasoning-mini", title: "Daily Reasoning Mini Quiz", questions: 10, time: "5 mins", marks: 20, category: "Mini Quiz", exam: "General", status: "New", attempts: "2k+" },
];

const EXAMS = ['All', 'SSC', 'Banking', 'Railways', 'General'];
const CATEGORIES = ['All', 'Full Mock', 'Sectional', 'PYP', 'Practice Set'];

export default function TestsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeExam, setActiveExam] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredTests = useMemo(() => {
    return TESTS.filter(test => {
      const matchesExam = activeExam === 'All' || test.exam === activeExam;
      const matchesCategory = activeCategory === 'All' || test.category === activeCategory;
      const matchesSearch = test.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesExam && matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeExam, activeCategory]);

  return (
    <div className="py-8 sm:py-12 bg-gray-50/50 dark:bg-zinc-950 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">Test <span className="text-blue-600">Series</span></h1>
          <p className="text-gray-500 text-sm">Real exam interface with deep performance analytics.</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <Link href="/tests/history">
            <Button variant="outline" className="rounded-xl font-bold gap-2">
              <History className="h-4 w-4" /> My Attempts
            </Button>
          </Link>
          <Link href="/tests/leaderboard">
            <Button className="bg-blue-600 text-white font-bold rounded-xl gap-2 px-6 shadow-lg shadow-blue-500/20">
              <Trophy className="h-4 w-4" /> Leaderboard
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="space-y-8">
          {/* Search */}
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
            <Input 
              placeholder="Search tests..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 py-6 bg-white dark:bg-zinc-900 border-none rounded-2xl shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500"
            />
          </div>

          {/* Exam Type */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border dark:border-zinc-800 shadow-sm">
            <h3 className="text-xs font-black uppercase text-gray-400 tracking-widest mb-6 px-2">Exam Type</h3>
            <div className="space-y-1">
              {EXAMS.map((exam) => (
                <button
                  key={exam}
                  onClick={() => setActiveExam(exam)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                    activeExam === exam 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                      : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {exam}
                </button>
              ))}
            </div>
          </div>

          {/* Test Category */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border dark:border-zinc-800 shadow-sm">
            <h3 className="text-xs font-black uppercase text-gray-400 tracking-widest mb-6 px-2">Category</h3>
            <div className="space-y-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                    activeCategory === cat 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                      : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Feed */}
        <div className="lg:col-span-3 space-y-6">
          {filteredTests.length > 0 ? (
            filteredTests.map((test) => (
              <div key={test.id} className="bg-white dark:bg-zinc-900 border dark:border-zinc-800 p-6 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  {/* Icon & Meta */}
                  <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                    {test.exam === 'SSC' ? '🏛️' : test.exam === 'Banking' ? '🏦' : test.exam === 'Railways' ? '🚂' : '📝'}
                  </div>
                  
                  {/* Title & Details */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="font-bold text-lg leading-tight">{test.title}</h3>
                      {test.status === 'Attempted' ? (
                        <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-none rounded-lg text-[10px] font-black uppercase tracking-wider">Attempted</Badge>
                      ) : (
                        <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-none rounded-lg text-[10px] font-black uppercase tracking-wider">New</Badge>
                      )}
                    </div>
                    
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-500 font-medium">
                      <span className="flex items-center gap-1.5"><Star className="h-3 w-3 text-yellow-500 fill-current" /> {test.questions} Qs</span>
                      <span className="flex items-center gap-1.5"><Clock className="h-3 w-3 text-blue-500" /> {test.time}</span>
                      <span className="flex items-center gap-1.5"><Trophy className="h-3 w-3 text-purple-500" /> {test.marks} Marks</span>
                      <span className="text-gray-400 ml-auto">{test.attempts} Attempts</span>
                    </div>
                  </div>

                  {/* Action */}
                  <div className="flex flex-col gap-2 min-w-[150px]">
                    {test.status === 'Attempted' ? (
                      <>
                        <div className="text-center mb-1">
                          <p className="text-[10px] font-bold text-gray-400 uppercase">Your Score</p>
                          <p className="text-lg font-black text-green-600">{test.score}</p>
                        </div>
                        <Button variant="outline" className="w-full rounded-xl font-bold border-gray-200 hover:bg-gray-50">View Analysis</Button>
                      </>
                    ) : (
                      <InstructionModal 
                        test={test}
                        trigger={
                          <Button className="w-full h-12 bg-blue-600 text-white rounded-xl font-black shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all">
                            Start Test
                          </Button>
                        }
                      />
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center bg-white dark:bg-zinc-900 rounded-[2.5rem] border dark:border-zinc-800 shadow-sm">
              <div className="text-6xl mb-6 opacity-20">🔍</div>
              <h3 className="text-xl font-bold mb-2">No tests found</h3>
              <p className="text-gray-500 text-sm">Try adjusting your filters or search query.</p>
              <Button 
                variant="link" 
                className="text-blue-600 mt-4 font-bold"
                onClick={() => { setSearchQuery(''); setActiveExam('All'); setActiveCategory('All'); }}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
