'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PenSquare, Image as ImageIcon } from "lucide-react";
import { Post } from './PostCard';

interface CreatePostModalProps {
  onPostCreated: (post: Post) => void;
}

export default function CreatePostModal({ onPostCreated }: CreatePostModalProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate creation
    setTimeout(() => {
      const newPost: Post = {
        id: Math.random().toString(36).substr(2, 9),
        author: {
          name: "Test User", // Ideally from auth
          initials: "TU"
        },
        time: "Just now",
        category,
        title,
        content,
        likes: 0,
        commentsCount: 0,
        hasLiked: false
      };

      onPostCreated(newPost);
      setTitle('');
      setContent('');
      setCategory('General');
      setIsLoading(false);
      setOpen(false);
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <Button className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl gap-2 h-11 px-6 shadow-lg shadow-blue-500/20">
          <PenSquare className="h-4 w-4" />
          <span>Post a Doubt</span>
        </Button>
      } />
      <DialogContent className="sm:max-w-[550px] rounded-3xl p-8 bg-white dark:bg-zinc-950 border dark:border-zinc-800">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-2xl font-black">Ask the Community</DialogTitle>
          <DialogDescription className="text-gray-500">
            Got a doubt? Describe it clearly and get help from fellow aspirants and mentors.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="category-select" className="text-xs font-bold uppercase text-gray-400 px-1">Category</Label>
            <div className="flex flex-wrap gap-2">
              {['General', 'Mathematics', 'Reasoning', 'English', 'General Awareness'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                    category === cat 
                      ? 'bg-blue-600 text-white border-blue-600' 
                      : 'bg-gray-50 dark:bg-zinc-900 border-transparent hover:border-gray-300 dark:hover:border-zinc-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="post-title" className="text-xs font-bold uppercase text-gray-400 px-1">Question Title</Label>
            <Input 
              id="post-title" 
              placeholder="Briefly state your doubt..." 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="px-5 py-6 bg-gray-50 dark:bg-zinc-900 border-none rounded-2xl text-sm"
              required 
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="post-content" className="text-xs font-bold uppercase text-gray-400 px-1">Full Description</Label>
            <Textarea 
              id="post-content" 
              placeholder="Add more details about your doubt..." 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="px-5 py-4 bg-gray-50 dark:bg-zinc-900 border-none rounded-2xl text-sm min-h-[120px] resize-none"
              required 
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t dark:border-zinc-800">
            <Button type="button" variant="ghost" className="gap-2 text-gray-500 hover:text-blue-600 px-2">
              <ImageIcon className="h-5 w-5" />
              <span className="text-xs font-bold">Attach Photo</span>
            </Button>
            <div className="flex gap-3">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="rounded-xl font-bold">Cancel</Button>
              <Button type="submit" disabled={isLoading} className="bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl px-8 h-11">
                {isLoading ? "Posting..." : "Post Now"}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
