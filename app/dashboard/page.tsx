"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { AppShell } from "@/components/layouts/app-shell"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import { Flame, Trophy, Star, BookOpen, ArrowRight, Zap, Clock, Brain, CheckCircle2, Circle } from "lucide-react"

export default function DashboardPage() {
  const [accumulatedXP, setAccumulatedXP] = useState(0)
  
  const [tasks, setTasks] = useState([
    { id: 1, label: "Interface with Cognitive Pipeline Core", xp: 150, done: false },
    { id: 2, label: "Initialize Neural Optimization Tests", xp: 200, done: false },
    { id: 3, label: "Consult NeuroMentor on Python Basics", xp: 100, done: false }
  ])

  useEffect(() => {
    try {
      const lastLessonRaw = localStorage.getItem("lastCompletedLesson")
      if (lastLessonRaw) {
        const lessonObj = JSON.parse(lastLessonRaw)
        if (lessonObj && lessonObj.title) {
          setTasks([
            { id: 1, label: `Analyze Foundations of ${lessonObj.title}`, xp: 150, done: false },
            { id: 2, label: `Construct a mini-concept for ${lessonObj.title}`, xp: 250, done: false },
            { id: 3, label: `Query NeuroMentor on ${lessonObj.title}`, xp: 100, done: false }
          ])
        }
      }
    } catch (err) {
      console.warn("Failed reading daily concept stream.", err)
    }
  }, [])

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(task => {
      if (task.id === id) {
        const newState = !task.done
        setAccumulatedXP(curr => newState ? curr + task.xp : curr - task.xp)
        return { ...task, done: newState }
      }
      return task
    }))
  }

  const completedCount = tasks.filter(t => t.done).length
  const progressPercent = Math.round((completedCount / tasks.length) * 100)

  const tracks = [
    { id: "ai", name: "AI Cognitive Track", value: 0, color: "from-cyber-blue to-cyan-500", icon: Brain },
    { id: "ml", name: "Deep Learning Systems", value: 0, color: "from-cyber-purple to-indigo-500", icon: Zap },
    { id: "robotics", name: "Autonomous Motion Lab", value: 0, color: "from-amber-500 to-orange-500", icon: Trophy }
  ]

  return (
    <AppShell>
      <div className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto relative">
        
        {/* Welcome Header Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-wider bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent uppercase">
              SYSTEM STATUS: <span className="text-cyber-blue neon-text-cyan">ONLINE</span>
            </h1>
            <p className="text-slate-400 mt-2 tracking-wide text-sm md:text-base">Welcome back, Operator_99. Synchronization complete. Ready for runtime.</p>
          </div>
          <Link href="/courses">
            <Button className="font-bold bg-gradient-to-r from-cyber-blue to-cyan-600 text-black hover:opacity-90 shadow-[0_0_15px_rgba(0,243,255,0.2)]" size="lg">
              <Zap className="w-4 h-4 mr-2 fill-current" />
              Resume Core Tracks
            </Button>
          </Link>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Accumulated XP", val: accumulatedXP.toLocaleString(), desc: `+${(tasks.filter(t => t.done).reduce((acc,t) => acc + t.xp, 0)).toLocaleString()} from tasks`, icon: Star, color: "text-yellow-400" },
            { title: "Active Streak", val: "0 Days", desc: "No active multiplier", icon: Flame, color: "text-orange-500" },
            { title: "Global Rank", val: "UNRANKED", desc: "Complete metrics to qualify", icon: Trophy, color: "text-cyber-blue" },
            { title: "Lab Hours", val: "0 Hrs", desc: "Initialize interaction", icon: Clock, color: "text-cyber-purple" }
          ].map((stat, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              key={i}
            >
              <Card className="border-white/5 bg-gradient-to-br from-slate-900/50 to-black hover:border-white/10 h-full">
                <CardContent className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-xs tracking-[0.2em] uppercase font-semibold text-slate-400">{stat.title}</p>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <h3 className="text-3xl font-bold tracking-tight text-white transition-all duration-300">{stat.val}</h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-4 flex items-center">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                    {stat.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Core Progress Split Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Core Tracks */}
          <Card className="lg:col-span-2 border-white/5 bg-slate-900/20 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-lg tracking-widest uppercase font-bold flex items-center">
                <BookOpen className="w-5 h-5 mr-3 text-cyber-blue" />
                Track Synchronizer
              </CardTitle>
              <CardDescription>Current module completeness vector mappings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {tracks.map((track) => {
                const Icon = track.icon
                return (
                  <div key={track.id} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-white/5 text-white/80 border border-white/5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-bold tracking-wide uppercase">{track.name}</span>
                      </div>
                      <Badge variant={track.id === "ai" ? "neonBlue" : track.id === "ml" ? "neonPurple" : "outline"} className="text-[10px]">
                        {track.value}% SYNCD
                      </Badge>
                    </div>
                    <Progress value={track.value} indicatorClassName={`bg-gradient-to-r ${track.color}`} />
                  </div>
                )
              })}
            </CardContent>
          </Card>

          {/* STATEFUL DAILY TASK COMPLETION SYSTEM */}
          <Card className="border-white/10 bg-slate-950 relative overflow-hidden">
            
            {/* Dynamic glowing overlay block when all are done */}
            {completedCount === tasks.length && (
              <div className="absolute inset-0 bg-cyber-blue/5 pointer-events-none animate-pulse-glow border border-cyber-blue/30"></div>
            )}

            <CardHeader className="border-b border-white/5">
              <div className="flex justify-between items-center">
                <CardTitle className="text-sm font-mono uppercase tracking-widest flex items-center font-bold text-white">
                  <Flame className="w-4 h-4 mr-2 text-orange-500" />
                  Daily Matrix Target
                </CardTitle>
                <span className="text-[10px] font-bold text-slate-500 font-mono">{progressPercent}%</span>
              </div>
              <Progress value={progressPercent} className="h-1 mt-2" indicatorClassName="bg-orange-500" />
            </CardHeader>

            <CardContent className="p-4 space-y-3">
              {tasks.map((task) => (
                <div 
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between group ${
                    task.done 
                      ? "bg-green-950/20 border-green-500/40 text-green-400" 
                      : "bg-slate-900/30 border-white/5 hover:border-white/10 text-slate-300"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    {task.done ? (
                      <CheckCircle2 className="w-5 h-5 text-green-400 fill-green-950 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-600 group-hover:text-cyber-blue transition-colors shrink-0" />
                    )}
                    <span className={`text-xs font-medium tracking-wide ${task.done ? "line-through opacity-60" : ""}`}>
                      {task.label}
                    </span>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={`text-[9px] font-mono shrink-0 ${task.done ? "border-green-500/20 text-green-400" : "border-slate-800 text-slate-500"}`}
                  >
                    +{task.xp} XP
                  </Badge>
                </div>
              ))}

              {completedCount === tasks.length && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-r from-orange-600 to-amber-600 text-white p-3 rounded-xl text-center text-xs font-bold uppercase tracking-widest mt-4 shadow-lg animate-pulse"
                >
                  🎉 Daily Sequence Sunk! Streak Extended
                </motion.div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recommended Flow Section */}
        <div>
          <h2 className="text-xl font-bold uppercase tracking-widest mb-6 flex items-center text-white">
            <span className="inline-block w-2 h-2 rounded bg-cyber-blue mr-3"></span>
            Recommended Directives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Sensor Integration Basics", track: "Robotics", level: "Beginner", time: "15m" },
              { title: "Recurrent Nets & LSTM Flow", track: "ML Core", level: "Intermediate", time: "25m" },
              { title: "RAG Pipeline Verification", track: "AI Core", level: "Advanced", time: "35m" }
            ].map((rec, i) => (
              <Card key={i} className="border-white/5 hover:border-cyber-blue/30 cursor-pointer hover:shadow-[0_0_20px_rgba(0,243,255,0.05)] transition-all group bg-slate-950">
                <CardContent className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <Badge variant="outline" className="text-[10px] tracking-wider">{rec.track}</Badge>
                    <span className="text-xs text-slate-500 flex items-center"><Clock className="w-3.5 h-3.5 mr-1" /> {rec.time}</span>
                  </div>
                  <h4 className="text-lg font-bold tracking-wide group-hover:text-cyber-blue transition-colors mb-4">{rec.title}</h4>
                  <div className="flex justify-between items-center border-t border-white/5 pt-4">
                    <span className="text-xs text-slate-400 font-medium">LVL: {rec.level}</span>
                    <div className="p-2 rounded-lg bg-white/5 group-hover:bg-cyber-blue group-hover:text-black transition-all duration-300">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
