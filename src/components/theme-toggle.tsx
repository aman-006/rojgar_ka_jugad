"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function ThemeToggle() {
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger 
        render={
          <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-all">
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="rounded-2xl p-2 border dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <DropdownMenuItem onClick={() => setTheme("light")} className="rounded-xl font-bold text-xs uppercase tracking-widest cursor-pointer px-4 py-2 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")} className="rounded-xl font-bold text-xs uppercase tracking-widest cursor-pointer px-4 py-2 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")} className="rounded-xl font-bold text-xs uppercase tracking-widest cursor-pointer px-4 py-2 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
