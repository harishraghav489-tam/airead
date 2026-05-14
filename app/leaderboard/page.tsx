"use client"

import React from "react"
import { AppShell } from "@/components/layouts/app-shell"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Flame, Star, ShieldCheck, ChevronUp, Zap } from "lucide-react"

const TOP_THREE = [
  { rank: 2, name: "NEURAL_ARCH", xp: 145900, streak: 45, avatar: "NA", color: "border-slate-400" },
  { rank: 1, name: "CYBER_KING", xp: 204500, streak: 88, avatar: "CK", color: "border-cyber-blue shadow-neon-cyan animate-pulse-glow" },
  { rank: 3, name: "ROBO_DOC", xp: 122400, streak: 32, avatar: "RD", color: "border-amber-600" },
]

const LIST = [
  { rank: 4, name: "QUANTUM_Q", xp: 98400, streak: 12, up: true },
  { rank: 5, name: "GHOST_OPS", xp: 87100, streak: 24, up: false },
  { rank: 6, name: "MATRIX_DEV", xp: 76500, streak: 19, up: true },
  { rank: 7, name: "SIGMA_MIND", xp: 65300, streak: 8, up: true },
  { rank: 8, name: "CODE_RONIN", xp: 54200, streak: 5, up: false },
]

export default function LeaderboardPage() {
  return (
    <AppShell>
      <div className="p-6 md:p-10 space-y-8 max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <div className="inline-flex p-3 rounded-2xl bg-cyber-blue/10 border border-cyber-blue/20 text-cyber-blue shadow-[0_0_20px_rgba(0,243,255,0.1)] mb-2">
            <Trophy className="w-8 h-8" />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold uppercase tracking-[0.2em] text-white">
            Nexus <span className="text-cyber-blue">Apex</span>
          </h1>
          <p className="text-slate-400 text-sm tracking-wide uppercase font-mono">Global Performance Matrix Ranking</p>
        </div>

        {/* Top 3 Visual Podiums */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 items-end">
          
          {/* Rank 2 */}
          <div className="order-2 md:order-1 flex flex-col items-center">
            <div className={`w-20 h-20 rounded-full border-2 flex items-center justify-center text-xl font-extrabold bg-slate-950 mb-4 relative ${TOP_THREE[0].color}`}>
              <div className="absolute -top-2 right-0 p-1 rounded-full bg-slate-700 border border-white/20 text-[10px] font-bold text-white h-6 w-6 flex items-center justify-center">2</div>
              {TOP_THREE[0].avatar}
            </div>
            <h3 className="font-bold text-white tracking-wider">{TOP_THREE[0].name}</h3>
            <div className="flex items-center space-x-2 mt-1 text-xs font-mono text-slate-400">
              <Star className="w-3.5 h-3.5 text-yellow-400" />
              <span>{TOP_THREE[0].xp.toLocaleString()} XP</span>
            </div>
          </div>

          {/* Rank 1 - The Winner! Big Focus */}
          <div className="order-1 md:order-2 flex flex-col items-center">
            <div className={`w-28 h-28 rounded-full border-[3px] flex items-center justify-center text-3xl font-black bg-slate-950 mb-4 relative shadow-[0_0_30px_rgba(0,243,255,0.2)] ${TOP_THREE[1].color}`}>
              <div className="absolute -top-3 right-2 p-1.5 rounded-full bg-cyber-blue text-black h-8 w-8 flex items-center justify-center font-extrabold shadow-[0_0_15px_rgba(0,243,255,1)] animate-bounce">
                <Trophy className="w-4 h-4 fill-current" />
              </div>
              {TOP_THREE[1].avatar}
            </div>
            <Badge variant="neonBlue" className="mb-2">GRANDMASTER</Badge>
            <h3 className="font-black text-xl text-cyber-blue tracking-widest neon-text-cyan uppercase">{TOP_THREE[1].name}</h3>
            <div className="flex items-center space-x-2 mt-1 font-mono text-slate-200 text-sm font-bold">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span>{TOP_THREE[1].xp.toLocaleString()} XP</span>
            </div>
            <div className="flex items-center text-orange-500 text-xs mt-2 font-bold bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full animate-pulse">
              <Flame className="w-3.5 h-3.5 mr-1 fill-current" />
              {TOP_THREE[1].streak} DAY STREAK
            </div>
          </div>

          {/* Rank 3 */}
          <div className="order-3 flex flex-col items-center">
            <div className={`w-20 h-20 rounded-full border-2 flex items-center justify-center text-xl font-extrabold bg-slate-950 mb-4 relative ${TOP_THREE[2].color}`}>
              <div className="absolute -top-2 right-0 p-1 rounded-full bg-amber-800 border border-white/20 text-[10px] font-bold text-white h-6 w-6 flex items-center justify-center">3</div>
              {TOP_THREE[2].avatar}
            </div>
            <h3 className="font-bold text-white tracking-wider">{TOP_THREE[2].name}</h3>
            <div className="flex items-center space-x-2 mt-1 text-xs font-mono text-slate-400">
              <Star className="w-3.5 h-3.5 text-yellow-400" />
              <span>{TOP_THREE[2].xp.toLocaleString()} XP</span>
            </div>
          </div>

        </div>

        {/* Rest of the Table List */}
        <Card className="border-white/5 bg-slate-950/30 backdrop-blur-xl mt-8 overflow-hidden">
          <CardContent className="p-0">
            <div className="grid grid-cols-12 gap-4 p-4 bg-black/40 border-b border-white/5 text-xs font-mono font-bold text-slate-500 uppercase tracking-widest">
              <div className="col-span-2 text-center">Rank</div>
              <div className="col-span-5">Operator</div>
              <div className="col-span-3 text-right">Matrix XP</div>
              <div className="col-span-2 text-center">Streak</div>
            </div>
            
            <div className="divide-y divide-white/5">
              {LIST.map((op, i) => (
                <div key={op.rank} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-white/[0.02] transition-all group">
                  <div className="col-span-2 flex items-center justify-center font-mono text-sm font-bold text-slate-400">
                    {op.up ? (
                      <ChevronUp className="w-3.5 h-3.5 text-green-500 mr-1 shrink-0" />
                    ) : (
                      <div className="w-3.5 mr-1" />
                    )}
                    #{op.rank}
                  </div>
                  <div className="col-span-5 flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center font-bold text-xs group-hover:text-cyber-blue transition-colors font-mono">
                      {op.name.substring(0, 2)}
                    </div>
                    <span className="font-bold tracking-wider text-slate-300 text-sm group-hover:text-white transition-colors">{op.name}</span>
                    {op.xp > 90000 && <ShieldCheck className="w-4 h-4 text-cyber-purple shrink-0" />}
                  </div>
                  <div className="col-span-3 text-right font-mono text-sm text-slate-200 font-bold">
                    {op.xp.toLocaleString()}
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <div className="flex items-center space-x-1 px-2 py-0.5 rounded bg-orange-500/5 border border-orange-500/10 text-[10px] text-orange-400 font-mono">
                      <Flame className="w-3 h-3 fill-current" />
                      <span>{op.streak}d</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>
    </AppShell>
  )
}
