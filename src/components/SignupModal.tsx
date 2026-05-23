'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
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

export default function SignupModal() {
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Account created');
      setOpen(false);
      // Usually redirect to a welcome page or login
      router.push('/');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button variant="outline" className="hidden sm:flex border-blue-600 text-blue-600 hover:bg-blue-50 font-medium rounded-lg">
            Sign Up
          </Button>
        }
      />
      <DialogContent className="sm:max-w-[425px] rounded-3xl p-8 border dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <DialogHeader className="text-center mb-4">
          <DialogTitle className="text-3xl font-black">Create Account</DialogTitle>
          <DialogDescription className="text-gray-500">
            Start your exam preparation journey today
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSignup} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="signup-name" className="text-xs font-bold uppercase text-gray-400 px-1">
              Full Name
            </Label>
            <Input
              id="signup-name"
              type="text"
              placeholder="John Doe"
              className="px-5 py-6 bg-gray-50 dark:bg-zinc-900 border-none rounded-2xl text-sm focus-visible:ring-2 focus-visible:ring-blue-500 transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="signup-email" className="text-xs font-bold uppercase text-gray-400 px-1">
              Email Address
            </Label>
            <Input
              id="signup-email"
              type="email"
              placeholder="name@example.com"
              className="px-5 py-6 bg-gray-50 dark:bg-zinc-900 border-none rounded-2xl text-sm focus-visible:ring-2 focus-visible:ring-blue-500 transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="signup-password" className="text-xs font-bold uppercase text-gray-400 px-1">
              Password
            </Label>
            <Input
              id="signup-password"
              type="password"
              placeholder="••••••••"
              className="px-5 py-6 bg-gray-50 dark:bg-zinc-900 border-none rounded-2xl text-sm focus-visible:ring-2 focus-visible:ring-blue-500 transition-all"
              required
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full py-7 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Creating...</span>
              </>
            ) : (
              'Create Account'
            )}
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t dark:border-zinc-800 text-center">
          <p className="text-sm text-gray-500">
            Already have an account?{' '}
            <button 
              onClick={() => { setOpen(false); /* This assumes the parent/header might need to trigger login modal */ }} 
              className="text-blue-600 font-bold hover:underline"
            >
              Login
            </button>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
