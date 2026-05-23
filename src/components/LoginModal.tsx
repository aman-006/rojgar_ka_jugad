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
import Link from 'next/link';

export default function LoginModal() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      if (email && password) {
        console.log('Login successful');
        setOpen(false);
        router.push('/');
      } else {
        setError('Please enter both email and password.');
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger 
        render={
          <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg">
            Login
          </Button>
        }
      />
      <DialogContent className="sm:max-w-[425px] rounded-3xl p-8 border dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <DialogHeader className="text-center mb-4">
          <DialogTitle className="text-3xl font-black">Welcome Back</DialogTitle>
          <DialogDescription className="text-gray-500">
            Login to continue your preparation
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <div className="p-4 bg-red-50 text-red-600 text-xs font-bold rounded-xl border border-red-100">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email-modal" className="text-xs font-bold uppercase text-gray-400 px-1">
              Email Address
            </Label>
            <Input
              id="email-modal"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="px-5 py-6 bg-gray-50 dark:bg-zinc-900 border-none rounded-2xl text-sm focus-visible:ring-2 focus-visible:ring-blue-500 transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <Label htmlFor="password-modal" className="text-xs font-bold uppercase text-gray-400">
                Password
              </Label>
              <Link href="#" className="text-[10px] font-bold text-blue-600 hover:underline">
                Forgot Password?
              </Link>
            </div>
            <Input
              id="password-modal"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
                <span>Logging in...</span>
              </>
            ) : (
              'Login'
            )}
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t dark:border-zinc-800 text-center">
          <p className="text-sm text-gray-500">
            Don&apos;t have an account?{' '}
            <button 
              onClick={() => { setOpen(false); router.push('/signup'); }} 
              className="text-blue-600 font-bold hover:underline"
            >
              Sign Up
            </button>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
