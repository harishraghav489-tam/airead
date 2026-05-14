"use client"

import React, { useState, useEffect, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import dynamic from "next/dynamic"
import { AppShell } from "@/components/layouts/app-shell"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  BookOpen, 
  Play, 
  CheckCircle, 
  HelpCircle, 
  ChevronLeft, 
  ChevronRight, 
  Cpu, 
  AlertCircle,
  Sparkles,
  Undo2,
  ArrowUpRight
} from "lucide-react"

import aiCourse from "../../data/ai.json"
import mlCourse from "../../data/ml.json"
import roboticsCourse from "../../data/robotics.json"
import ReactMarkdown from "react-markdown"

// Dynamically load Monaco for client-side code editor
const Editor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-slate-950 flex items-center justify-center font-mono text-xs text-slate-500 animate-pulse">LOADING COMPILER...</div>
})

const CURRICULUM: Record<string, any> = {
  ai: aiCourse,
  ml: mlCourse,
  robotics: roboticsCourse
}

function LessonContentLoader() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const courseParam = searchParams.get("course") || "ai"
  const lessonIdParam = searchParams.get("lesson") || ""
  
  const activeCourse = CURRICULUM[courseParam] || CURRICULUM["ai"]
  const lesson = activeCourse.lessons.find((l: any) => l.id === lessonIdParam) || activeCourse.lessons[0]
  const lessonId = lesson.id

  const themeColor = courseParam === "ai" ? "cyber-blue" : courseParam === "ml" ? "cyber-purple" : "amber-500"

  const [code, setCode] = useState(lesson.starterCode)
  const [terminal, setTerminal] = useState<string[]>(["> Ready to run validation tests."])
  const [isRunning, setIsRunning] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)

  // Effect to reload the current starter code when the active lesson changes
  useEffect(() => {
    setCode(lesson.starterCode)
    setTerminal([`> Switched core context to Module ${lesson.chapter}: ${lesson.title}`])
    setIsCompleted(false)
  }, [lesson.id, lesson.starterCode, lesson.title, lesson.chapter])

  const handleRunCode = () => {
    setIsRunning(true)
    setTerminal(prev => [...prev, "> Initializing local sandbox environment...", "> Compiling operational instructions..."])

    setTimeout(() => {
      setIsRunning(false)

      // 1. Dynamic Pseudo-Python Evaluator to catch standard inputs & echo variables
      const variableMap: Record<string, string> = {}
      const capturedOutputs: string[] = []
      
      try {
        const lines = code.split("\n")
        lines.forEach(line => {
          const trimmed = line.trim()
          if (!trimmed || trimmed.startsWith("#")) return

          // Extract simple assignments (e.g. threshold = 0.85)
          const varMatch = trimmed.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*([^#]+)/)
          if (varMatch) {
            const varName = varMatch[1].trim()
            let varVal = varMatch[2].trim()
            variableMap[varName] = varVal
          }

          // Catch standard print(...) expressions
          const printMatch = trimmed.match(/^print\s*\((.*)\)$/)
          if (printMatch) {
            const args = printMatch[1].split(",").map(a => a.trim())
            const rendered = args.map(arg => {
              // If literal string
              if ((arg.startsWith("'") && arg.endsWith("'")) || (arg.startsWith('"') && arg.endsWith('"'))) {
                return arg.substring(1, arg.length - 1)
              }
              // If maps to active local memory variable
              if (variableMap[arg] !== undefined) {
                let val = variableMap[arg]
                if ((val.startsWith("'") && val.endsWith("'")) || (val.startsWith('"') && val.endsWith('"'))) {
                  val = val.substring(1, val.length - 1)
                }
                return val
              }
              return arg
            }).join(" ")
            capturedOutputs.push(`[STDOUT] ${rendered}`)
          }
        })
      } catch (e) {
        capturedOutputs.push("[RUNTIME ERROR] Unexpected syntax near execution pointers.")
      }

      // 2. Compute operational unit validations
      const normalizedCode = code.replace(/\s+/g, '')
      const isPassed = normalizedCode.includes(lesson.validationPattern)

      if (isPassed) {
        setTerminal(prev => [
          ...prev,
          ...capturedOutputs,
          lesson.successMessage,
          "----------------------------------------------",
          "⭐ SYNCHRONIZATION SECURED! Module Competency Achieved."
        ])
        setIsCompleted(true)
        
        // Dynamically commit concept to operator memory buffer for personalized Daily Task generation
        try {
          localStorage.setItem("lastCompletedLesson", JSON.stringify({
            title: lesson.title,
            chapter: lesson.chapter,
            id: lesson.id,
            track: courseParam,
            timestamp: Date.now()
          }));
        } catch (storageErr) {
          console.warn("Failed to commit lesson memory stream.", storageErr);
        }
      } else {
        setTerminal(prev => [
          ...prev,
          ...capturedOutputs,
          `❌ LOGIC VIOLATION DETECTED.`,
          `Expected validation pattern matching: ${lesson.validationPattern}`,
          `Review the code output constraints and execute again.`
        ])
      }
    }, 1200)
  }

  const currentIndex = activeCourse.lessons.findIndex((l: any) => l.id === lesson.id)
  const progressPercent = Math.round(((currentIndex + (isCompleted ? 1 : 0)) / activeCourse.lessons.length) * 100)

  return (
    <div className="h-[calc(100vh-4rem)] md:h-screen flex flex-col text-white overflow-hidden bg-[#030712]">
      
      {/* Integrated Control Ribbon Top Navigation */}
      <header className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-slate-950/85 backdrop-blur shrink-0 relative z-20">
        <div className="flex items-center space-x-4">
          <Button onClick={() => router.push("/courses")} variant="ghost" size="sm" className="text-slate-400 hover:text-white hover:bg-white/5 px-3 py-1">
            <Undo2 className="w-4 h-4 mr-2 text-slate-500" /> Repositories
          </Button>
          <div className="h-4 w-[1px] bg-white/10"></div>
          <span className="text-xs tracking-[0.15em] text-slate-400 uppercase font-extrabold font-mono flex items-center">
            {activeCourse.title}
          </span>
        </div>

        <div className="hidden sm:flex items-center space-x-4 flex-1 max-w-xs md:max-w-md mx-8">
          <Progress value={progressPercent} className="h-1.5" indicatorClassName={themeColor === "cyber-blue" ? "bg-cyber-blue" : themeColor === "cyber-purple" ? "bg-cyber-purple" : "bg-amber-500"} />
          <span className="text-[10px] text-slate-500 font-mono shrink-0">{progressPercent}% COMPLETE</span>
        </div>

        <div className="flex items-center space-x-3">
          <Button 
            variant={isCompleted ? "cyber" : "outline"} 
            size="sm" 
            disabled={!isCompleted}
            onClick={() => {
              const nextLesson = activeCourse.lessons[currentIndex + 1]
              if (nextLesson) {
                router.push(`/learn?course=${courseParam}&lesson=${nextLesson.id}`)
              } else {
                router.push("/dashboard")
              }
            }}
            className="text-xs h-8 border-white/10 font-black uppercase tracking-widest px-4"
          >
            Next Node <ChevronRight className="w-3.5 h-3.5 ml-1.5" />
          </Button>
        </div>
      </header>

      {/* Workspace Layout Split View */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        
        {/* Leftmost Sidebar: Course Chapters Explorer (like W3Schools / GUVI) */}
        <div className="hidden lg:flex flex-col w-64 border-r border-white/5 bg-[#020409] shrink-0 select-none">
          <div className="p-4 border-b border-white/5 bg-black/40">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1 font-mono flex items-center">
              <BookOpen className="w-3.5 h-3.5 mr-1.5 text-cyan-500" /> SYLLABUS INDEX
            </h3>
            <p className="text-xs font-extrabold text-white tracking-wide truncate uppercase">{activeCourse.title}</p>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-1">
            {activeCourse.lessons.map((item: any) => {
              const isSelected = item.id === lesson.id
              return (
                <button
                  key={item.id}
                  onClick={() => router.push(`/learn?course=${courseParam}&lesson=${item.id}`)}
                  className={`w-full flex items-center text-left p-2.5 rounded-lg border transition-all duration-150 relative group ${
                    isSelected 
                      ? themeColor === "cyber-blue" ? "bg-[#0a1424] border-cyan-500/30 text-white shadow-[0_0_15px_rgba(6,182,212,0.07)]"
                        : themeColor === "cyber-purple" ? "bg-[#160b26] border-purple-500/30 text-white shadow-[0_0_15px_rgba(168,85,247,0.07)]"
                        : "bg-[#211608] border-amber-500/30 text-white shadow-[0_0_15px_rgba(245,158,11,0.07)]"
                      : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5"
                  }`}
                >
                  {isSelected && (
                    <div className={`absolute left-0 top-2 bottom-2 w-1 rounded-r ${
                      themeColor === "cyber-blue" ? "bg-cyan-500" : themeColor === "cyber-purple" ? "bg-purple-500" : "bg-amber-500"
                    }`} />
                  )}
                  <div className="flex-1 min-w-0 pr-2 pl-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[9px] font-black font-mono tracking-wider uppercase ${
                        item.level === "Beginner" ? "text-emerald-400" :
                        item.level === "Intermediate" ? "text-cyan-400" :
                        item.level === "Advanced" ? "text-amber-400" : "text-rose-400"
                      }`}>{item.level}</span>
                      <span className="text-[9px] font-bold opacity-40 font-mono">{item.chapter}</span>
                    </div>
                    <h4 className="text-xs font-bold tracking-wide truncate">{item.title}</h4>
                  </div>
                  {isSelected && (
                    <div className={`w-1.5 h-1.5 rounded-full animate-pulse shrink-0 ${
                      themeColor === "cyber-blue" ? "bg-cyan-400" : themeColor === "cyber-purple" ? "bg-purple-400" : "bg-amber-400"
                    }`} />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Theory Block column */}
        <div className="w-full md:w-[45%] lg:w-[35%] flex flex-col border-r border-white/5 overflow-hidden bg-slate-950/30">
          <div className="p-4 border-b border-white/5 flex items-center justify-between bg-slate-950/70 shrink-0">
            <h1 className="font-extrabold text-xs tracking-widest uppercase text-white flex items-center">
              <BookOpen className={`w-4 h-4 mr-2 animate-pulse ${
                themeColor === "cyber-blue" ? "text-cyber-blue" : themeColor === "cyber-purple" ? "text-cyber-purple" : "text-amber-500"
              }`} />
              Curriculum Instructions
            </h1>
            <Badge variant="outline" className="text-[9px] font-mono tracking-widest bg-slate-900 border-slate-800 font-bold uppercase text-slate-400">
              NODE_{lesson.chapter}
            </Badge>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar relative bg-gradient-to-b from-[#05070a] to-[#020408]">
            
            {/* Aesthetic Header */}
            <div>
              <span className="text-[9px] font-black tracking-[0.2em] uppercase text-slate-500 block mb-2 font-mono">Active Lesson Repository</span>
              <h2 className="text-2xl font-black text-white tracking-tight leading-tight uppercase mb-4">{lesson.title}</h2>
            </div>

            {/* Glowing Link to External Original Website */}
            {lesson.externalUrl && (
              <a 
                href={lesson.externalUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`block p-3.5 rounded-xl border relative group overflow-hidden transition-all hover:scale-[1.01] duration-200 ${
                  themeColor === "cyber-blue" ? "bg-cyan-950/10 border-cyan-500/20 hover:border-cyan-500/50" :
                  themeColor === "cyber-purple" ? "bg-purple-950/10 border-purple-500/20 hover:border-purple-500/50" :
                  "bg-amber-950/10 border-amber-500/20 hover:border-amber-500/50"
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-[0.05] transition-opacity duration-300 ${
                  themeColor === "cyber-blue" ? "from-cyan-500 to-blue-600" :
                  themeColor === "cyber-purple" ? "from-purple-500 to-pink-600" :
                  "from-amber-500 to-orange-600"
                }`} />
                
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg transition-all duration-300 ${
                      themeColor === "cyber-blue" ? "bg-cyan-950/50 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black" :
                      themeColor === "cyber-purple" ? "bg-purple-950/50 text-purple-400 group-hover:bg-purple-500 group-hover:text-black" :
                      "bg-amber-950/50 text-amber-400 group-hover:bg-amber-500 group-hover:text-black"
                    }`}>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
                    </div>
                    <div>
                      <p className="text-[9px] font-black tracking-[0.15em] text-slate-500 font-mono uppercase">Official Research Material</p>
                      <h4 className="text-xs font-black text-white tracking-wide mt-0.5 uppercase group-hover:text-white transition-colors">Launch External Original Documentation Site</h4>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 group-hover:text-slate-300 transition-all" />
                </div>
              </a>
            )}

            {/* Render Lesson Specific Markdown Description */}
            <div className="prose prose-invert prose-sm max-w-none select-text leading-relaxed">
              <ReactMarkdown
                components={{
                  h3: ({node, ...props}) => <h3 className="text-sm font-black text-white uppercase tracking-widest border-b border-white/5 pb-1.5 mt-6 mb-3 flex items-center" {...props} />,
                  p: ({node, ...props}) => <p className="text-slate-300 text-xs md:text-sm mb-4 leading-relaxed" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-disc list-inside pl-1 space-y-2 text-xs md:text-sm text-slate-400 my-4" {...props} />,
                  ol: ({node, ...props}) => <ol className="list-decimal list-inside pl-1 space-y-2 text-xs md:text-sm text-slate-400 my-4" {...props} />,
                  li: ({node, ...props}) => <li className="leading-relaxed" {...props} />,
                  strong: ({node, ...props}) => <strong className="text-white font-extrabold" {...props} />,
                  code: ({node, ...props}) => <code className="bg-slate-950 border border-white/5 rounded px-1.5 py-0.5 text-[11px] text-cyan-400 font-mono inline-block" {...props} />
                }}
              >
                {lesson.theoryMarkdown || ""}
              </ReactMarkdown>
            </div>

            {/* Objective Alert Wrapper */}
            <div className={`border-l-2 p-4 rounded-r-xl mt-6 bg-slate-950/50 ${
              themeColor === "cyber-blue" ? "border-cyber-blue text-cyber-blue" :
              themeColor === "cyber-purple" ? "border-cyber-purple text-cyber-purple" : "border-amber-500 text-amber-500"
            }`}>
              <h4 className="font-black text-xs uppercase tracking-widest mb-2 flex items-center">
                <AlertCircle className="w-4 h-4 mr-1.5" />
                Execution Directives
              </h4>
              <p className="text-slate-300 font-medium text-xs leading-relaxed">{lesson.objective}</p>
            </div>
          </div>
        </div>

        {/* Interactive Code Editor / Playground column */}
        <div className="w-full md:w-1/2 flex flex-col overflow-hidden bg-[#06080b]">
          
          {/* Editor Panel */}
          <div className="flex-1 flex flex-col border-b border-white/5 relative min-h-0">
            <div className="h-10 px-4 bg-[#030406] flex items-center justify-between border-b border-white/5 shrink-0 select-none">
              <div className="flex items-center space-x-2 text-[10px] font-mono font-black tracking-[0.1em] text-slate-500">
                <Cpu className="w-3.5 h-3.5 text-cyan-500" />
                <span>MONACO_SANDBOX_V4.PY</span>
              </div>
              <span className="text-[9px] text-emerald-500 font-bold tracking-widest animate-pulse font-mono uppercase">COMPILING SECURE</span>
            </div>

            <div className="flex-1 relative">
              <Editor
                height="100%"
                language="python"
                theme="vs-dark"
                value={code}
                onChange={(v) => setCode(v || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  fontFamily: "'Fira Code', monospace",
                  lineNumbers: "on",
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  padding: { top: 16, bottom: 16 }
                }}
              />
            </div>
          </div>

          {/* Validation Logs Terminal Panel */}
          <div className="h-[35%] min-h-[150px] bg-[#020304] flex flex-col overflow-hidden relative border-t border-white/5 shrink-0">
            <div className="h-10 px-4 bg-[#040608] border-b border-white/5 flex items-center justify-between shrink-0">
              <span className="text-[9px] font-mono font-black tracking-widest uppercase text-slate-500 flex items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 animate-pulse"></div>
                Unit Assertions Core Output
              </span>
              
              <Button 
                onClick={handleRunCode} 
                disabled={isRunning}
                variant="cyber"
                size="sm" 
                className="h-7 text-[10px] font-black px-4 uppercase tracking-widest hover:shadow-[0_0_15px_rgba(0,243,255,0.3)]"
              >
                {isRunning ? "COMPILING..." : "COMPILE SEQUENCE"}
                {!isRunning && <Play className="w-3 h-3 ml-1.5 fill-current" />}
              </Button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto font-mono text-[11px] space-y-1.5 bg-black/20 select-text selection:bg-cyber-blue/30 custom-scrollbar">
              {terminal.map((line, i) => {
                const isSucc = line.startsWith("✅")
                const isErr = line.startsWith("❌")
                const isInfo = line.startsWith(">")
                const isStdout = line.startsWith("[STDOUT]")
                
                return (
                  <div key={i} className={`
                    ${isSucc ? "text-green-400 font-bold p-2 border border-green-950 bg-green-950/10 rounded-lg my-2" : ""}
                    ${isErr ? "text-red-400 font-bold p-2 border border-red-950 bg-red-950/10 rounded-lg my-2" : ""}
                    ${isStdout ? "text-cyan-300 font-extrabold pl-2 border-l-2 border-cyan-800 bg-cyan-950/5 my-1 py-0.5 font-mono" : ""}
                    ${isInfo ? "text-slate-600" : ""}
                    ${!isSucc && !isErr && !isInfo && !isStdout ? "text-slate-300 pl-2" : ""}
                  `}>
                    {line}
                  </div>
                )
              })}
              
              {isRunning && (
                <div className="text-cyber-purple font-bold flex items-center animate-pulse pl-2 pt-2">
                  ⚙️ EVALUATING SYNTAX TREE CONVERGENCE...
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  )
}

export default function FullCurriculumLessonPage() {
  return (
    <AppShell>
      <Suspense fallback={
        <div className="h-screen w-full flex items-center justify-center bg-slate-950">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-cyber-purple border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-500 font-mono text-xs tracking-widest uppercase animate-pulse">Initializing Lesson Module...</p>
          </div>
        </div>
      }>
        <LessonContentLoader />
      </Suspense>
    </AppShell>
  )
}
