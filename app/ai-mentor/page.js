"use client"

import React, { useState, useRef, useEffect } from "react"
import { AppShell } from "@/components/layouts/app-shell"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import ReactMarkdown from "react-markdown"
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Terminal, 
  Brain, 
  Cpu, 
  RotateCcw, 
  Zap, 
  AlertCircle,
  ChevronRight
} from "lucide-react"

const QUICK_SUGGESTIONS = [
  {
    title: "Explain Core Concepts",
    prompt: "Explain how Deep Learning and Neural Networks actually work in the simplest way possible using an analogy.",
    icon: Brain,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10"
  },
  {
    title: "Robotics Sim Guide",
    prompt: "Tell me how a robotic rover uses LIDAR sensors to map its environment. Explain it to a beginner.",
    icon: Cpu,
    color: "text-amber-400",
    bg: "bg-amber-500/10"
  },
  {
    title: "Python Debugging",
    prompt: "Can you give me a micro-tutorial on Python's object-oriented programming with a simple hands-on challenge?",
    icon: Terminal,
    color: "text-purple-400",
    bg: "bg-purple-500/10"
  },
  {
    title: "Explain Backpropagation",
    prompt: "Explain mathematical backpropagation like I'm 10 years old.",
    icon: Sparkles,
    color: "text-rose-400",
    bg: "bg-rose-500/10"
  }
]

