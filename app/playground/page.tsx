"use client"

import React, { useState, useEffect, useRef } from "react"
import dynamic from "next/dynamic"
import Script from "next/script"
import { AppShell } from "@/components/layouts/app-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Play, RefreshCw, ChevronRight, Code, Terminal as TerminalIcon, Layers, Brain, CheckCircle2, AlertTriangle } from "lucide-react"

// Dynamically import Monaco editor to handle hydration and client-side requirements.
const Editor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-950 border border-white/5 rounded-xl">
      <p className="text-slate-500 font-mono text-sm animate-pulse">LOADING IDE RUNTIME...</p>
    </div>
  )
})

const TEMPLATES = {
  python: `import numpy as np

# Construct weights and features matrix
features = np.array([1.5, 0.9, -2.1])
weights = np.array([0.4, 0.8, 0.1])
bias = 0.5

# Calculate forward feed: (W * X) + b
linear_sum = np.dot(features, weights) + bias

# Apply Sigmoid activation function
def sigmoid(x):
    return 1 / (1 + np.exp(-x))

output = sigmoid(linear_sum)

print("--- COMPUTATIONAL GRAPH OUTPUT ---")
print(f"Linear Combiner Output: {linear_sum:.4f}")
print(f"Final Activated Value: {output:.4f}")
`,
  algorithm: `# Prime Sieve Analysis Algorithm
import math

def compute_primes(limit):
    primes = []
    for num in range(2, limit + 1):
        if all(num % i != 0 for i in range(2, int(math.sqrt(num)) + 1)):
            primes.append(num)
    return primes

print("--- RUNNING ALGORITHM SANDBOX ---")
print("Searching for matrix convergences up to index 50...")
result = compute_primes(50)
print("Computed Primes Sequence:", result)
`,
}

