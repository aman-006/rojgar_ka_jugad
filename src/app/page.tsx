import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  PlayCircle, 
  CheckCircle2, 
  Zap, 
  ShieldCheck, 
  Star, 
  ArrowRight,
  TrendingUp,
  LayoutGrid,
  Laptop
} from "lucide-react";

const EXAMS = [
  { id: "ssc", name: "SSC Exams", icon: "🏛️", color: "from-orange-50 to-orange-100 dark:from-orange-950/20" },
  { id: "railways", name: "Railways", icon: "🚂", color: "from-blue-50 to-blue-100 dark:from-blue-950/20" },
  { id: "banking", name: "Banking", icon: "🏦", color: "from-green-50 to-green-100 dark:from-green-950/20" },
  { id: "police", name: "State Police", icon: "👮", color: "from-red-50 to-red-100 dark:from-red-950/20" },
  { id: "teaching", name: "TET/CTET", icon: "🎓", color: "from-purple-50 to-purple-100 dark:from-purple-950/20" },
  { id: "defense", name: "NDA/CDS", icon: "🎖️", color: "from-zinc-50 to-zinc-100 dark:from-zinc-800/20" },
];

export default function Home() {
  return (
    <div className="py-6 sm:py-10 space-y-24 mb-20">
      
      {/* 1. Hero & Promo Section Combined */}
      <section className="relative group">
        <div className="absolute inset-0 bg-blue-600 rounded-[3rem] rotate-1 scale-[1.01] opacity-5 group-hover:rotate-0 transition-transform duration-700" />
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-zinc-900 via-blue-950 to-black text-white p-8 md:p-16 lg:p-20 shadow-2xl">
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Content */}
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-300">Live: Quant Special Batch Starting</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
                India&apos;s Most <span className="text-blue-500">Trusted</span> Exam Prep.
              </h1>
              
              <p className="text-lg text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                High-performance learning engine optimized for low-bandwidth 4G. 
                Experience buffer-free classes and TCS iON style mock tests.
              </p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                <Link href="/courses">
                  <Button className="h-16 px-10 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-500/20 hover:-translate-y-1 transition-all">
                    Start Learning Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/success-stories">
                  <Button variant="ghost" className="h-16 px-10 text-white hover:bg-white/10 rounded-2xl font-bold text-lg border-2 border-white/10">
                    Watch Demo
                  </Button>
                </Link>
              </div>

              {/* Trust Micro-stats */}
              <div className="flex items-center justify-center lg:justify-start gap-8 pt-8 border-t border-white/5">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-zinc-900 bg-zinc-800 flex items-center justify-center text-xs font-bold">{i}</div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-zinc-900 bg-blue-600 flex items-center justify-center text-xs font-bold">+50k</div>
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="h-3 w-3 fill-current" /><Star className="h-3 w-3 fill-current" /><Star className="h-3 w-3 fill-current" /><Star className="h-3 w-3 fill-current" /><Star className="h-3 w-3 fill-current" />
                  </div>
                  <p className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">4.9/5 User Rating</p>
                </div>
              </div>
            </div>

            {/* Right: Visual Graphic */}
            <div className="hidden lg:flex justify-end">
              <div className="relative w-full max-w-[500px] aspect-square rounded-[4rem] bg-gradient-to-tr from-blue-600/20 to-zinc-800/40 p-12 border border-white/10 shadow-3xl flex items-center justify-center group/card">
                 <div className="absolute inset-0 bg-blue-600/5 blur-3xl opacity-0 group-hover/card:opacity-100 transition-opacity" />
                 <div className="relative z-10 w-full h-full border-2 border-dashed border-white/10 rounded-[3rem] flex items-center justify-center overflow-hidden">
                    <Laptop className="w-48 h-48 text-blue-500 opacity-20 absolute -bottom-10 -right-10" />
                    <PlayCircle className="w-32 h-32 text-blue-600 drop-shadow-2xl hover:scale-110 transition-transform cursor-pointer" />
                    <div className="absolute top-10 left-10 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
                       <TrendingUp className="text-green-400 h-6 w-6" />
                    </div>
                 </div>
              </div>
            </div>
          </div>

          {/* BG Decoration */}
          <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-50px] left-[-100px] w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />
        </div>
      </section>

      {/* 2. Quick Exam Selection Grid */}
      <section>
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-50 text-blue-600 border-none px-4 py-1 rounded-lg font-black uppercase tracking-widest text-[10px]">Your Target</Badge>
          <h2 className="text-4xl font-black tracking-tight">Select Your <span className="text-blue-600">Goal</span></h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {EXAMS.map((exam) => (
            <Link 
              key={exam.id} 
              href={`/exams/${exam.id}`}
              className={`group flex flex-col items-center justify-center p-8 bg-gradient-to-b ${exam.color} rounded-[2.5rem] border border-transparent hover:border-blue-500/30 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 text-center`}
            >
              <div className="w-20 h-20 bg-white dark:bg-zinc-900 rounded-3xl flex items-center justify-center text-4xl shadow-sm group-hover:scale-110 transition-transform duration-500 mb-4">
                {exam.icon}
              </div>
              <span className="font-black text-sm text-zinc-800 dark:text-zinc-200">{exam.name}</span>
              <span className="text-[10px] font-bold text-blue-600 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">Explore &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Value Proposition / Why Choose Us */}
      <section className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-6 flex flex-col justify-center">
          <Badge className="w-fit bg-blue-50 text-blue-600 border-none px-4 py-1 rounded-lg font-black uppercase tracking-widest text-[10px]">Why Choose Us</Badge>
          <h2 className="text-4xl sm:text-5xl font-black leading-tight">Built for <span className="text-blue-600">Results</span>, Not Just Learning.</h2>
          <p className="text-gray-500 font-medium">We analyzed thousands of student failures to build a platform that addresses real exam-day challenges.</p>
          <div className="pt-6">
            <Link href="/about">
              <Button variant="link" className="px-0 text-blue-600 font-black h-fit group">
                Learn more about our mission <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
          {[
            { 
              title: "Adaptive Streaming", 
              desc: "Watch classes in HD or switch to Data Saver mode for village connectivity.", 
              icon: <Zap className="h-6 w-6 text-blue-600" />,
              color: "bg-blue-50 dark:bg-blue-950/20"
            },
            { 
              title: "Anti-Piracy Security", 
              desc: "Single-device login and DRM protection keep your learning data safe.", 
              icon: <ShieldCheck className="h-6 w-6 text-indigo-600" />,
              color: "bg-indigo-50 dark:bg-indigo-950/20"
            },
            { 
              title: "Doubt Community", 
              desc: "Upload photos of tricky problems and get instant mentor solutions.", 
              icon: <Users className="h-6 w-6 text-green-600" />,
              color: "bg-green-50 dark:bg-green-950/20"
            },
            { 
              title: "Mock Test Engine", 
              desc: "The closest experience to TCS iON exams with detailed rank analysis.", 
              icon: <LayoutGrid className="h-6 w-6 text-orange-600" />,
              color: "bg-orange-50 dark:bg-orange-950/20"
            },
          ].map((item, idx) => (
            <div key={idx} className={`${item.color} p-10 rounded-[2.5rem] border border-transparent hover:border-white/10 hover:shadow-xl transition-all group`}>
               <div className="w-14 h-14 bg-white dark:bg-zinc-900 rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                 {item.icon}
               </div>
               <h4 className="font-black text-xl mb-3 tracking-tight">{item.title}</h4>
               <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Testimonials / Social Proof */}
      <section className="relative overflow-hidden">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-green-50 text-green-600 border-none px-4 py-1 rounded-lg font-black uppercase tracking-widest text-[10px]">Social Proof</Badge>
          <h2 className="text-4xl font-black tracking-tight">Voices of <span className="text-blue-600">Success</span></h2>
          <p className="text-gray-500 max-w-lg mx-auto mt-4 font-medium text-sm">Join thousands of students who have already secured their dream jobs with us.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {[
            { 
              name: "Rahul Sharma", 
              exam: "SSC CGL 2023 Selection", 
              quote: "The adaptive bitrate streaming was a lifesaver in my village with poor 4G. Finally, a platform that understands rural India.",
              avatar: "RS",
              color: "border-blue-100 dark:border-blue-900/30"
            },
            { 
              name: "Priya Singh", 
              exam: "IBPS PO - Rank 124", 
              quote: "The mock test engine is exactly like the real TCS iON portal. It helped me overcome my exam-day anxiety completely.",
              avatar: "PS",
              color: "border-green-100 dark:border-green-900/30"
            },
            { 
              name: "Ankit Kumar", 
              exam: "Railways RRB NTPC", 
              quote: "Best doubt resolution community. I used to upload photos of my math problems and get solutions within minutes from experts.",
              avatar: "AK",
              color: "border-purple-100 dark:border-purple-900/30"
            },
          ].map((t, idx) => (
            <div key={idx} className={`bg-white dark:bg-zinc-900 p-10 rounded-[3rem] border ${t.color} shadow-sm hover:shadow-2xl transition-all duration-500 group`}>
              <div className="text-4xl text-blue-600/20 font-serif mb-6 group-hover:scale-110 transition-transform origin-left">&quot;</div>
              <p className="text-gray-600 dark:text-zinc-300 italic mb-10 leading-relaxed font-medium">
                {t.quote}
              </p>
              <div className="flex items-center gap-4 border-t dark:border-zinc-800 pt-8">
                <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center font-black text-blue-600 shadow-inner">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="font-black text-sm">{t.name}</h4>
                  <p className="text-[10px] font-black uppercase text-blue-600 tracking-wider">{t.exam}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Decorative Background for Section */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-64 bg-blue-600/5 blur-[120px] -z-10" />
      </section>

      {/* 5. Pricing / Packages */}
      <section className="bg-zinc-50 dark:bg-zinc-900/40 p-12 sm:p-20 rounded-[4rem] border dark:border-zinc-800">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-black tracking-tight mb-4">Invest in Your <span className="text-blue-600">Future</span></h3>
          <p className="text-gray-500 max-w-lg mx-auto font-medium">Simple, transparent pricing for every student. Choose a plan that fits your preparation stage.</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Plan 1 */}
          <div className="p-10 bg-white dark:bg-zinc-900 border dark:border-zinc-800 rounded-[3rem] flex flex-col hover:shadow-2xl transition-all group">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Focused</span>
            <h4 className="text-2xl font-black mb-6">Individual Batch</h4>
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-5xl font-black">₹499</span>
              <span className="text-sm text-gray-400 font-bold">/batch</span>
            </div>
            <ul className="space-y-4 mb-12 flex-1">
              {['6 Months Validity', 'Class Notes PDF', 'VOD + Live Classes'].map(li => (
                <li key={li} className="flex items-center gap-3 text-sm font-medium text-gray-600 dark:text-zinc-400">
                  <CheckCircle2 className="h-5 w-5 text-blue-600" /> {li}
                </li>
              ))}
            </ul>
            <Button className="w-full h-14 bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-2xl font-black hover:bg-blue-600 hover:text-white transition-all">Buy Batch</Button>
          </div>
          
          {/* Best Value Plan */}
          <div className="p-12 bg-zinc-900 text-white rounded-[3rem] flex flex-col relative overflow-hidden ring-8 ring-blue-600/10 shadow-3xl scale-105">
            <div className="absolute top-6 right-[-35px] bg-yellow-400 text-blue-950 text-[10px] font-black px-10 py-1.5 rotate-45 shadow-lg">PREMIUM</div>
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Unstoppable</span>
            <h4 className="text-2xl font-black mb-6">Yearly Mega Pass</h4>
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-6xl font-black">₹1,999</span>
              <span className="text-sm opacity-50 font-bold">/year</span>
            </div>
            <ul className="space-y-5 mb-12 flex-1">
              {['Access to ALL Batches', '1500+ Mock Tests', 'Personal Mentor', 'DRM Protected App'].map(li => (
                <li key={li} className="flex items-center gap-3 text-sm font-bold opacity-90">
                  <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
                    <CheckCircle2 className="h-3 w-3 text-white" />
                  </div>
                  {li}
                </li>
              ))}
            </ul>
            <Button className="w-full h-16 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-500 shadow-xl shadow-blue-600/20 hover:-translate-y-1 transition-all">Unlock All Access</Button>
          </div>

          {/* Plan 3 */}
          <div className="p-10 bg-white dark:bg-zinc-900 border dark:border-zinc-800 rounded-[3rem] flex flex-col hover:shadow-2xl transition-all group">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Practice Only</span>
            <h4 className="text-2xl font-black mb-6">Test Series</h4>
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-5xl font-black">₹299</span>
              <span className="text-sm text-gray-400 font-bold">/year</span>
            </div>
            <ul className="space-y-4 mb-12 flex-1">
              {['Full Mock Tests', 'PYP Solutions', 'All India Rank'].map(li => (
                <li key={li} className="flex items-center gap-3 text-sm font-medium text-gray-600 dark:text-zinc-400">
                  <CheckCircle2 className="h-5 w-5 text-blue-600" /> {li}
                </li>
              ))}
            </ul>
            <Button className="w-full h-14 bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-2xl font-black hover:bg-blue-600 hover:text-white transition-all">Get Series</Button>
          </div>
        </div>
      </section>

    </div>
  );
}
