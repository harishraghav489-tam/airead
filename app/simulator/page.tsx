"use client"

import React, { useState } from "react"
import dynamic from "next/dynamic"
import { AppShell } from "@/components/layouts/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowBigUp, 
  ArrowBigDown, 
  ArrowBigLeft, 
  ArrowBigRight, 
  Zap, 
  Radio, 
  RotateCcw,
  Cpu,
  Activity
} from "lucide-react"

// Dynamically import 3D canvas with SSR disabled to ensure Three.js loads successfully
const RobotScene = dynamic(() => import("@/components/robotics/robot-scene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-950/50 border border-white/5 rounded-xl min-h-[500px]">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-cyber-blue border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-slate-400 font-mono tracking-wider text-sm animate-pulse">INITIALIZING NEURAL ENGINE 3D...</p>
      </div>
    </div>
  )
})

export default function SimulatorPage() {
  const [pos, setPos] = useState<[number, number, number]>([0, 0, 0])
  const [rot, setRot] = useState<[number, number, number]>([0, 0, 0])
  const [isScanning, setIsScanning] = useState(true)

  const handleMove = (direction: string) => {
    const step = 1
    const rotStep = Math.PI / 4
    
    setPos(prev => {
      switch (direction) {
        case "F": return [prev[0] - Math.sin(rot[1]) * step, prev[1], prev[2] - Math.cos(rot[1]) * step]
        case "B": return [prev[0] + Math.sin(rot[1]) * step, prev[1], prev[2] + Math.cos(rot[1]) * step]
        default: return prev
      }
    })

    if (direction === "L") setRot(prev => [prev[0], prev[1] + rotStep, prev[2]])
    if (direction === "R") setRot(prev => [prev[0], prev[1] - rotStep, prev[2]])
  }

  const handleReset = () => {
    setPos([0, 0, 0])
    setRot([0, 0, 0])
  }

  return (
    <AppShell>
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <Badge variant="neonBlue" className="text-[10px] tracking-widest">SIM_ENV_ALPHA</Badge>
              <Badge variant="outline" className="text-[10px] text-green-400 border-green-400/20 bg-green-400/5">ONLINE</Badge>
            </div>
            <h1 className="text-3xl font-extrabold uppercase tracking-wider text-white flex items-center">
              <Radio className="w-6 h-6 mr-3 text-cyber-blue animate-pulse" />
              Autonomous Robotics Simulation Lab
            </h1>
          </div>
          <Button onClick={handleReset} variant="outline" size="sm" className="font-bold hover:text-cyber-blue border-white/10">
            <RotateCcw className="w-4 h-4 mr-2" />
            Reboot Environment
          </Button>
        </div>

        {/* Workspace Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 3D Canvas Pane */}
          <div className="lg:col-span-2 min-h-[500px] relative group">
            <div className="absolute top-4 right-4 z-20 space-y-2 pointer-events-none">
              <div className="px-3 py-1.5 bg-black/80 backdrop-blur-md rounded border border-white/10 text-xs text-slate-400 font-mono">
                FPS: <span className="text-green-400 font-bold">60</span>
              </div>
            </div>
            <RobotScene position={pos} rotation={rot} scanActive={isScanning} />
          </div>

          {/* Control Telemetry Systems */}
          <div className="space-y-6 flex flex-col justify-between">
            
            {/* Dynamic Stats Telemetry */}
            <Card className="border-white/5 bg-slate-950/40 backdrop-blur-xl">
              <CardHeader className="p-4 border-b border-white/5">
                <CardTitle className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center">
                  <Activity className="w-4 h-4 mr-2 text-cyber-blue" />
                  Telemetry Stream
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 font-mono text-sm space-y-4">
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-slate-500">POSITION X:</span>
                  <span className="text-cyber-blue font-bold">{pos[0].toFixed(2)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-slate-500">POSITION Z:</span>
                  <span className="text-cyber-blue font-bold">{pos[2].toFixed(2)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-slate-500">ROTATION Y:</span>
                  <span className="text-cyber-purple font-bold">{(rot[1] * (180 / Math.PI)).toFixed(1)}&deg;</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-slate-500">LIDAR SENSOR:</span>
                  <Badge variant={isScanning ? "neonBlue" : "outline"}>
                    {isScanning ? "ACTIVE" : "STANDBY"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Active Controller Controls */}
            <Card className="border-white/5 bg-slate-950/40 flex-1 flex flex-col">
              <CardHeader className="p-4 border-b border-white/5">
                <CardTitle className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center">
                  <Cpu className="w-4 h-4 mr-2 text-cyber-purple" />
                  Manual Thrust Overrides
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex-1 flex flex-col justify-center items-center space-y-6">
                
                {/* D-Pad Controls */}
                <div className="relative w-36 h-36">
                  <Button 
                    variant="outline" 
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 p-0 hover:bg-cyber-blue hover:text-black border-white/10 rounded-xl shadow-[0_0_15px_rgba(0,243,255,0)] hover:shadow-[0_0_15px_rgba(0,243,255,0.3)]"
                    onClick={() => handleMove("F")}
                  >
                    <ArrowBigUp className="w-6 h-6 fill-current" />
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-12 p-0 hover:bg-cyber-blue hover:text-black border-white/10 rounded-xl shadow-[0_0_15px_rgba(0,243,255,0)] hover:shadow-[0_0_15px_rgba(0,243,255,0.3)]"
                    onClick={() => handleMove("B")}
                  >
                    <ArrowBigDown className="w-6 h-6 fill-current" />
                  </Button>

                  <Button 
                    variant="outline" 
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 p-0 hover:bg-cyber-purple hover:text-black border-white/10 rounded-xl shadow-[0_0_15px_rgba(188,19,254,0)] hover:shadow-[0_0_15px_rgba(188,19,254,0.3)]"
                    onClick={() => handleMove("L")}
                  >
                    <ArrowBigLeft className="w-6 h-6 fill-current" />
                  </Button>

                  <Button 
                    variant="outline" 
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 p-0 hover:bg-cyber-purple hover:text-black border-white/10 rounded-xl shadow-[0_0_15px_rgba(188,19,254,0)] hover:shadow-[0_0_15px_rgba(188,19,254,0.3)]"
                    onClick={() => handleMove("R")}
                  >
                    <ArrowBigRight className="w-6 h-6 fill-current" />
                  </Button>

                  {/* Center Core Indicator */}
                  <div className="absolute inset-0 m-auto w-8 h-8 rounded-full border-2 border-white/10 flex items-center justify-center bg-black pointer-events-none">
                    <div className="w-2 h-2 rounded-full bg-cyber-blue shadow-[0_0_8px_rgba(0,243,255,1)] animate-pulse" />
                  </div>
                </div>

                {/* System Options */}
                <div className="w-full pt-4 grid grid-cols-1 gap-3">
                  <Button 
                    onClick={() => setIsScanning(!isScanning)}
                    variant={isScanning ? "cyber" : "outline"}
                    className="w-full uppercase tracking-widest font-bold text-xs"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    {isScanning ? "DISENGAGE SENSORS" : "ENGAGE SENSORS"}
                  </Button>
                </div>

              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </AppShell>
  )
}