export default function AIMentorPage() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Greetings, Operator. I am **NeuroMentor**, your advanced cognitive learning guide.\n\nMy subroutines are primed to simplify complex engineering concepts. Whether you're unraveling Python, simulating 3D autonomous robotics, or tuning Neural Networks—I will walk you through step-by-step.\n\nWhat domain shall we interface with today?",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const scrollRef = useRef(null)

  // Auto-scroll to bottom when message logs change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading])

  const sendMessage = async (userPrompt) => {
    const content = userPrompt || input
    if (!content.trim() || isLoading) return

    setError(null)
    const newUserMessage = { role: "user", content }
    const updatedMessages = [...messages, newUserMessage]
    
    setMessages(updatedMessages)
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/mentor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      })

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}))
        throw new Error(errData.error || errData.details || "Failed to synchronize with AI runtime.")
      }

      const data = await response.json()
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ])
    } catch (err) {
      console.error("Communication error:", err)
      setError(err.message || "Connection sequence interrupted. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    if (window.confirm("Are you sure you want to clear current memory buffers?")) {
      setMessages([
        {
          role: "assistant",
          content: "Memory cleared. Cognitive protocols reloaded. I am ready for your next directive.",
        },
      ])
      setError(null)
    }
  }

  return (
    <AppShell>
      <div className="h-full flex flex-col max-w-6xl mx-auto px-4 py-6 md:p-8">
        {/* Header Control Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 shrink-0 bg-slate-950/40 p-4 rounded-2xl border border-white/5 backdrop-blur-md">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="p-3 rounded-xl bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20 border border-cyber-blue/30 shadow-[0_0_15px_rgba(0,243,255,0.2)]">
                <Bot className="h-6 w-6 text-cyber-blue" />
              </div>
              <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-slate-950 animate-pulse"></span>
            </div>
            <div>
              <h1 className="text-lg font-bold uppercase tracking-widest text-white flex items-center">
                NeuroMentor <Badge className="ml-2 text-[9px] font-mono bg-cyber-blue/10 text-cyber-blue hover:bg-cyber-blue/20 border border-cyber-blue/20">v2.0 ACTIVE</Badge>
              </h1>
              <p className="text-xs text-slate-400 tracking-wide mt-0.5">Cognitive Node Online & Synced</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleReset}
              className="text-xs tracking-wider uppercase border-white/5 bg-slate-900/30 hover:bg-slate-800 hover:text-white h-9 px-3"
            >
              <RotateCcw className="h-3.5 w-3.5 mr-2" /> Clear Cache
            </Button>
            <div className="hidden md:flex items-center space-x-2 text-slate-500 bg-slate-950 border border-white/5 rounded-lg px-3 py-1.5 text-xs font-mono">
              <Zap className="w-3 h-3 text-amber-500 fill-current" />
              <span>LATENCY: -- ms</span>
            </div>
          </div>
        </div>

        {/* Chat Interface & Area */}
        <div className="flex-1 relative bg-slate-950/30 backdrop-blur-xl border border-white/5 rounded-2xl flex flex-col overflow-hidden min-h-[450px]">
          
          {/* Message Display Area */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scrollbar-cyber"
          >
            {messages.length === 1 && (
              <div className="my-6 animate-in fade-in duration-500">
                <div className="text-center space-y-2 mb-8">
                  <h3 className="text-sm font-bold tracking-[0.2em] text-slate-500 uppercase">Recommended Interfacing Modules</h3>
                  <p className="text-xs text-slate-400 max-w-md mx-auto">Tap on a topic to prompt the AI Mentor node immediately</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                  {QUICK_SUGGESTIONS.map((s, idx) => {
                    const Icon = s.icon
                    return (
                      <motion.div
                        key={idx}
                        whileHover={{ y: -3, scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => sendMessage(s.prompt)}
                        className="cursor-pointer bg-slate-900/40 border border-white/5 hover:border-cyber-blue/30 hover:shadow-[0_0_20px_rgba(0,243,255,0.05)] rounded-xl p-4 flex items-start space-x-4 transition-all group"
                      >
                        <div className={`p-2.5 rounded-lg ${s.bg} ${s.color} group-hover:scale-110 transition-transform`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 text-left">
                          <h4 className="text-sm font-bold tracking-wide text-white group-hover:text-cyber-blue transition-colors mb-1 flex items-center justify-between">
                            {s.title} <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0 transition-all" />
                          </h4>
                          <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{s.prompt}</p>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            )}

            <AnimatePresence initial={false}>
              {messages.map((msg, idx) => {
                const isAI = msg.role === "assistant"
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${isAI ? "justify-start" : "justify-end"} items-start space-x-3 md:space-x-4 max-w-4xl ${!isAI && "ml-auto"}`}
                  >
                    {/* User/Bot Icons */}
                    {isAI && (
                      <div className="shrink-0 p-2 rounded-lg bg-slate-900 border border-white/10 text-cyber-blue shadow-[0_0_10px_rgba(0,243,255,0.1)] mt-1">
                        <Bot className="h-4 w-4 md:h-5 md:w-5" />
                      </div>
                    )}

                    <div className={`flex flex-col max-w-[85%] ${!isAI && "items-end"}`}>
                      <div 
                        className={`px-4 py-3.5 rounded-2xl text-sm leading-relaxed tracking-wide ${
                          isAI 
                            ? "bg-slate-900/60 border border-white/5 text-slate-200 backdrop-blur-md shadow-lg" 
                            : "bg-gradient-to-br from-cyber-blue to-cyber-purple text-black font-semibold shadow-[0_0_15px_rgba(0,243,255,0.1)] rounded-tr-none"
                        }`}
                      >
                        <div className={`prose prose-invert max-w-none prose-sm break-words ${!isAI ? "prose-headings:text-black prose-strong:text-black text-slate-950" : "prose-strong:text-cyber-blue prose-headings:text-white"}`}>
                          {isAI ? (
                            <ReactMarkdown
                              components={{
                                pre: ({ node, ...props }) => (
                                  <div className="my-3 overflow-x-auto rounded-lg border border-white/10 bg-black/60 p-3.5 font-mono text-xs text-slate-300 shadow-inner">
                                    <pre {...props} />
                                  </div>
                                ),
                                code: ({ node, ...props }) => (
                                  <code className="px-1.5 py-0.5 bg-slate-950 rounded border border-white/5 text-cyber-blue text-xs" {...props} />
                                ),
                                p: ({ node, ...props }) => <p className="mb-3 last:mb-0" {...props} />,
                                ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-3 space-y-1" {...props} />,
                                ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-3 space-y-1" {...props} />,
                              }}
                            >
                              {msg.content}
                            </ReactMarkdown>
                          ) : (
                            msg.content
                          )}
                        </div>
                      </div>
                      <span className="text-[9px] font-mono tracking-widest text-slate-500 uppercase mt-1.5 px-1">
                        {isAI ? "NEURO_SYSTEM" : "OPERATOR_INPUT"}
                      </span>
                    </div>

                    {!isAI && (
                      <div className="shrink-0 p-2 rounded-lg bg-cyber-blue border border-cyber-blue text-black font-bold shadow-[0_0_10px_rgba(0,243,255,0.2)] mt-1">
                        <User className="h-4 w-4 md:h-5 md:w-5" />
                      </div>
                    )}
                  </motion.div>
                )
              })}

              {/* Loading indicator */}
              {isLoading && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start items-start space-x-3 md:space-x-4"
                >
                  <div className="shrink-0 p-2 rounded-lg bg-slate-900 border border-cyber-blue/30 text-cyber-blue mt-1 shadow-[0_0_10px_rgba(0,243,255,0.1)]">
                    <Bot className="h-4 w-4 md:h-5 md:w-5 animate-pulse" />
                  </div>
                  <div className="flex flex-col">
                    <div className="px-5 py-4 rounded-2xl bg-slate-900/50 border border-white/5 text-slate-400 flex items-center space-x-2.5 backdrop-blur-sm shadow-lg">
                      <div className="flex space-x-1.5">
                        <div className="w-2 h-2 bg-cyber-blue rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                        <div className="w-2 h-2 bg-cyber-blue rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                        <div className="w-2 h-2 bg-cyber-blue rounded-full animate-bounce"></div>
                      </div>
                      <span className="text-xs font-mono text-slate-500 animate-pulse">Cognifying prompt logic...</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Callout */}
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md mx-auto p-3.5 rounded-xl bg-red-950/20 border border-red-500/30 text-red-300 flex items-start space-x-3 shadow-lg backdrop-blur-sm"
              >
                <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold tracking-wider uppercase text-red-400 mb-0.5">Runtime Fault Alert</h4>
                  <p className="text-xs text-red-200/80 leading-relaxed">{error}</p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Message Inputs */}
          <div className="p-4 md:p-5 border-t border-white/5 bg-slate-950/60 backdrop-blur-xl shrink-0">
            <form 
              onSubmit={(e) => {
                e.preventDefault()
                sendMessage()
              }}
              className="flex items-center space-x-3 max-w-4xl mx-auto relative"
            >
              <div className="relative flex-1">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isLoading}
                  placeholder="Ask NeuroMentor: 'Explain backpropagation', 'Suggest a Python project'..."
                  className="w-full bg-slate-900/60 border border-white/10 rounded-xl pl-4 pr-12 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyber-blue focus:ring-1 focus:ring-cyber-blue focus:bg-slate-900 outline-none backdrop-blur-md transition-all disabled:opacity-60"
                />
                <div className="absolute inset-y-0 right-3 flex items-center text-slate-600">
                  <Terminal className="w-4 h-4" />
                </div>
              </div>

              <Button 
                type="submit" 
                disabled={!input.trim() || isLoading}
                className={`h-[48px] rounded-xl px-6 font-bold uppercase tracking-wider flex items-center select-none shrink-0 ${
                  input.trim() && !isLoading
                    ? "bg-gradient-to-r from-cyber-blue to-cyan-500 text-black hover:shadow-[0_0_15px_rgba(0,243,255,0.3)] hover:scale-[1.02] active:scale-[0.98]"
                    : "bg-slate-900 text-slate-600 border border-white/5"
                } transition-all duration-200`}
              >
                {isLoading ? (
                  <span className="flex items-center space-x-2 animate-pulse text-slate-400">
                    <Zap className="w-4 h-4 animate-spin text-amber-500" />
                  </span>
                ) : (
                  <span className="flex items-center">
                    <span className="hidden md:inline mr-2">Compute</span>
                    <Send className="h-4 w-4" />
                  </span>
                )}
              </Button>
            </form>
            <div className="text-center mt-2 text-[9px] tracking-[0.2em] text-slate-600 font-mono uppercase">
              End-to-End Cognitive Channel Secured
            </div>
          </div>

        </div>
      </div>
    </AppShell>
  )
}