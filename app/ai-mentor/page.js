"use client"

import React, { useState, useEffect, useRef } from "react"
import { AppShell } from "@/components/layouts/app-shell"
import { Button } from "@/components/ui/button"
import { Terminal, Send, Loader2, AlertTriangle, Bot, User } from "lucide-react"

const SUGGESTION_CHIPS = [
  "What is a transformer model?",
  "Explain backpropagation",
  "Difference between CNN and RNN",
  "How does reinforcement learning work?",
  "What is SLAM in robotics?",
  "Explain gradient descent",
  "What is a GAN?",
  "How do LLMs work?"
]

export default function AIMentorPage() {
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState("online")
  const chatEndRef = useRef(null)

  // Auto scroll to bottom on message updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isLoading])

  const handleRunChip = (text) => {
    setInput(text)
    sendMessage(text)
  }

  const formatText = (text) => {
    if (!text) return ""
    // Handle code blocks
    let formatted = text.replace(/```(\w+)?\n?([\s\S]*?)```/g, (_, lang, code) => {
      return `<pre class="bg-slate-950/80 border border-cyan-500/20 rounded-xl p-4 overflow-x-auto my-3 font-mono text-xs text-cyan-300 shadow-inner">${code.trim()}</pre>`
    })
    // Inline code
    formatted = formatted.replace(/`([^`]+)`/g, '<code class="bg-cyan-500/10 border border-cyan-500/20 rounded px-1.5 py-0.5 font-mono text-xs text-cyan-300">$1</code>')
    // Bold
    formatted = formatted.replace(/\*\*(.+?)\*\*/g, '<strong class="text-cyan-400 font-bold">$1</strong>')
    // Line breaks
    formatted = formatted.replace(/\n/g, "<br/>")
    return formatted
  }

  const sendMessage = async (overrideText = "") => {
    const query = overrideText || input
    if (!query.trim() || isLoading) return

    // Add user message to standard state history
    const updatedHistory = [...messages, { role: "user", content: query }]
    setMessages(updatedHistory)
    setInput("")
    setIsLoading(true)
    setStatus("processing")

    try {
      // SECURE BACKEND HANDLER: Directs requests via Next.js proxy route
      const response = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedHistory
        })
      })

      const data = await response.json()

      if (!response.ok) {
        const diagnosticStr = data.details ? `\nRaw Diagnostics: ${data.details}` : "";
        throw new Error(`${data.error || "Server responded with error state."}${diagnosticStr}`)
      }

      const reply = data.reply || "No response payload detected."
      setMessages(prev => [...prev, { role: "bot", content: reply }])
      setStatus("online")

    } catch (err) {
      console.error("Backend Interface failure:", err)
      setMessages(prev => [
        ...prev, 
        { 
          role: "bot", 
          content: `❌ **SECURE BACKEND FAILURE**\n\nDetails: ${err.message}\n\n*Troubleshooting: Ensure GEMINI_API_KEY is configured inside Vercel's environment variables and a new deployment was initiated.*` 
        }
      ])
      setStatus("error")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AppShell>
      <div className="flex flex-col h-[calc(100vh-4rem)] md:h-screen bg-[#060b14] text-[#d4e8ff] font-mono">
        
        {/* Compact Sleek Ribbon Header */}
        <header className="flex items-center justify-between px-6 py-3 bg-[#0d1726] border-b border-cyan-500/15 shrink-0 z-10 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl border border-cyan-500 bg-cyan-500/10 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(0,243,255,0.2)]">
              🤖
            </div>
            <div>
              <div className="font-bold text-lg tracking-tight bg-gradient-to-r from-[#00d2ff] to-[#7b5ea7] bg-clip-text text-transparent font-sans">
                NeuroBot
              </div>
              <div className="text-[9px] text-slate-500 tracking-[0.15em] uppercase mt-0.5">
                AI · ML · Robotics
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex gap-2">
              <span className="text-[9px] border border-cyan-500/20 text-slate-400 px-2 py-0.5 rounded-full uppercase">Backend Secure</span>
              <span className="text-[9px] border border-cyan-500/20 text-slate-400 px-2 py-0.5 rounded-full uppercase">Vercel Sync</span>
            </div>
            
            <div className="flex items-center gap-2 text-[10px]">
              <div className={`w-2 h-2 rounded-full ${
                status === "online" ? "bg-emerald-400 shadow-[0_0_10px_#34d399] animate-pulse" : 
                status === "processing" ? "bg-amber-400 shadow-[0_0_10px_#fbbf24] animate-spin" :
                "bg-rose-500 shadow-[0_0_10px_#f43f5e]"
              }`} />
              <span className={`font-bold uppercase tracking-wider ${
                status === "online" ? "text-emerald-400" : 
                status === "processing" ? "text-amber-400" : "text-rose-500"
              }`}>{status}</span>
            </div>
          </div>
        </header>

        {/* Chat Content Canvas */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col space-y-6 relative custom-scrollbar">
          
          {/* Splash Welcome Card when empty */}
          {messages.length === 0 && (
            <div className="max-w-3xl mx-auto w-full bg-[#111f35] border border-cyan-500/15 rounded-2xl p-6 shadow-xl mt-4">
              <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-sans mb-2 uppercase tracking-wide flex items-center gap-2">
                Hello! I'm NeuroBot 🤖
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Welcome! I am powered securely by your environment's core neural infrastructure. Send a query below or test one of the quick-start modules:
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTION_CHIPS.map((chip, i) => (
                  <button 
                    key={i}
                    onClick={() => handleRunChip(chip)}
                    className="bg-transparent border border-cyan-500/20 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-500/5 px-3 py-1.5 rounded-full text-[11px] transition-all tracking-wide cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Conversation Log */}
          <div className="max-w-3xl mx-auto w-full flex flex-col space-y-6 pb-4">
            {messages.map((msg, idx) => {
              const isUser = msg.role === "user"
              return (
                <div key={idx} className={`flex gap-4 items-start ${isUser ? "flex-row-reverse" : "flex-row"}`}>
                  
                  {/* Custom Rounded Avatar */}
                  <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-xs border ${
                    isUser 
                      ? "bg-[#7b5ea7]/15 border-[#7b5ea7]/30 text-purple-300 font-sans font-bold" 
                      : "bg-cyan-500/10 border-cyan-500/30 text-cyan-400 font-sans font-bold"
                  }`}>
                    {isUser ? <User className="w-4 h-4" /> : "NB"}
                  </div>

                  {/* Bubble Material */}
                  <div 
                    className={`max-w-[85%] p-4 rounded-2xl leading-relaxed text-[13px] shadow-md ${
                      isUser 
                        ? "bg-[#0f2d45] border border-[#7b5ea7]/25 rounded-tr-none text-slate-100" 
                        : "bg-[#0a1e33] border border-cyan-500/15 rounded-tl-none text-slate-200"
                    }`}
                  >
                    <div 
                      dangerouslySetInnerHTML={{ __html: formatText(msg.content) }} 
                      className="prose prose-invert max-w-none break-words text-justify"
                    />
                  </div>

                </div>
              )
            })}

            {/* Active Typing Node Spinner */}
            {isLoading && (
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center text-xs font-bold font-sans">
                  NB
                </div>
                <div className="bg-[#0a1e33] border border-cyan-500/15 rounded-2xl rounded-tl-none p-4 shadow-md flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0s" }}></div>
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

        </div>

        {/* Chat Input Box Container */}
        <div className="p-4 bg-[#0d1726] border-t border-cyan-500/15 shrink-0 relative shadow-[0_-5px_25px_rgba(0,0,0,0.3)]">
          <div className="max-w-3xl mx-auto w-full bg-[#111f35] border border-cyan-500/20 rounded-2xl p-3 flex items-center gap-3 group focus-within:border-cyan-500/50 transition-colors">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  sendMessage()
                }
              }}
              placeholder="Ask NeuroBot about code, AI, or robotics..."
              className="flex-1 bg-transparent text-slate-100 placeholder:text-slate-600 outline-none text-xs tracking-wide leading-relaxed font-mono resize-none min-h-[24px] max-h-[100px]"
              rows={1}
            />
            <Button 
              onClick={() => sendMessage()} 
              disabled={isLoading || !input.trim()}
              className="bg-gradient-to-br from-[#00d2ff] to-[#7b5ea7] text-white w-8 h-8 p-0 flex items-center justify-center rounded-xl shrink-0 hover:opacity-90 active:scale-95 transition-all"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
            </Button>
          </div>
          <div className="text-[9px] text-center text-slate-600 mt-2 uppercase tracking-[0.15em]">
            SECURE ARCHITECTURE • RESTRICTED API ACCESS • MULTI-LAYER ENCRYPTION
          </div>
        </div>

      </div>
    </AppShell>
  )
}