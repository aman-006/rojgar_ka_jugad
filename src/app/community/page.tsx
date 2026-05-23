'use client';

import { useState, useMemo } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, TrendingUp, Users, Award } from "lucide-react";
import PostCard, { Post } from "@/components/community/PostCard";
import CreatePostModal from "@/components/community/CreatePostModal";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    author: { name: 'Rahul Sharma', initials: 'RS' },
    time: '2 hours ago',
    category: 'Mathematics',
    title: 'Can someone explain the shortcut for finding cube roots?',
    content: "I'm struggling with the time limit in SSC CGL. Any quick tricks for large numbers like 79507 or 148877? I need to solve these in under 5 seconds.",
    likes: 24,
    commentsCount: 8,
    hasLiked: false,
    image: 'doubt_image_1.jpg'
  },
  {
    id: '2',
    author: { name: 'Priya Singh', initials: 'PS' },
    time: '5 hours ago',
    category: 'English',
    title: 'Rules for Active/Passive voice transformation in Interrogative sentences',
    content: "I always get confused when the sentence starts with 'Who' or 'Whom'. For example: 'Who wrote this book?' -> 'By whom was this book written?' is clear, but what about more complex ones?",
    likes: 15,
    commentsCount: 3,
    hasLiked: true
  },
  {
    id: '3',
    author: { name: 'Ankit Kumar', initials: 'AK' },
    time: '1 day ago',
    category: 'General Awareness',
    title: 'Important Current Affairs for June 2024?',
    content: "Can anyone provide a consolidated list of important summits and awards for the last month? I have my RRB NTPC exam coming up next week.",
    likes: 42,
    commentsCount: 12,
    hasLiked: false
  }
];

const CATEGORIES = ['All', 'General', 'Mathematics', 'Reasoning', 'English', 'General Awareness'];

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           post.content.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [posts, activeCategory, searchQuery]);

  const handleLike = (id: string) => {
    // In a real app, this would be an API call
    console.log('Liked post:', id);
  };

  const addNewPost = (newPost: Post) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-zinc-950 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">Community <span className="text-blue-600">Forum</span></h1>
            <p className="text-gray-500 text-sm">Clear your doubts with 50k+ active aspirants and expert mentors.</p>
          </div>
          <CreatePostModal onPostCreated={addNewPost} />
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar: Filters & Stats */}
          <div className="space-y-8 order-2 lg:order-1">
            
            {/* Search */}
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
              <Input 
                placeholder="Search doubts..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 py-6 bg-white dark:bg-zinc-900 border-none rounded-2xl shadow-sm focus-visible:ring-2 focus-visible:ring-blue-500"
              />
            </div>

            {/* Desktop Categories */}
            <div className="hidden lg:block bg-white dark:bg-zinc-900 rounded-3xl p-6 border dark:border-zinc-800 shadow-sm">
              <h3 className="text-xs font-black uppercase text-gray-400 tracking-widest mb-6 px-2 flex items-center gap-2">
                <Filter className="h-3 w-3" /> Categories
              </h3>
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

            {/* Trending / Stats */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl">
              <h3 className="text-xs font-bold uppercase opacity-80 mb-6 flex items-center gap-2">
                <TrendingUp className="h-3 w-3" /> Platform Activity
              </h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-lg font-black">52.4k</p>
                    <p className="text-[10px] opacity-70 uppercase font-bold tracking-wider">Active Aspirants</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-lg font-black">1.2k</p>
                    <p className="text-[10px] opacity-70 uppercase font-bold tracking-wider">Expert Mentors</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content: Posts Feed */}
          <div className="lg:col-span-3 space-y-8 order-1 lg:order-2">
            
            {/* Mobile Categories (Scrollable) */}
            <div className="lg:hidden">
               <Tabs defaultValue="All" className="w-full">
                 <TabsList className="bg-white dark:bg-zinc-900 h-12 p-1 rounded-xl w-full justify-start overflow-x-auto border dark:border-zinc-800">
                    {CATEGORIES.map(cat => (
                      <TabsTrigger 
                        key={cat} 
                        value={cat} 
                        onClick={() => setActiveCategory(cat)}
                        className="rounded-lg px-4 text-xs font-bold data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                      >
                        {cat}
                      </TabsTrigger>
                    ))}
                 </TabsList>
               </Tabs>
            </div>

            <div className="space-y-6">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <PostCard key={post.id} post={post} onLike={handleLike} />
                ))
              ) : (
                <div className="py-20 text-center bg-white dark:bg-zinc-900 rounded-[2.5rem] border dark:border-zinc-800 shadow-sm">
                  <div className="text-6xl mb-6 opacity-20">🔍</div>
                  <h3 className="text-xl font-bold mb-2">No doubts found</h3>
                  <p className="text-gray-500 text-sm">Try adjusting your search or category filters.</p>
                  <Button 
                    variant="link" 
                    className="text-blue-600 mt-4 font-bold"
                    onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                  >
                    Clear all filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
