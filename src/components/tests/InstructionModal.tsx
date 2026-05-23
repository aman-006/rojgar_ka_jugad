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
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface InstructionModalProps {
  test: {
    title: string;
    questions: number;
    time: string;
    marks: number;
  };
  trigger: React.ReactElement;
}

export default function InstructionModal({ test, trigger }: InstructionModalProps) {
  const [agreed, setAgreed] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleStart = () => {
    if (agreed) {
      setOpen(false);
      router.push('/tests/demo');
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger} />
      <DialogContent className="sm:max-w-[600px] rounded-3xl p-8 bg-white dark:bg-zinc-950 border dark:border-zinc-800">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-2xl font-black">{test.title}</DialogTitle>
          <DialogDescription className="text-gray-500">
            Please read the instructions carefully before starting the test.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 max-h-[40vh] overflow-y-auto pr-2 text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
          <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-zinc-900 rounded-2xl border dark:border-zinc-800 text-center">
            <div>
              <p className="text-[10px] font-bold uppercase opacity-50">Questions</p>
              <p className="text-lg font-black text-zinc-800 dark:text-white">{test.questions}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase opacity-50">Duration</p>
              <p className="text-lg font-black text-zinc-800 dark:text-white">{test.time}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase opacity-50">Max Marks</p>
              <p className="text-lg font-black text-zinc-800 dark:text-white">{test.marks}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-zinc-800 dark:text-white">General Instructions:</h4>
            <ul className="list-disc pl-5 space-y-2">
              <li>The test contains {test.questions} multiple-choice questions.</li>
              <li>There is a negative marking of 0.25 for each wrong answer.</li>
              <li>You can switch between sections at any time (if applicable).</li>
              <li>The clock will be set at the server. The countdown timer in the top right corner of the screen will display the remaining time available for you to complete the examination.</li>
              <li>Do not refresh or close the browser window during the test.</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t dark:border-zinc-800 mt-6">
          <label className="flex items-start gap-3 cursor-pointer group">
            <input 
              type="checkbox" 
              checked={agreed} 
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors leading-tight">
              I have read and understood the instructions. All computer hardware allotted to me are in proper working condition. I agree that I am not in possession of any prohibited items.
            </span>
          </label>
        </div>

        <DialogFooter className="mt-8 flex gap-3">
          <Button variant="ghost" onClick={() => setOpen(false)} className="rounded-xl font-bold">Cancel</Button>
          <Button 
            onClick={handleStart} 
            disabled={!agreed}
            className="bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl px-10 h-12 shadow-lg shadow-blue-500/20 disabled:opacity-50"
          >
            I am ready to begin
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
