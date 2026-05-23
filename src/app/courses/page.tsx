'use client';

import { useState, useMemo } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, BookOpen, User, Star, ArrowRight } from "lucide-react";
import Link from "next/link";

interface Course {
  id: string;
  title: string;
  price: string;
  rating: number;
  students: string;
  image: string;
  category: string;
  exam: string;
  type: string;
  progress?: number;
  totalLessons?: number;
  completedLessons?: number;
  nextLesson?: string;
}

const COURSES: Course[] = [
  { id: "math-found", title: "Complete Mathematics Foundation", price: "₹499", rating: 4.8, students: "12k+", image: "📐", category: "Mathematics", exam: "SSC", type: "VOD + Live" },
  { id: "ssc-cgl-2024", title: "SSC CGL 2024 Target Batch", price: "₹999", rating: 4.9, students: "25k+", image: "🏆", category: "Full Batch", exam: "SSC", type: "Live" },
  { id: "reasoning-master", title: "Reasoning Mastery Course", price: "₹399", rating: 4.7, students: "8k+", image: "🧠", category: "Reasoning", exam: "Railways", type: "VOD" },
  { id: "english-gram", title: "English Grammar for Exams", price: "₹299", rating: 4.6, students: "15k+", image: "📚", category: "English", exam: "Banking", type: "VOD" },
  { id: "ga-static", title: "General Awareness Static GK", price: "₹199", rating: 4.5, students: "30k+", image: "🌍", category: "General", exam: "General", type: "VOD" },
  { id: "bank-po-quant", title: "Banking Quant Special", price: "₹599", rating: 4.8, students: "10k+", image: "🏦", category: "Mathematics", exam: "Banking", type: "Live" },
];

const EXAMS = ['All', 'SSC', 'Banking', 'Railways', 'General'];
const CATEGORIES = ['All', 'Full Batch', 'Mathematics', 'Reasoning', 'English', 'General'];

