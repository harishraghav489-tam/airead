import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "NexusAI | The Next-Gen Engineering OS",
  description: "Master AI, Machine Learning, and Autonomous Robotics in our futuristic immersive learning ecosystem.",
  keywords: ["AI Engineering", "Robotics Simulation", "Machine Learning", "Python Playground", "Next-Gen Academy"]
}

export const viewport: Viewport = {
  themeColor: "#010204",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-cyber-black min-h-screen flex flex-col selection:bg-cyber-blue/20 selection:text-cyber-blue">
        {/* Technical Grid & Glow Underlay Effect */}
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
          <div className="absolute inset-0 grid-overlay opacity-40"></div>
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyber-blue/5 blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyber-purple/5 blur-[150px]"></div>
        </div>
        
        {children}
      </body>
    </html>
  )
}
