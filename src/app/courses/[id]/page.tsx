'use client';

import { useState } from 'react';
import { PlayCircle, FileText, CheckCircle2, Lock, ChevronDown, ChevronUp, Download, MessageCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

// Mock syllabus data
const SYLLABUS = [
  {
    module: "Module 1: Algebra Basics",
    duration: "2h 15m",
    lessons: [
      { id: 1, title: "Introduction to Polynomials", type: "video", duration: "45:00", completed: true },
      { id: 2, title: "Factoring Techniques", type: "video", duration: "52:20", completed: true },
      { id: 3, title: "Algebra Formula Sheet", type: "pdf", duration: "2 MB", completed: false },
    ]
  },
  {
    module: "Module 2: Advanced Equations",
    duration: "3h 40m",
    lessons: [
      { id: 4, title: "Quadratic Equations Masterclass", type: "video", duration: "1:15:00", completed: false },
      { id: 5, title: "Roots and Coefficients", type: "video", duration: "48:10", completed: false, locked: true },
      { id: 6, title: "Practice Problem Set", type: "test", duration: "30 Mins", completed: false, locked: true },
    ]
  },
  {
    module: "Module 3: Number System",
    duration: "4h 00m",
    lessons: [
      { id: 7, title: "Divisibility Rules", type: "video", duration: "55:00", completed: false, locked: true },
      { id: 8, title: "Unit Digit & Tens Digit", type: "video", duration: "42:00", completed: false, locked: true },
    ]
  }
];

export default function CoursePlayerPage() {
  const [activeModule, setActiveModule] = useState<number | null>(0);
  const [activeLesson, setActiveLesson] = useState(SYLLABUS[0].lessons[0]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row">
      
      {/* Left: Video Player & Content */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        {/* Top Nav */}
        <div className="h-16 border-b border-white/10 flex items-center px-6 gap-4 bg-zinc-950 sticky top-0 z-20">
          <Link href="/courses" className="text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="h-6 w-px bg-white/10" />
          <h1 className="font-bold text-sm truncate">Complete Mathematics Foundation</h1>
        </div>

        {/* Player Area */}
        <div className="w-full aspect-video bg-zinc-900 relative group flex items-center justify-center border-b border-white/10">
          {activeLesson.type === 'video' ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-500 gap-4">
              <PlayCircle className="h-20 w-20 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all cursor-pointer text-blue-500" />
              <p className="text-sm font-medium">Video Player Placeholder: {activeLesson.title}</p>
            </div>
          ) : activeLesson.type === 'pdf' ? (
             <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-500 gap-4 bg-zinc-950">
              <FileText className="h-20 w-20 opacity-50 text-blue-500" />
              <p className="text-sm font-medium">{activeLesson.title}</p>
              <Button className="bg-blue-600 text-white hover:bg-blue-700 rounded-xl font-bold mt-2">
                <Download className="mr-2 h-4 w-4" /> Download PDF Notes
              </Button>
            </div>
          ) : null}
          
          {/* DRM Watermark */}
          <div className="absolute top-4 right-4 text-[10px] font-mono text-white/20 select-none pointer-events-none">
            STU_001_9821 • 103.22.11.4
          </div>
        </div>

        {/* Lesson Info & Engagement */}
        <div className="p-6 md:p-10 max-w-4xl w-full mx-auto">
          <h2 className="text-2xl md:text-3xl font-black mb-4">{activeLesson.title}</h2>
          
          <div className="flex gap-4 border-b border-white/10 pb-6 mb-6">
            <Button variant="outline" className="bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl">
              <MessageCircle className="mr-2 h-4 w-4" /> Ask Doubt
            </Button>
            <Button variant="outline" className="bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl">
              <FileText className="mr-2 h-4 w-4" /> My Notes
            </Button>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-bold">About this lesson</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              In this session, we dive deep into the core concepts required for competitive exams. 
              Make sure to download the attached PDF notes and attempt the practice questions before moving to the next module. 
              Remember, consistency is key to cracking the exam.
            </p>
          </div>
        </div>
      </div>

      {/* Right: Syllabus Sidebar */}
      <div className="w-full md:w-80 lg:w-96 bg-zinc-950 border-l border-white/10 flex flex-col h-screen shrink-0">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-lg font-black mb-3">Course Content</h2>
          <div className="flex items-center gap-4 text-xs font-bold text-zinc-400">
            <div className="flex-1">
              <div className="flex justify-between mb-1">
                <span>Progress</span>
                <span className="text-blue-500">22%</span>
              </div>
              <Progress value={22} className="h-1.5 bg-zinc-800" />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {SYLLABUS.map((module, mIdx) => (
            <div key={mIdx} className="border border-white/10 rounded-2xl overflow-hidden bg-white/5">
              <button 
                onClick={() => setActiveModule(activeModule === mIdx ? null : mIdx)}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors text-left"
              >
                <div>
                  <h3 className="text-sm font-bold text-white">{module.module}</h3>
                  <p className="text-[10px] text-zinc-500 mt-1 uppercase tracking-wider">{module.lessons.length} lessons • {module.duration}</p>
                </div>
                {activeModule === mIdx ? <ChevronUp className="h-4 w-4 text-zinc-500" /> : <ChevronDown className="h-4 w-4 text-zinc-500" />}
              </button>

              {activeModule === mIdx && (
                <div className="bg-black/50 p-2 space-y-1">
                  {module.lessons.map(lesson => (
                    <button
                      key={lesson.id}
                      disabled={lesson.locked}
                      onClick={() => setActiveLesson(lesson)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-colors ${
                        activeLesson.id === lesson.id 
                          ? 'bg-blue-600/20 text-blue-400' 
                          : lesson.locked 
                            ? 'opacity-50 cursor-not-allowed text-zinc-500' 
                            : 'hover:bg-white/5 text-zinc-300'
                      }`}
                    >
                      {lesson.completed ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                      ) : lesson.locked ? (
                        <Lock className="h-4 w-4 shrink-0" />
                      ) : lesson.type === 'video' ? (
                        <PlayCircle className="h-4 w-4 shrink-0" />
                      ) : (
                        <FileText className="h-4 w-4 shrink-0" />
                      )}
                      
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs font-medium truncate ${activeLesson.id === lesson.id ? 'font-bold' : ''}`}>{lesson.title}</p>
                        <p className="text-[10px] opacity-60 mt-0.5">{lesson.duration}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
