'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { ThumbsUp, MessageSquare, Flag, Share2 } from "lucide-react";

export type Post = {
  id: string;
  author: {
    name: string;
    avatar?: string;
    initials: string;
  };
  time: string;
  category: string;
  title: string;
  content: string;
  image?: string;
  likes: number;
  commentsCount: number;
  hasLiked: boolean;
};

interface PostCardProps {
  post: Post;
  onLike: (id: string) => void;
}

export default function PostCard({ post, onLike }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.hasLiked);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    onLike(post.id);
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  return (
    <Card className="rounded-3xl border dark:border-zinc-800 shadow-sm hover:shadow-md transition-all overflow-hidden bg-white dark:bg-zinc-900">
      <CardHeader className="p-6 pb-0 flex flex-row items-center gap-4">
        <Avatar className="h-10 w-10 border dark:border-zinc-800">
          <AvatarImage src={post.author.avatar} />
          <AvatarFallback className="bg-blue-100 text-blue-600 font-bold">{post.author.initials}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold truncate">{post.author.name}</h4>
            <span className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold">
              {post.category}
            </span>
          </div>
          <p className="text-[10px] text-gray-500">{post.time}</p>
        </div>
        <Button variant="ghost" size="icon-sm" className="text-gray-400">
          <Flag className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <h3 className="text-lg font-bold leading-tight">{post.title}</h3>
        <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed whitespace-pre-wrap">
          {post.content}
        </p>
        
        {post.image && (
          <div className="rounded-2xl overflow-hidden border dark:border-zinc-800 aspect-video bg-gray-100 dark:bg-zinc-800 relative group">
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/20 transition-opacity cursor-pointer">
               <span className="text-white font-bold text-xs bg-black/40 px-3 py-1.5 rounded-full">View Full Image</span>
            </div>
            <div className="w-full h-full flex items-center justify-center text-gray-400">
               <span className="text-4xl">🖼️</span>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="px-6 py-4 bg-gray-50/50 dark:bg-zinc-800/50 border-t dark:border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-1 sm:gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            className={`gap-2 ${isLiked ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/30' : 'text-gray-500'}`}
            onClick={handleLike}
          >
            <ThumbsUp className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
            <span className="text-xs font-bold">{likes}</span>
          </Button>
          <Button variant="ghost" size="sm" className="gap-2 text-gray-500">
            <MessageSquare className="h-4 w-4" />
            <span className="text-xs font-bold">{post.commentsCount}</span>
          </Button>
        </div>
        <Button variant="ghost" size="sm" className="gap-2 text-gray-500">
          <Share2 className="h-4 w-4" />
          <span className="hidden sm:inline text-xs font-bold">Share</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