const ENROLLED_COURSES: Partial<Course>[] = [
  { id: "math-found", title: "Complete Mathematics Foundation", progress: 45, image: "📐", category: "Mathematics", nextLesson: "Algebra Basics", totalLessons: 120, completedLessons: 54 },
  { id: "reasoning-master", title: "Reasoning Mastery Course", progress: 12, image: "🧠", category: "Reasoning", nextLesson: "Logical Deduction", totalLessons: 85, completedLessons: 10 },
];

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeExam, setActiveExam] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All');
  const [view, setView] = useState<'all' | 'learning'>('all');

  const filteredCourses = useMemo(() => {
    const list = view === 'all' 
      ? COURSES 
      : ENROLLED_COURSES.map(ec => ({ 
          ...ec, 
          price: 'Owned', 
          rating: 5, 
          students: 'You', 
          exam: 'Enrolled', 
          type: 'My Course' 
        })) as Course[];

    return list.filter(course => {
      const matchesExam = view === 'learning' || activeExam === 'All' || course.exam === activeExam;
      const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesExam && matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeExam, activeCategory, view]);

  return (
    <div className="py-8 sm:py-12 bg-gray-50/50 dark:bg-zinc-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
              {view === 'all' ? <>Explore <span className="text-blue-600">Courses</span></> : <>My <span className="text-blue-600">Learning</span></>}
            </h1>
            <p className="text-gray-500 text-sm">
              {view === 'all' ? 'Top-rated exam prep modules designed for rural & urban India.' : 'Pick up where you left off and ace your exams.'}
            </p>
          </div>
          <div className="flex gap-3">
             <Button 
               variant={view === 'all' ? 'outline' : 'default'}
               className={`rounded-xl font-bold gap-2 ${view === 'learning' ? 'bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-500/20' : ''}`}
               onClick={() => setView(view === 'all' ? 'learning' : 'all')}
             >
               {view === 'all' ? <><BookOpen className="h-4 w-4" /> My Learning</> : <><Search className="h-4 w-4" /> Browse All</>}
             </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* Sidebar: Filters */}
          <div className="space-y-8">
            {/* Search */}
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
              <Input 
                placeholder="Search courses..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 py-6 bg-white dark:bg-zinc-900 border-none rounded-2xl shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500"
              />
            </div>

            {/* Exam Filter */}
            {view === 'all' && (
              <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border dark:border-zinc-800 shadow-sm">
                <h3 className="text-xs font-black uppercase text-gray-400 tracking-widest mb-6 px-2 flex items-center gap-2">
                  <Filter className="h-3 w-3" /> Target Exam
                </h3>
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
            )}

            {/* Category Filter */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border dark:border-zinc-800 shadow-sm">
              <h3 className="text-xs font-black uppercase text-gray-400 tracking-widest mb-6 px-2">Subject Category</h3>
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

          {/* Main Grid */}
          <div className="lg:col-span-3">
             {filteredCourses.length > 0 ? (
               <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                 {filteredCourses.map((course) => (
                   <div key={course.id} className="group bg-white dark:bg-zinc-900 border dark:border-zinc-800 rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col h-full">
                     {/* Card Image/Thumbnail */}
                     <div className="aspect-video bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 flex items-center justify-center text-7xl relative overflow-hidden">
                       <span className="group-hover:scale-110 transition-transform duration-500 z-10">{course.image}</span>
                       <div className="absolute top-4 left-4">
                         <Badge className="bg-white/80 dark:bg-black/40 backdrop-blur-md text-blue-600 border-none text-[10px] font-black uppercase tracking-wider px-3">{course.type}</Badge>
                       </div>
                       <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                     </div>
                     
                     {/* Card Content */}
                     <div className="p-6 flex-1 flex flex-col">
                       <div className="flex justify-between items-start mb-3">
                         <Badge variant="outline" className="text-[10px] font-black uppercase border-blue-100 text-blue-500 dark:border-zinc-800">{course.category}</Badge>
                         {view === 'all' && (
                           <div className="flex items-center gap-1 text-xs font-black text-yellow-500">
                             <Star className="h-3 w-3 fill-current" /> {course.rating}
                           </div>
                         )}
                       </div>
                       
                       <h3 className="font-bold text-lg leading-tight mb-4 group-hover:text-blue-600 transition-colors">{course.title}</h3>
                       
                       {view === 'all' ? (
                         <div className="flex items-center gap-4 text-xs text-gray-500 mb-6 font-medium">
                           <span className="flex items-center gap-1.5"><User className="h-3 w-3" /> {course.students} Learners</span>
                         </div>
                       ) : (
                         <div className="space-y-4 mb-6">
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider">
                              <span className="text-blue-600">{course.progress}% Completed</span>
                              <span className="text-gray-400">{course.completedLessons}/{course.totalLessons} Lessons</span>
                            </div>
                            <div className="w-full h-2 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-600 transition-all duration-1000" style={{ width: `${course.progress}%` }} />
                            </div>
                            <p className="text-[10px] text-gray-400 font-bold italic">Next: {course.nextLesson}</p>
                         </div>
                       )}

                       <div className="mt-auto pt-6 border-t dark:border-zinc-800 flex items-center justify-between">
                         <div className="flex flex-col">
                           <span className="text-[10px] font-black text-gray-400 uppercase">{view === 'all' ? 'One-time payment' : 'Course Status'}</span>
                           <span className={`text-2xl font-black ${view === 'all' ? 'text-blue-600' : 'text-zinc-900 dark:text-white'}`}>{course.price}</span>
                         </div>
                         <Link href="/courses/demo">
                           <Button className={`rounded-xl font-black px-6 transition-all h-11 ${view === 'all' ? 'bg-zinc-900 text-white dark:bg-white dark:text-black hover:bg-blue-600 dark:hover:bg-blue-600 dark:hover:text-white' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20'}`}>
                             {view === 'all' ? 'Join Now' : 'Continue'} <ArrowRight className="ml-2 h-4 w-4" />
                           </Button>
                         </Link>
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
             ) : (
               <div className="py-24 text-center bg-white dark:bg-zinc-900 rounded-[3rem] border dark:border-zinc-800 shadow-sm">
                 <div className="text-7xl mb-8 opacity-20">📚</div>
                 <h3 className="text-2xl font-black mb-2 tracking-tight">No courses found</h3>
                 <p className="text-gray-500 text-sm max-w-xs mx-auto">Try selecting a different exam category or adjusting your search terms.</p>
                 <Button 
                   variant="link" 
                   className="text-blue-600 mt-6 font-black uppercase text-xs tracking-widest"
                   onClick={() => { setSearchQuery(''); setActiveExam('All'); setActiveCategory('All'); setView('all'); }}
                 >
                   {view === 'learning' ? 'Browse all courses' : 'Clear all filters'}
                 </Button>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
