"use client"

import React from "react"
import Link from "next/link"
import { AppShell } from "@/components/layouts/app-shell"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, Layers, Terminal, ArrowRight, Lock, CheckCircle2, Clock } from "lucide-react"
import { motion } from "framer-motion"

const COURSES = [
  {
    id: 1,
    title: "LLM Architectures & Foundations",
    track: "AI Core",
    difficulty: "Beginner",
    duration: "10 Hours",
    progress: 0,
    icon: Brain,
    color: "border-cyber-blue",
    theme: "cyber-blue",
    url: "https://huggingface.co/learn/nlp-course"
  },
  {
    id: 2,
    title: "Cognitive Agents & Reasoning",
    track: "AI Core",
    difficulty: "Intermediate",
    duration: "18 Hours",
    progress: 0,
    icon: Brain,
    color: "border-cyber-blue",
    theme: "cyber-blue",
    url: "https://python.langchain.com/docs/get_started/introduction"
  },
  {
    id: 3,
    title: "Advanced RAG & Graph Pipelines",
    track: "AI Core",
    difficulty: "Advanced",
    duration: "25 Hours",
    progress: 0,
    icon: Brain,
    locked: false,
    color: "border-cyber-blue",
    theme: "cyber-blue",
    url: "https://docs.llamaindex.ai/"
  },
  {
    id: 4,
    title: "Neural Calculus & Statistics",
    track: "ML Core",
    difficulty: "Beginner",
    duration: "12 Hours",
    progress: 0,
    icon: Layers,
    color: "border-cyber-purple",
    theme: "cyber-purple",
    url: "https://www.3blue1brown.com/topics/neural-networks"
  },
  {
    id: 5,
    title: "Recurrent Networks & LSTM",
    track: "ML Core",
    difficulty: "Intermediate",
    duration: "20 Hours",
    progress: 0,
    icon: Layers,
    color: "border-cyber-purple",
    theme: "cyber-purple",
    url: "https://pytorch.org/tutorials/"
  },
  {
    id: 6,
    title: "IoT Electronics & Mechanics",
    track: "Robotics",
    difficulty: "Beginner",
    duration: "15 Hours",
    progress: 0,
    icon: Terminal,
    color: "border-amber-500",
    theme: "amber-500",
    url: "https://www.arduino.cc/en/Guide"
  }
]

export default function CoursesPage() {
  return (
    <AppShell>
      <div className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="border-b border-white/5 pb-6">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-wider text-white uppercase">
            Directive <span className="text-cyber-blue">Repositories</span>
          </h1>
          <p className="text-slate-400 mt-2 tracking-wide max-w-2xl">Select an integrated pathway to interface with. Unlock advanced nodes by finalizing prior synchronization matrices.</p>
        </div>

        {/* Filtering Track Tabs Mock */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 shrink-0">
          {["ALL PIPELINES", "AI CORE", "ML CORE", "ROBOTICS"].map((tab, i) => (
            <Button 
              key={i} 
              variant={i === 0 ? "cyber" : "outline"} 
              size="sm" 
              className="text-xs tracking-widest font-bold border-white/5 whitespace-nowrap"
            >
              {tab}
            </Button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COURSES.map((course, idx) => {
            const Icon = course.icon
            const isCompleted = course.progress === 100

            return (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                key={course.id}
              >
                <Card className={`border-white/5 bg-slate-950/40 relative hover:border-white/10 transition-all h-full flex flex-col ${course.locked ? "opacity-60" : "hover:shadow-[0_0_25px_rgba(0,243,255,0.03)]"}`}>
                  
                  {/* Colored Top Border Accent */}
                  <div className={`absolute top-0 inset-x-0 h-[2px] ${course.theme === "cyber-blue" ? "bg-cyber-blue" : course.theme === "cyber-purple" ? "bg-cyber-purple" : "bg-amber-500"}`}></div>

                  <CardHeader className="flex-row justify-between items-start pb-2 pt-8">
                    <div className={`p-2.5 rounded-xl ${course.theme === "cyber-blue" ? "bg-cyber-blue/10 text-cyber-blue" : course.theme === "cyber-purple" ? "bg-cyber-purple/10 text-cyber-purple" : "bg-amber-500/10 text-amber-500"}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="outline" className="text-[9px] tracking-wider">{course.difficulty}</Badge>
                      {isCompleted && (
                        <Badge variant="outline" className="text-[9px] text-green-400 border-green-400/20 bg-green-400/5 flex items-center">
                          <CheckCircle2 className="w-3 h-3 mr-1" /> COMPLETED
                        </Badge>
                      )}
                      {course.locked && (
                        <Badge variant="outline" className="text-[9px] text-slate-500 border-slate-800">
                          <Lock className="w-3 h-3 mr-1" /> LOCKED
                        </Badge>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="flex-1 pt-4 space-y-4">
                    <div>
                      <p className="text-[10px] tracking-[0.2em] font-mono uppercase text-slate-500 mb-1">{course.track}</p>
                      <CardTitle className="text-lg font-bold leading-tight tracking-wide text-white group-hover:text-cyber-blue">
                        {course.title}
                      </CardTitle>
                    </div>

                    <div className="flex items-center text-xs text-slate-400">
                      <Clock className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
                      {course.duration}
                    </div>

                    {/* Progress Vector */}
                    {!course.locked && (
                      <div className="space-y-2 pt-2">
                        <div className="flex justify-between text-[10px] font-mono">
                          <span className="text-slate-500">SYNC PROGRESS</span>
                          <span className="text-slate-300 font-bold">{course.progress}%</span>
                        </div>
                        <Progress 
                          value={course.progress} 
                          indicatorClassName={
                            course.theme === "cyber-blue" ? "bg-cyber-blue" : 
                            course.theme === "cyber-purple" ? "bg-cyber-purple" : "bg-amber-500"
                          } 
                        />
                      </div>
                    )}
                  </CardContent>

                  <CardFooter className="pt-0 pb-6">
                    {course.locked ? (
                      <Button className="w-full bg-slate-900 border border-white/5 text-slate-500 pointer-events-none flex justify-center items-center" disabled>
                        <Lock className="w-4 h-4 mr-2" />
                        Pipeline Locked
                      </Button>
                    ) : (
                      (() => {
                        let learnUrl = `/learn?course=ai&lesson=ai_1`
                        if (course.id === 1) learnUrl = "/learn?course=ai&lesson=ai_1"
                        if (course.id === 2) learnUrl = "/learn?course=ai&lesson=ai_2"
                        if (course.id === 3) learnUrl = "/learn?course=ai&lesson=ai_rag"
                        if (course.id === 4) learnUrl = "/learn?course=ml&lesson=ml_1"
                        if (course.id === 5) learnUrl = "/learn?course=ml&lesson=ml_3"
                        if (course.id === 6) learnUrl = "/learn?course=robotics&lesson=rob_1"

                        return (
                          <Link href={learnUrl} className="w-full">
                            <Button 
                              className="w-full group/btn font-bold text-xs tracking-widest"
                              variant={course.progress > 0 && !isCompleted ? "cyber" : "outline"}
                            >
                              {course.progress === 0 ? "INITIALIZE NODE" : isCompleted ? "REVIEW ARCHIVE" : "RESUME CORE"}
                              <ArrowRight className="w-3.5 h-3.5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                            </Button>
                          </Link>
                        )
                      })()
                    )}
                  </CardFooter>

                </Card>
              </motion.div>
            )
          })}
        </div>

      </div>
    </AppShell>
  )
}
