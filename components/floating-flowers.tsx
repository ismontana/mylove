"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float } from "@react-three/drei"
import type * as THREE from "three"

function Gerbera({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={meshRef} position={position}>
        {/* Center */}
        <mesh>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#8b6f47" />
        </mesh>
        {/* Petals */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2
          return (
            <mesh key={i} position={[Math.cos(angle) * 0.3, Math.sin(angle) * 0.3, 0]} rotation={[0, 0, angle]}>
              <boxGeometry args={[0.15, 0.4, 0.05]} />
              <meshStandardMaterial color="#b8937a" />
            </mesh>
          )
        })}
      </group>
    </Float>
  )
}

function Tulip({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <group position={position}>
        {/* Flower head */}
        <mesh position={[0, 0.3, 0]}>
          <coneGeometry args={[0.2, 0.5, 6]} />
          <meshStandardMaterial color="#c9a88a" />
        </mesh>
        {/* Stem */}
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.8]} />
          <meshStandardMaterial color="#8b6f47" />
        </mesh>
      </group>
    </Float>
  )
}

function Rose({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={1.2}>
      <group ref={meshRef} position={position}>
        {/* Rose layers */}
        {[0.3, 0.25, 0.2, 0.15].map((size, i) => (
          <mesh key={i} position={[0, i * 0.1, 0]}>
            <sphereGeometry args={[size, 8, 8]} />
            <meshStandardMaterial color={i === 0 ? "#a67c52" : "#b8937a"} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />

      {/* Multiple flowers scattered across the scene */}
      <Gerbera position={[-3, 2, -5]} />
      <Tulip position={[3, -1, -4]} />
      <Rose position={[0, 3, -6]} />
      <Gerbera position={[4, 1, -7]} />
      <Tulip position={[-2, -2, -5]} />
      <Rose position={[-4, 0, -8]} />
      <Gerbera position={[2, -3, -6]} />
      <Tulip position={[-1, 2, -7]} />
    </>
  )
}

export function FloatingFlowers() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-30">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <Scene />
      </Canvas>
    </div>
  )
}
