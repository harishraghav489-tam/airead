"use client"

import React, { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Grid, PerspectiveCamera } from "@react-three/drei"
import * as THREE from "three"

type RobotProps = {
  position: [number, number, number]
  rotation: [number, number, number]
  scanActive: boolean
}

function RobotRover({ position, rotation, scanActive }: RobotProps) {
  const groupRef = useRef<THREE.Group>(null!)
  const headRef = useRef<THREE.Mesh>(null!)

  // Dynamic smooth transition and scanning head animations
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.lerp(new THREE.Vector3(...position), 0.1)
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, rotation[1], 0.1)
    }
    
    if (scanActive && headRef.current) {
      headRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 4) * 0.5
    }
  })

  return (
    <group ref={groupRef}>
      {/* Chassis Base */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.5, 0.5, 2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Wheels */}
      {[-0.9, 0.9].map((x) =>
        [-0.7, 0.7].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.2, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>
        ))
      )}

      {/* Scanning Head Component */}
      <group position={[0, 0.85, 0.5]}>
        <mesh ref={headRef} castShadow>
          <boxGeometry args={[0.6, 0.4, 0.4]} />
          <meshStandardMaterial color="#00f3ff" emissive="#00f3ff" emissiveIntensity={0.5} />
        </mesh>
        
        {/* Holographic Laser / Sensor Cone Visualizer */}
        {scanActive && (
          <mesh position={[0, -0.2, 1.5]} rotation={[-Math.PI / 6, 0, 0]}>
            <coneGeometry args={[0.8, 3, 32, 1, true]} />
            <meshBasicMaterial 
              color="#00f3ff" 
              transparent 
              opacity={0.15} 
              wireframe
              side={THREE.DoubleSide}
            />
          </mesh>
        )}
      </group>

      {/* Decorative Glowing Stripe */}
      <mesh position={[0, 0.66, 0]}>
        <boxGeometry args={[0.1, 0.05, 1.8]} />
        <meshStandardMaterial color="#bc13fe" emissive="#bc13fe" emissiveIntensity={2} />
      </mesh>
    </group>
  )
}

export default function RobotScene({ position, rotation, scanActive }: RobotProps) {
  return (
    <div className="w-full h-full bg-[#020307] relative rounded-xl overflow-hidden border border-white/10 shadow-[inset_0_0_50px_rgba(0,0,0,0.9)]">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[5, 5, 5]} />
        <color attach="background" args={["#010204"]} />
        <fog attach="fog" args={["#010204", 5, 15]} />
        
        {/* Lighting Suite */}
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.5} castShadow />
        <directionalLight position={[-5, 10, -5]} intensity={0.5} color="#bc13fe" />

        {/* Core Floor Grid Mapping */}
        <Grid
          renderOrder={-1}
          position={[0, 0, 0]}
          args={[20, 20]}
          cellSize={1}
          cellThickness={0.8}
          cellColor="#0f172a"
          sectionSize={5}
          sectionThickness={1.2}
          sectionColor="#00f3ff"
          fadeDistance={30}
        />

        {/* Active Robot Unit */}
        <RobotRover position={position} rotation={rotation} scanActive={scanActive} />

        {/* Technical Scene Enhancers */}
        <OrbitControls 
          enablePan={true} 
          enableZoom={true} 
          minDistance={3} 
          maxDistance={10}
          maxPolarAngle={Math.PI / 2.2}
        />
      </Canvas>
    </div>
  )
}
