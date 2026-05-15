"use client"

import React, { useState, useEffect, useRef } from "react"
import { AppShell } from "@/components/layouts/app-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Terminal, Send, Loader2, AlertTriangle, Key, Bot, User, RefreshCw } from "lucide-react"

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

const SYSTEM_PROMPT = `You are NeuroBot, an expert AI assistant with deep, comprehensive knowledge in AI, ML, and Robotics.

GUIDELINES:
- Give clear, accurate, technical answers. Use analogies to simplify complex topics.
- Format responses with markdown: use **bold** for key terms, bullet lists, and numbered steps.
- For code examples, wrap them in triple backticks \`\`\`.
- Politely redirect non-technical questions to AI, ML, or Robotics topics.
- Keep answers concise and educational.`;

export default function AIMentorPage() {
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [apiKey, setApiKey] = useState("")
  const [showKeyInput, setShowKeyInput] = useState(false)
  const chatEndRef = useRef(null)

  // Check for local storage / process env on mount
  useEffect(() => {
    const storedKey = localStorage.getItem("NEURO_API_KEY")
    if (storedKey) {
      setApiKey(storedKey)
    } else {
      // Try to read from Next public environment variable safely
      const envKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ""
      if (envKey) setApiKey(envKey)
    }
  }, [])

  // Auto scroll to bottom on message updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isLoading])

  const saveApiKey = (key) => {
    const sanitized = key.trim()
    setApiKey(sanitized)
    localStorage.setItem("NEURO_API_KEY", sanitized)
    setShowKeyInput(false)
  }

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

    if (!apiKey) {
      setShowKeyInput(true)
      alert("⚠️ Direct connection requires an active API key. Please provide one below.")
      return
    }

    // Add user message
    const updatedHistory = [...messages, { role: "user", content: query }]
    setMessages(updatedHistory)
    setInput("")
    setIsLoading(true)

    try {
      // Format payload for direct Gemini API call (v1beta/models/gemini-2.0-flash)
      const contents = updatedHistory.map(msg => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }]
      }))

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048,
          }
        })
      })

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error.message || "External generative API returned rejection.")
      }

      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response was received from the cognitive matrix."
      setMessages(prev => [...prev, { role: "bot", content: reply }])

    } catch (err) {
      console.error("Cognitive failure:", err)
      setMessages(prev => [
        ...prev, 
        { 
          role: "bot", 
          content: `❌ **COGNITIVE INTERFACE CRASH**\n\nDetails: ${err.message}\n\n*Troubleshooting: Double-check if the API key you entered is valid and not blocked by Google's automated scanners.*` 
        }
      ])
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
            <div className="w-9 h-9 rounded-xl border border-cyan-500 bg-cyan-500/10 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(0,210,255,0.2)]">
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
              <span className="text-[9px] border border-cyan-500/20 text-slate-400 px-2 py-0.5 rounded-full uppercase">Machine Learning</span>
              <span className="text-[9px] border border-cyan-500/20 text-slate-400 px-2 py-0.5 rounded-full uppercase">Robotics</span>
            </div>
            
            <Button 
              onClick={() => setShowKeyInput(!showKeyInput)} 
              variant="outline" 
              size="sm" 
              className={`h-7 text-[9px] font-bold tracking-widest gap-1 border-cyan-500/20 ${apiKey ? "text-cyan-400" : "text-amber-500 animate-pulse"}`}
            >
              <Key className="w-3 h-3" />
              {apiKey ? "KEY CONFIGURED" : "CONFIGURE API KEY"}
            </Button>
          </div>
        </header>

        {/* Settings Banner for Inputting Key Directly */}
        {showKeyInput && (
          <div className="bg-[#111f35] border-b border-amber-500/30 p-4 flex flex-col md:flex-row gap-4 items-center justify-between shrink-0">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Direct Browser API Mounting</h4>
                <p className="text-[11px] text-slate-400 mt-1">
                  Paste your Gemini API key below. It is stored **only in your local browser session** and is 100% invisible to Git & GitHub, preventing automated key scanning revokes!
                </p>
              </div>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <input 
                type="password" 
                defaultValue={apiKey} 
                placeholder="AIzaSy..." 
                className="bg-black/40 border border-cyan-500/20 px-3 py-1.5 text-xs rounded-lg flex-1 md:w-64 outline-none focus:border-cyan-500 text-cyan-300 placeholder:text-slate-700"
                onKeyDown={(e) => e.key === 'Enter' && saveApiKey(e.target.value)}
                id="key-input-box"
              />
              <Button 
                size="sm" 
                className="bg-cyan-600 hover:bg-cyan-500 text-black font-bold text-xs tracking-wider h-8 px-4"
                onClick={() => saveApiKey(document.getElementById("key-input-box")?.value || "")}
              >
                SAVE
              </Button>
            </div>
          </div>
        )}

        {/* Chat Content Canvas */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col space-y-6 relative custom-scrollbar">
          
          {/* Persistent Warning banner if key is missing */}
          {!apiKey && !showKeyInput && (
            <div className="max-w-3xl mx-auto w-full bg-amber-950/20 border border-amber-500/30 text-amber-400 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <span className="text-xs font-semibold tracking-wide">Direct connection offline. Configure an API Key to activate NeuroBot.</span>
              </div>
              <Button onClick={() => setShowKeyInput(true)} size="sm" className="bg-amber-600 hover:bg-amber-500 text-black text-xs font-bold h-7">CONNECT NOW</Button>
            </div>
          )}

          {/* Splash Welcome Card when empty */}
          {messages.length === 0 && (
            <div className="max-w-3xl mx-auto w-full bg-[#111f35] border border-cyan-500/15 rounded-2xl p-6 shadow-xl mt-4">
              <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-sans mb-2 uppercase tracking-wide flex items-center gap-2">
                Hello! I'm NeuroBot 🤖
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Your expert, browser-integrated computational assistant for Artificial Intelligence, Machine Learning, and Autonomous Robotics. Try one of the matrix inputs below to get started:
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
              placeholder="Query cognitive model (Press Enter to compute)..."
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
            Shift+Enter for carriage return · Direct End-to-End Neural Conduit Secure
          </div>
        </div>

      </div>
    </AppShell>
  )
}