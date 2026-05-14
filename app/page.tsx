"use client"

import React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Terminal, Cpu, Brain, Radio, ArrowRight, Layers, Zap, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="relative flex flex-col min-h-screen text-white overflow-hidden">
      {/* Nav Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-xl px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2 cursor-pointer group">
            <div className="p-2 rounded-lg bg-gradient-to-br from-cyber-blue to-cyber-purple group-hover:rotate-12 transition-transform duration-300 shadow-[0_0_15px_rgba(0,243,255,0.4)]">
              <Cpu className="h-6 w-6 text-black" />
            </div>
            <span className="text-xl font-bold tracking-[0.2em] uppercase text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
              Nexus<span className="text-cyber-blue">AI</span>
            </span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8 text-sm tracking-widest text-slate-400 uppercase">
            <Link href="#tracks" className="hover:text-cyber-blue transition-colors font-medium">Tracks</Link>
            <Link href="#playground" className="hover:text-cyber-blue transition-colors font-medium">Playground</Link>
            <Link href="#mentor" className="hover:text-cyber-blue transition-colors font-medium">AI Mentor</Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link href="/dashboard">
              <Button variant="cyber" size="sm">
                Enter Terminal
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center px-6">
        <section className="w-full max-w-7xl mx-auto flex flex-col items-center text-center pt-24 pb-16 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-cyber-blue/30 bg-cyber-blue/10 text-cyber-blue text-xs tracking-[0.2em] uppercase mb-8 shadow-[inset_0_0_10px_rgba(0,243,255,0.1)]"
          >
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>Operating System for the Future</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-extrabold tracking-tighter max-w-5xl leading-[1.1] mb-6"
          >
            Architect the Next
            <br />
            <span className="bg-gradient-to-r from-cyber-blue via-cyan-400 to-cyber-purple bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(0,243,255,0.2)]">
              Autonomous Era
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed mb-12 tracking-wide"
          >
            Transform from user to creator. An immersive, gamified curriculum spanning Advanced Artificial Intelligence, Neural Nets, and Realistic Robotics simulation.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mb-24"
          >
            <Link href="/courses" className="w-full sm:w-auto">
              <Button size="lg" className="w-full h-14 text-base font-bold group relative overflow-hidden">
                <span className="mr-2">Initialize Sequence</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/simulator" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full h-14 text-base border-white/20 font-semibold text-white hover:border-cyber-purple">
                <Radio className="h-5 w-5 mr-2 text-cyber-purple" />
                Run Sim Lab
              </Button>
            </Link>
          </motion.div>

          {/* Tech Feature Display */}
          <div id="tracks" className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full pt-16 border-t border-white/5">
            {/* AI TRACK CARD */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="group relative p-8 rounded-2xl bg-slate-900/30 backdrop-blur-xl border border-white/5 hover:border-cyber-blue/30 shadow-2xl overflow-hidden transition-all duration-500"
            >
              <div className="absolute top-0 right-0 -mt-6 -mr-6 w-24 h-24 rounded-full bg-cyber-blue/10 group-hover:bg-cyber-blue/20 transition-colors blur-2xl"></div>
              <div className="p-3 rounded-xl bg-cyber-blue/10 text-cyber-blue w-fit mb-6 shadow-[0_0_15px_rgba(0,243,255,0.1)] group-hover:scale-110 transition-transform">
                <Brain className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-3 tracking-wider text-white group-hover:text-cyber-blue transition-colors">AI Core</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">Master LLMs, cognitive architectures, agents, and neural theory. Construct robust pipelines from basic tokens to multi-agent reasoning hubs.</p>
              <div className="flex items-center text-xs text-cyber-blue tracking-[0.15em] uppercase font-semibold cursor-pointer group/link">
                <span>Explore Modules</span>
                <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </div>
            </motion.div>

            {/* ML TRACK CARD */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="group relative p-8 rounded-2xl bg-slate-900/30 backdrop-blur-xl border border-white/5 hover:border-cyber-purple/30 shadow-2xl overflow-hidden transition-all duration-500"
            >
              <div className="absolute top-0 right-0 -mt-6 -mr-6 w-24 h-24 rounded-full bg-cyber-purple/10 group-hover:bg-cyber-purple/20 transition-colors blur-2xl"></div>
              <div className="p-3 rounded-xl bg-cyber-purple/10 text-cyber-purple w-fit mb-6 shadow-[0_0_15px_rgba(188,19,254,0.1)] group-hover:scale-110 transition-transform">
                <Layers className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-3 tracking-wider text-white group-hover:text-cyber-purple transition-colors">ML & Math</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">Deep dive into vector calculus, Bayesian probability, backprop, and PyTorch. Render predictive analytics, models, and visual parameters.</p>
              <div className="flex items-center text-xs text-cyber-purple tracking-[0.15em] uppercase font-semibold cursor-pointer group/link">
                <span>Explore Modules</span>
                <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </div>
            </motion.div>

            {/* ROBOTICS CARD */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="group relative p-8 rounded-2xl bg-slate-900/30 backdrop-blur-xl border border-white/5 hover:border-amber-500/30 shadow-2xl overflow-hidden transition-all duration-500"
            >
              <div className="absolute top-0 right-0 -mt-6 -mr-6 w-24 h-24 rounded-full bg-amber-500/10 group-hover:bg-amber-500/20 transition-colors blur-2xl"></div>
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 w-fit mb-6 shadow-[0_0_15px_rgba(245,158,11,0.1)] group-hover:scale-110 transition-transform">
                <Terminal className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-3 tracking-wider text-white group-hover:text-amber-400 transition-colors">Autonomous</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">Sensors, Arduino, kinematics, SLAM, and ROS logic. Code in the editor and watch high-fidelity real-time 3D robotics execution instantly.</p>
              <div className="flex items-center text-xs text-amber-400 tracking-[0.15em] uppercase font-semibold cursor-pointer group/link">
                <span>Explore Modules</span>
                <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-white/5 bg-black/60 py-8 text-center">
        <p className="text-slate-500 text-xs tracking-widest uppercase">&copy; 2026 NexusAI. Designed for Next Gen Creators.</p>
      </footer>
    </div>
  )
}
