'use client';

import { useState } from 'react';
import VideoPlayer from "@/components/VideoPlayer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  PlayCircle, 
  FileText, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Lock, 
  Download, 
  Clock,
  ArrowLeft,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

const COURSE_STRUCTURE = [
  {
    title: "Module 1: Introduction to Percentage",
    lessons: [
      { id: "l1", title: "Class 01: Basic Concepts & Fraction Values", duration: "45:20", type: "video", completed: true, locked: false },
      { id: "l2", title: "Class 01: Practice PDF Notes", type: "pdf", completed: true, locked: false },
      { id: "l3", title: "Class 02: Successive Percentage Change", duration: "52:15", type: "video", completed: false, locked: false },
    ]
  },
  {
    title: "Module 2: Advanced Applications",
    lessons: [
      { id: "l4", title: "Class 03: Income & Expenditure Problems", duration: "48:10", type: "video", completed: false, locked: true },
      { id: "l5", title: "Class 04: Election Based Problems", duration: "55:30", type: "video", completed: false, locked: true },
      { id: "l6", title: "Module 2: Sectional Quiz", type: "quiz", completed: false, locked: true },
    ]
  }
];

export default function CourseDemo() {
  const [expandedModules, setExpandedModules] = useState<number[]>([0]);
  const [activeLesson, setActiveLesson] = useState(COURSE_STRUCTURE[0].lessons[0]);

  const toggleModule = (idx: number) => {
    setExpandedModules(prev => 
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Course Header */}
      <div className="bg-gray-50 dark:bg-zinc-900 border-b dark:border-zinc-800">
        <div className="container mx-auto px-4 py-6">
          <Link href="/courses" className="inline-flex items-center text-xs font-black text-gray-500 hover:text-blue-600 transition-colors uppercase tracking-widest mb-4">
            <ArrowLeft className="h-3 w-3 mr-2" /> Back to Explore
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Badge className="bg-blue-600 text-white border-none rounded-lg text-[10px] font-black uppercase tracking-wider">SSC CGL</Badge>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Mathematics Foundation</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">{activeLesson.title}</h1>
            </div>
            <div className="flex flex-col gap-2 min-w-[200px]">
               <div className="flex justify-between items-center text-[10px] font-black uppercase text-gray-500">
                  <span>Course Progress</span>
                  <span>15%</span>
               </div>
               <Progress value={15} className="h-2 bg-gray-200 dark:bg-zinc-800" />
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-10">
          
          {/* Main Content: Video Player & Tabs */}
          <div className="lg:col-span-2 space-y-8">
            <VideoPlayer src="math_percentage_c01.m3u8" />
            
            <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] p-8 border dark:border-zinc-800 shadow-sm">
               <div className="flex gap-8 border-b dark:border-zinc-800 mb-8 overflow-x-auto">
                  {['Overview', 'Resources', 'Q&A', 'Announcements'].map((tab, idx) => (
                    <button key={tab} className={`pb-4 text-xs font-black uppercase tracking-widest transition-all ${idx === 0 ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400 hover:text-gray-600'}`}>
                      {tab}
                    </button>
                  ))}
               </div>
               
               <div className="space-y-6">
                  <h3 className="text-xl font-black">About this Lesson</h3>
                  <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                    In this class, we dive deep into the fundamental concepts of Percentage and its relation with Fractions. 
                    This foundation is crucial for solving complex problems in Profit & Loss, Simple Interest, and Data Interpretation.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-4">
                     <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 dark:bg-zinc-800 rounded-2xl border dark:border-zinc-700">
                        <FileText className="h-4 w-4 text-blue-600" />
                        <span className="text-xs font-bold">Class_Notes_01.pdf</span>
                        <Download className="h-3 w-3 text-gray-400 ml-2 cursor-pointer hover:text-blue-600" />
                     </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Sidebar: Curriculum */}
          <div className="lg:col-span-1">
             <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border dark:border-zinc-800 shadow-sm overflow-hidden sticky top-24">
                <div className="p-6 border-b dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-800/50">
                  <h3 className="text-sm font-black uppercase tracking-widest">Course Curriculum</h3>
                  <p className="text-[10px] text-gray-400 font-bold mt-1">12 Sections • 45 Lessons</p>
                </div>
                
                <div className="divide-y dark:divide-zinc-800 max-h-[60vh] overflow-y-auto">
                  {COURSE_STRUCTURE.map((module, mIdx) => (
                    <div key={mIdx} className="bg-white dark:bg-zinc-900">
                      <button 
                        onClick={() => toggleModule(mIdx)}
                        className="w-full p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors"
                      >
                        <div className="flex-1 text-left pr-4">
                          <h4 className="text-sm font-black leading-tight">{module.title}</h4>
                        </div>
                        {expandedModules.includes(mIdx) ? <ChevronUp className="h-4 w-4 text-gray-400" /> : <ChevronDown className="h-4 w-4 text-gray-400" />}
                      </button>
                      
                      {expandedModules.includes(mIdx) && (
                        <div className="pb-4">
                          {module.lessons.map((lesson) => (
                            <button
                              key={lesson.id}
                              disabled={lesson.locked}
                              onClick={() => setActiveLesson(lesson)}
                              className={`w-full px-6 py-4 flex items-center gap-4 transition-all ${
                                activeLesson.id === lesson.id 
                                  ? 'bg-blue-50/50 dark:bg-blue-900/10 border-r-4 border-blue-600' 
                                  : 'hover:bg-gray-50 dark:hover:bg-zinc-800/30'
                              } ${lesson.locked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                            >
                              <div className="flex-shrink-0">
                                {lesson.completed ? (
                                  <CheckCircle2 className="h-5 w-5 text-green-500 fill-green-500/10" />
                                ) : lesson.locked ? (
                                  <Lock className="h-5 w-5 text-gray-400" />
                                ) : lesson.type === 'video' ? (
                                  <PlayCircle className={`h-5 w-5 ${activeLesson.id === lesson.id ? 'text-blue-600' : 'text-gray-400'}`} />
                                ) : (
                                  <FileText className="h-5 w-5 text-gray-400" />
                                )}
                              </div>
                              <div className="flex-1 text-left min-w-0">
                                <p className={`text-xs font-bold truncate ${activeLesson.id === lesson.id ? 'text-blue-600' : 'text-zinc-700 dark:text-zinc-300'}`}>
                                  {lesson.title}
                                </p>
                                {lesson.duration && (
                                  <div className="flex items-center gap-1 mt-1">
                                    <Clock className="h-2.5 w-2.5 text-gray-400" />
                                    <span className="text-[10px] text-gray-400 font-bold">{lesson.duration}</span>
                                  </div>
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="p-6 bg-zinc-900 text-white">
                   <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl h-12 shadow-lg shadow-blue-500/20">
                     Next Lesson <ArrowRight className="ml-2 h-4 w-4" />
                   </Button>
                </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
