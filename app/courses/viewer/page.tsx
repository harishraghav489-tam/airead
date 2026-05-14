"use client"

import React, { Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { AppShell } from "@/components/layouts/app-shell"
import { Button } from "@/components/ui/button"
import { ChevronLeft, RefreshCw, ExternalLink, ShieldAlert } from "lucide-react"

function ViewerContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const url = searchParams.get("url") || "https://huggingface.co/learn/nlp-course"
  const title = searchParams.get("title") || "Neural Archive"

  return (
    <div className="h-[calc(100vh-4rem)] md:h-screen flex flex-col text-white bg-[#010204] overflow-hidden">
      
      {/* Horizontal Integrated Top Ribbon */}
      <header className="h-14 border-b border-white/10 bg-slate-950/95 backdrop-blur-md flex items-center justify-between px-6 shrink-0 z-20">
        <div className="flex items-center space-x-4">
          <Button 
            onClick={() => router.back()} 
            variant="ghost" 
            size="sm" 
            className="text-slate-400 px-2 hover:text-white hover:bg-white/5"
          >
            <ChevronLeft className="w-4 h-4 mr-1.5" />
            Repository List
          </Button>
          <div className="h-4 w-[1px] bg-white/10"></div>
          <h1 className="text-xs tracking-[0.2em] font-bold uppercase text-cyber-blue animate-pulse">
            INTEGRATED STREAM: {title}
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <a href={url} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="h-8 text-xs border-white/10 text-slate-400 hover:text-white">
              <ExternalLink className="w-3.5 h-3.5 mr-1.5" /> Break Out
            </Button>
          </a>
        </div>
      </header>

      {/* Technical Bypass Protocol Header */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-2.5 flex items-center justify-between text-[11px] text-amber-200/90 font-medium shrink-0 relative z-20">
        <div className="flex items-center">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2 animate-pulse"></div>
          💡 MATRIX PROTOCOL: If this official document server restricts internal visualizers (screen remains dark), click the Holo-Bridge button.
        </div>
        <a href={url} target="_blank" rel="noopener noreferrer" className="underline text-cyber-blue font-bold hover:text-white flex items-center font-mono tracking-wider pl-4 uppercase shrink-0">
          Engage Holo-Bridge
          <ExternalLink className="w-3 h-3 ml-1" />
        </a>
      </div>

      {/* High-Fidelity Embedded Iframe Matrix */}
      <div className="flex-1 w-full h-full relative bg-[#0d1117]">
        
        {/* Loading Indicator Background Block */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/50 z-0 pointer-events-none">
          <RefreshCw className="w-8 h-8 text-cyber-purple animate-spin mb-4 opacity-50" />
          <p className="text-slate-500 font-mono text-xs tracking-[0.15em] animate-pulse uppercase">ESTABLISHING SECURE DOCUMENTATION HANDSHAKE...</p>
        </div>

        {/* Dynamic Viewport Iframe */}
        <iframe
          src={url}
          className="w-full h-full border-none relative z-10"
          title={title}
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          loading="lazy"
        />

        {/* Technical Security Banner Footer */}
        <div className="absolute bottom-0 inset-x-0 z-20 h-8 bg-black border-t border-white/5 flex items-center px-6 justify-between pointer-events-none">
          <div className="flex items-center text-[9px] font-mono text-slate-500">
            <ShieldAlert className="w-3 h-3 mr-1.5 text-amber-600" />
            ISOLATED SANDBOX MODE ENGAGED
          </div>
          <div className="text-[9px] font-mono text-slate-600">
            STREAM_SOURCE: {new URL(url).hostname}
          </div>
        </div>
      </div>

    </div>
  )
}

export default function CourseViewerPage() {
  return (
    <AppShell>
      <Suspense fallback={
        <div className="h-screen w-full flex items-center justify-center bg-slate-950">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-cyber-blue border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-500 font-mono text-sm animate-pulse uppercase">Loading Portal...</p>
          </div>
        </div>
      }>
        <ViewerContent />
      </Suspense>
    </AppShell>
  )
}
