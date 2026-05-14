"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { 
  LayoutDashboard, 
  BookOpen, 
  Gamepad2, 
  Terminal, 
  MessageSquareCode, 
  Trophy, 
  Settings, 
  Cpu,
  LogOut,
  Menu
} from "lucide-react"
import { Button } from "@/components/ui/button"

const menuItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Tracks", href: "/courses", icon: BookOpen },
  { label: "Playground", href: "/playground", icon: Terminal },
  { label: "AI Mentor", href: "/ai-mentor", icon: MessageSquareCode },
  { label: "Leaderboard", href: "/leaderboard", icon: Trophy },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <div className="flex h-screen w-screen bg-cyber-black overflow-hidden text-white">
      {/* Sidebar Shell */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-slate-950/90 backdrop-blur-xl border-r border-white/5 flex flex-col overflow-y-auto transition-transform duration-300 md:relative md:translate-x-0 custom-scrollbar",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Brand Header */}
        <div className="p-6 flex items-center space-x-3 border-b border-white/5">
          <div className="p-2 rounded-lg bg-gradient-to-br from-cyber-blue to-cyber-purple shadow-[0_0_10px_rgba(0,243,255,0.3)]">
            <Cpu className="h-5 w-5 text-black font-bold" />
          </div>
          <span className="font-bold tracking-[0.2em] text-sm uppercase text-white">
            Nexus<span className="text-cyber-blue">AI</span>
          </span>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-2 shrink-0">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
            
            return (
              <Link key={item.href} href={item.href}>
                <div className={cn(
                  "flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium tracking-wider transition-all duration-200 group relative cursor-pointer",
                  isActive 
                    ? "bg-gradient-to-r from-cyber-blue/20 to-transparent text-cyber-blue shadow-[inset_3px_0_0_rgba(0,243,255,1)]" 
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                )}>
                  <Icon className={cn(
                    "h-5 w-5 transition-transform group-hover:scale-110",
                    isActive ? "text-cyber-blue" : "text-slate-400 group-hover:text-white"
                  )} />
                  <span>{item.label}</span>
                </div>
              </Link>
            )
          })}
        </nav>

        {/* Bottom Sidebar Profile / Action */}
        <div className="p-4 border-t border-white/5 space-y-2 mt-auto shrink-0">
          <div className="flex items-center space-x-3 p-3 bg-slate-900/50 rounded-xl border border-white/5">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyber-blue via-cyber-purple to-pink-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-xs font-bold">OP</div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">OPERATOR_99</p>
              <p className="text-xs text-slate-500 truncate">LEVEL 4 ADMIN</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-full flex justify-start items-center text-slate-400 hover:text-red-400">
            <LogOut className="h-4 w-4 mr-2" />
            Disconnect
          </Button>
        </div>
      </aside>

      {/* Main Canvas Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Mobile Top Nav */}
        <header className="md:hidden h-16 px-6 flex items-center border-b border-white/5 bg-slate-950/80 backdrop-blur-md z-40">
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
            <Menu className="h-6 w-6" />
          </Button>
          <div className="ml-4 flex items-center space-x-2">
            <Cpu className="h-5 w-5 text-cyber-blue" />
            <span className="font-bold text-xs tracking-[0.2em] uppercase">NexusAI</span>
          </div>
        </header>
        
        {/* Ambient Top Shadow Overlay */}
        <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/50 to-transparent pointer-events-none z-10"></div>

        {/* Dynamic Content Canvas */}
        <main className="flex-1 overflow-y-auto relative z-0">
          {children}
        </main>
      </div>

      {/* Mobile Drawer Backdrop Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden" onClick={() => setIsOpen(false)} />
      )}
    </div>
  )
}
