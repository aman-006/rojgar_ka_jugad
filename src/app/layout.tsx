import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rojgar Ka Jugaad - High Performance Learning",
  description: "Optimized educational platform for target exams and high-performance learning.",
};

import Link from "next/link";
import { MessageCircle, Send, Camera, PlayCircle } from "lucide-react";
import Logo from "@/components/Logo";
import LoginModal from "@/components/LoginModal";
import SignupModal from "@/components/SignupModal";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md dark:bg-zinc-950/80 dark:border-zinc-800 transition-colors">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
              <Link href="/" className="hover:opacity-90 transition-opacity">
                <Logo />
              </Link>
              <nav className="hidden md:flex gap-10">
                <Link href="/courses" className="text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">Courses</Link>
                <Link href="/tests" className="text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">Mock Tests</Link>
                <Link href="/community" className="text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">Community</Link>
                <Link href="/pricing" className="text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">Pricing</Link>
                <Link href="/about" className="text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">About</Link>
                <Link href="/success-stories" className="text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">Stories</Link>
              </nav>
              <div className="flex items-center gap-4">
                <div className="hidden lg:flex items-center">
                   <ThemeToggle />
                </div>
                <SignupModal />
                <LoginModal />
              </div>
            </div>
          </header>

          <main className="flex-1">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              {children}
            </div>
          </main>

          <footer className="relative bg-zinc-50 dark:bg-zinc-950 border-t dark:border-zinc-900 pt-24 pb-12 overflow-hidden mt-32">
            {/* BG Decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-20" />
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
                {/* Brand Section */}
                <div className="lg:col-span-4 space-y-8">
                  <Logo />
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium max-w-sm">
                    India&apos;s premier high-performance learning engine. Optimized for low-bandwidth 4G, 
                    engineered for high-stakes results. Get the &quot;Jugaad&quot; you need to succeed.
                  </p>
                  <div className="flex gap-4">
                    {[
                      { icon: <MessageCircle className="h-4 w-4" />, label: 'Facebook' },
                      { icon: <Send className="h-4 w-4" />, label: 'Twitter' },
                      { icon: <Camera className="h-4 w-4" />, label: 'Instagram' },
                      { icon: <PlayCircle className="h-4 w-4" />, label: 'Youtube' },
                    ].map((social) => (
                      <div key={social.label} className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-900 border dark:border-zinc-800 flex items-center justify-center cursor-pointer hover:border-blue-500 hover:text-blue-500 transition-all group">
                         <div className="group-hover:scale-110 transition-transform">{social.icon}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Links */}
                <div className="lg:col-span-2 space-y-8">
                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-400">Platform</h4>
                  <ul className="space-y-4 text-sm font-bold">
                    <li><Link href="/courses" className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">Courses</Link></li>
                    <li><Link href="/tests" className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">Test Engine</Link></li>
                    <li><Link href="/community" className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">Community</Link></li>
                    <li><Link href="/success-stories" className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">Selection Wall</Link></li>
                  </ul>
                </div>

                {/* Support */}
                <div className="lg:col-span-2 space-y-8">
                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-400">Support</h4>
                  <ul className="space-y-4 text-sm font-bold">
                    <li><Link href="/help" className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">Help Center</Link></li>
                    <li><Link href="/contact" className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">Contact Us</Link></li>
                    <li><Link href="/admin" className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">Admin Hub</Link></li>
                    <li><Link href="/privacy" className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">Legal Info</Link></li>
                  </ul>
                </div>

                {/* Newsletter */}
                <div className="lg:col-span-4 space-y-8">
                  <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-violet-700 text-white shadow-2xl shadow-blue-500/20 relative overflow-hidden group">
                     <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                     <h4 className="text-xl font-black mb-2 relative z-10">Join the Elite 1%</h4>
                     <p className="text-xs font-medium text-blue-100 mb-6 relative z-10">Get weekly &quot;Jugaad&quot; tips and exam alerts.</p>
                     <div className="flex gap-2 relative z-10">
                        <input 
                          type="email" 
                          placeholder="Email" 
                          className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-xs focus:outline-none focus:bg-white/20 transition-all placeholder:text-white/40"
                        />
                        <button className="bg-white text-blue-600 font-black px-4 py-3 rounded-xl text-xs hover:bg-zinc-100 transition-colors">
                          Join
                        </button>
                     </div>
                  </div>
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="pt-8 border-t dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-6">
                  <p className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.3em]">
                    © 2026 ROJGAR KA JUGAAD
                  </p>
                  <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800 hidden md:block" />
                  <p className="text-[10px] font-bold text-zinc-400 uppercase hidden md:block">
                    Built for the next generation of achievers
                  </p>
                </div>
                
                <div className="flex items-center gap-8">
                   <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                      </span>
                      <span className="text-[10px] font-black uppercase text-zinc-500">Servers Live</span>
                   </div>
                   <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
                   <div className="flex items-center gap-3">
                      <ThemeToggle />
                      <span className="text-[10px] font-black uppercase text-zinc-500">Theme</span>
                   </div>
                </div>
              </div>
            </div>
          </footer>

          {/* Mobile Bottom Navigation */}
          <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around items-center py-3 dark:bg-zinc-950 dark:border-zinc-900 z-50">
            <Link href="/" className="flex flex-col items-center gap-1 text-zinc-600 dark:text-zinc-400">
              <span className="text-xl">🏠</span>
              <span className="text-[10px] uppercase font-bold">Home</span>
            </Link>
            <Link href="/courses" className="flex flex-col items-center gap-1 text-zinc-600 dark:text-zinc-400">
              <span className="text-xl">📚</span>
              <span className="text-[10px] uppercase font-bold">Courses</span>
            </Link>
            <Link href="/tests" className="flex flex-col items-center gap-1 text-zinc-600 dark:text-zinc-400">
              <span className="text-xl">📝</span>
              <span className="text-[10px] uppercase font-bold">Tests</span>
            </Link>
            <div className="flex flex-col items-center gap-1 text-zinc-600 dark:text-zinc-400">
               <ThemeToggle />
               <span className="text-[10px] uppercase font-bold">Theme</span>
            </div>
          </nav>
        </ThemeProvider>
      </body>
    </html>
  );
}