export default function PlaygroundPage() {
  const [code, setCode] = useState(TEMPLATES.python)
  const [output, setOutput] = useState<string[]>(["> Terminal online. Preparing Python WASM runtime environment."])
  const [isRunning, setIsRunning] = useState(false)
  const [pyodideStatus, setPyodideStatus] = useState<"loading" | "ready" | "error" | "idle">("idle")
  const pyodideRef = useRef<any>(null)

  // Handle dynamic Pyodide Initialization
  const initPyodide = async () => {
    if (pyodideRef.current) return
    setPyodideStatus("loading")
    setOutput(prev => [...prev, "> Initializing WebAssembly subsystem...", "> Downloading Pyodide Python runtime libraries..."])
    
    try {
      const loadPyodide = (window as any).loadPyodide
      if (!loadPyodide) throw new Error("Pyodide bootstrap function not located in client scope.")
      
      const instance = await loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.1/full/",
      })
      
      pyodideRef.current = instance
      setPyodideStatus("ready")
      setOutput(prev => [...prev, "> Micro-Python WASM Kernel mounted successfully.", "> Runtime operational. Execute any custom Python scripts instantly!"])
    } catch (error: any) {
      console.error("Pyodide failed to mount:", error)
      setPyodideStatus("error")
      setOutput(prev => [...prev, `> FATAL ERROR: Failed to mount Python runtime. Details: ${error.message}`])
    }
  }

  const handleRun = async () => {
    if (!pyodideRef.current) {
      setOutput(prev => [...prev, "> WAITING: Attempting to boot up WASM runtime now..."])
      await initPyodide()
      if (!pyodideRef.current) {
        setOutput(prev => [...prev, "> EXECUTION REJECTED: Boot sequences failed to stabilize."])
        return
      }
    }

    setIsRunning(true)
    setOutput(prev => [...prev, "> Creating isolated memory frame...", "> Running virtual main.py"])
    
    const py = pyodideRef.current
    const logs: string[] = []

    try {
      // Intercept output vectors from Python
      py.setStdout({
        batched: (text: string) => {
          logs.push(text)
        }
      })
      py.setStderr({
        batched: (text: string) => {
          logs.push(`[STDERR] ${text}`)
        }
      })

      // Dynamically inject module imports if detected in code
      if (code.includes("import numpy") || code.includes("from numpy")) {
        if (!py.loadedPackages?.numpy) {
          setOutput(prev => [...prev, "> Loading dynamic package dependencies: NumPy..."])
          await py.loadPackage("numpy")
        }
      }

      // Run python code
      await py.runPythonAsync(code)
      
      // Commit final outputs
      setTimeout(() => {
        setOutput(prev => [
          ...prev,
          ...logs,
          "> Process terminated safely with exit code 0."
        ])
        setIsRunning(false)
      }, 100)

    } catch (err: any) {
      console.error("Execution halted:", err)
      setOutput(prev => [
        ...prev,
        ...logs,
        `❌ PYTHON RUNTIME EXCEPTION:`,
        err.message,
        "> Operational unit failure."
      ])
      setIsRunning(false)
    }
  }

  return (
    <AppShell>
      {/* CDN Hydration Bootstrap Script */}
      <Script 
        src="https://cdn.jsdelivr.net/pyodide/v0.26.1/full/pyodide.js" 
        strategy="afterInteractive"
        onLoad={initPyodide}
      />

      <div className="h-[calc(100vh-4rem)] md:h-screen flex flex-col p-4 md:p-6 space-y-4">
        
        {/* Top Bar Info & Actions */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shrink-0 border-b border-white/5 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-cyber-blue/10 text-cyber-blue rounded-xl border border-cyber-blue/30 shadow-[0_0_15px_rgba(0,243,255,0.1)]">
              <TerminalIcon className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wider uppercase text-white flex items-center">
                Neural Playground
              </h1>
              <div className="flex items-center space-x-2 mt-0.5">
                <p className="text-xs text-slate-500 font-mono">WASM_V3.12_SANDBOX</p>
                <div className="h-1 w-1 rounded-full bg-slate-700"></div>
                {pyodideStatus === "ready" ? (
                  <span className="text-[9px] font-bold text-emerald-400 flex items-center tracking-widest uppercase">
                    <CheckCircle2 className="w-2.5 h-2.5 mr-1" /> Kernel Active
                  </span>
                ) : pyodideStatus === "loading" ? (
                  <span className="text-[9px] font-bold text-cyber-blue animate-pulse flex items-center tracking-widest uppercase">
                    <RefreshCw className="w-2.5 h-2.5 mr-1 animate-spin" /> Mounting WASM
                  </span>
                ) : pyodideStatus === "error" ? (
                  <span className="text-[9px] font-bold text-rose-500 flex items-center tracking-widest uppercase">
                    <AlertTriangle className="w-2.5 h-2.5 mr-1" /> Boot Failed
                  </span>
                ) : (
                  <span className="text-[9px] font-bold text-slate-500 flex items-center tracking-widest uppercase">
                    Connecting...
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Button 
              variant="outline" 
              size="sm" 
              className="text-xs font-mono text-slate-400 border-white/5 hover:border-cyber-blue/20"
              onClick={() => setCode(TEMPLATES.python)}
            >
              <Brain className="w-3.5 h-3.5 mr-2 text-cyber-blue" />
              NumPy Feed
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="text-xs font-mono text-slate-400 border-white/5 hover:border-cyber-purple/20"
              onClick={() => setCode(TEMPLATES.algorithm)}
            >
              <Layers className="w-3.5 h-3.5 mr-2 text-cyber-purple" />
              Algorithm Sieve
            </Button>
            <div className="h-6 w-[1px] bg-white/10 mx-1"></div>
            <Button 
              onClick={handleRun}
              disabled={isRunning || pyodideStatus === "loading"}
              variant="cyber"
              size="sm"
              className="font-bold tracking-widest px-6"
            >
              {isRunning ? (
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Play className="w-4 h-4 mr-2 fill-current" />
              )}
              EXECUTE
            </Button>
          </div>
        </div>

        {/* Workspace Main Grid Splits */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
          
          {/* Code Editor Left Pane */}
          <div className="lg:col-span-2 rounded-xl border border-white/10 bg-[#0d1117] overflow-hidden flex flex-col shadow-2xl relative">
            <div className="bg-black/60 px-4 py-2 border-b border-white/5 flex justify-between items-center shrink-0 select-none">
              <span className="text-xs font-mono text-slate-400 flex items-center tracking-wider">
                <Code className="w-3.5 h-3.5 mr-2 text-cyber-blue" />
                sandbox.py
              </span>
              <Badge variant="outline" className="text-[9px] font-mono text-slate-500">REALTIME_COMPILE_ENABLED</Badge>
            </div>
            <div className="flex-1">
              <Editor
                height="100%"
                language="python"
                theme="vs-dark"
                value={code}
                onChange={(val) => setCode(val || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: "Fira Code, Menlo, Monaco, monospace",
                  padding: { top: 16 },
                  smoothScrolling: true,
                  lineNumbers: "on",
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                }}
              />
            </div>
          </div>

          {/* Terminal Output Right Pane */}
          <div className="rounded-xl border border-white/10 bg-black flex flex-col overflow-hidden shadow-2xl">
            <div className="bg-slate-950/90 px-4 py-2 border-b border-white/5 flex items-center justify-between shrink-0 select-none">
              <div className="flex items-center">
                <TerminalIcon className="w-3.5 h-3.5 mr-2 text-cyber-purple" />
                <span className="text-xs font-mono text-slate-400 tracking-wider uppercase">System Stdout</span>
              </div>
              {isRunning && (
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></div>
              )}
            </div>
            <div className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-2 text-slate-300 custom-scrollbar selection:bg-cyber-blue/30">
              {output.map((line, i) => {
                const isCmd = line.startsWith(">")
                const isHeader = line.startsWith("---")
                const isErr = line.startsWith("❌") || line.includes("EXCEPTION") || line.startsWith("[STDERR]")
                
                return (
                  <div key={i} className={cn(
                    "flex items-start",
                    isCmd ? "text-slate-500" : 
                    isHeader ? "text-cyber-blue font-bold py-1 border-b border-cyber-blue/10" : 
                    isErr ? "text-rose-400 font-semibold pl-2 border-l border-rose-600/40 bg-rose-950/5" :
                    "text-green-400"
                  )}>
                    {!isCmd && !isHeader && !isErr && <ChevronRight className="w-3.5 h-3.5 shrink-0 mr-1 text-slate-600" />}
                    <pre className="whitespace-pre-wrap font-mono">{line}</pre>
                  </div>
                )
              })}
              {isRunning && (
                <div className="flex items-center text-slate-600 mt-2">
                  <span className="w-1.5 h-3 bg-cyber-blue animate-pulse mr-1" />
                  <span className="animate-pulse font-mono">Processing WASM computational pipelines...</span>
                </div>
              )}
            </div>
            <div className="p-3 bg-slate-950 border-t border-white/5 flex justify-between items-center shrink-0">
              <span className="text-[9px] font-mono text-slate-600">LOCAL_WASM_KERNEL</span>
              <Button 
                onClick={() => setOutput(["> Output buffers flushed. Ready."])}
                variant="ghost" 
                size="sm" 
                className="text-[10px] h-7 font-mono uppercase hover:bg-white/5"
              >
                Clear Buffers
              </Button>
            </div>
          </div>

        </div>
      </div>
    </AppShell>
  )
}
