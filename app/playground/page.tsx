"use client"

import React, { useState } from "react"
import dynamic from "next/dynamic"
import { AppShell } from "@/components/layouts/app-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Play, RefreshCw, ChevronRight, Code, Terminal as TerminalIcon, Layers, Brain } from "lucide-react"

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
  pytorch: `import torch
import torch.nn as nn

class SimpleNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.layer1 = nn.Linear(10, 5)
        self.relu = nn.ReLU()
        self.output = nn.Linear(5, 1)
        
    def forward(self, x):
        return self.output(self.relu(self.layer1(x)))

net = SimpleNet()
print(net)
`,
}

export default function PlaygroundPage() {
  const [code, setCode] = useState(TEMPLATES.python)
  const [output, setOutput] = useState<string[]>(["> Terminal online. Ready to compile python runtime."])
  const [isRunning, setIsRunning] = useState(false)

  const handleRun = () => {
    setIsRunning(true)
    setOutput(prev => [...prev, "> Initializing sandbox environment...", "> Running script.py"])
    
    setTimeout(() => {
      setIsRunning(false)
      if (code.includes("sigmoid")) {
        setOutput(prev => [
          ...prev,
          "--- COMPUTATIONAL GRAPH OUTPUT ---",
          "Linear Combiner Output: 1.6100",
          "Final Activated Value: 0.8334",
          "> Process terminated with exit code 0."
        ])
      } else {
        setOutput(prev => [
          ...prev,
          "SimpleNet(",
          "  (layer1): Linear(in_features=10, out_features=5, bias=True)",
          "  (relu): ReLU()",
          "  (output): Linear(in_features=5, out_features=1, bias=True)",
          ")",
          "> Process terminated with exit code 0."
        ])
      }
    }, 1500)
  }

  return (
    <AppShell>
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
              <p className="text-xs text-slate-500 font-mono">PYTHON_V3.10_RUNTIME</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Button 
              variant="outline" 
              size="sm" 
              className="text-xs font-mono text-slate-400 border-white/5"
              onClick={() => setCode(TEMPLATES.python)}
            >
              <Brain className="w-3.5 h-3.5 mr-2 text-cyber-blue" />
              NumPy Matrix
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="text-xs font-mono text-slate-400 border-white/5"
              onClick={() => setCode(TEMPLATES.pytorch)}
            >
              <Layers className="w-3.5 h-3.5 mr-2 text-cyber-purple" />
              PyTorch Net
            </Button>
            <div className="h-6 w-[1px] bg-white/10 mx-1"></div>
            <Button 
              onClick={handleRun}
              disabled={isRunning}
              variant="cyber"
              size="sm"
              className="font-bold tracking-widest"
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
            <div className="bg-black/60 px-4 py-2 border-b border-white/5 flex justify-between items-center shrink-0">
              <span className="text-xs font-mono text-slate-400 flex items-center tracking-wider">
                <Code className="w-3.5 h-3.5 mr-2 text-cyber-blue" />
                main.py
              </span>
              <Badge variant="outline" className="text-[9px] font-mono text-slate-500">AUTOSAVE_ENABLED</Badge>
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
            <div className="bg-slate-950/90 px-4 py-2 border-b border-white/5 flex items-center shrink-0">
              <TerminalIcon className="w-3.5 h-3.5 mr-2 text-cyber-purple" />
              <span className="text-xs font-mono text-slate-400 tracking-wider uppercase">System Stdout</span>
            </div>
            <div className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-2 text-slate-300 custom-scrollbar">
              {output.map((line, i) => {
                const isCmd = line.startsWith(">")
                const isHeader = line.startsWith("---")
                return (
                  <div key={i} className={cn(
                    "flex items-start",
                    isCmd ? "text-slate-500" : isHeader ? "text-cyber-blue font-bold py-1" : "text-green-400"
                  )}>
                    {!isCmd && !isHeader && <ChevronRight className="w-3.5 h-3.5 shrink-0 mr-1 text-slate-600" />}
                    <pre className="whitespace-pre-wrap font-sans">{line}</pre>
                  </div>
                )
              })}
              {isRunning && (
                <div className="flex items-center text-slate-600">
                  <span className="w-1.5 h-3 bg-cyber-blue animate-pulse mr-1" />
                  <span className="animate-pulse">Processing instructions...</span>
                </div>
              )}
            </div>
            <div className="p-3 bg-slate-950 border-t border-white/5 flex justify-end shrink-0">
              <Button 
                onClick={() => setOutput(["> Terminal online. Ready to compile python runtime."])}
                variant="ghost" 
                size="sm" 
                className="text-[10px] h-7 font-mono uppercase"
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
