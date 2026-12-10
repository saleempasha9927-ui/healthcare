import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Float, Stars, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function BrainCore({ predictionCode }) {
  const meshRef = useRef()
  const color1 = predictionCode === 1 ? '#ef4444' : predictionCode === 0 ? '#10b981' : '#8b5cf6'
  const color2 = predictionCode === 1 ? '#f97316' : predictionCode === 0 ? '#06b6d4' : '#3b82f6'

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.3
      meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.2) * 0.1
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <Sphere args={[1, 64, 64]}>
          <MeshDistortMaterial
            color={color1}
            attach="material"
            distort={0.4}
            speed={2.5}
            roughness={0.1}
            metalness={0.8}
            emissive={color2}
            emissiveIntensity={0.3}
          />
        </Sphere>
      </mesh>
    </Float>
  )
}

function RingOrbit({ radius, speed, color }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.getElapsedTime() * speed
      ref.current.rotation.x = Math.PI / 3
    }
  })

  const points = useMemo(() => {
    const pts = []
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2
      pts.push(new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        0
      ))
    }
    return pts
  }, [radius])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points)
    return geo
  }, [points])

  return (
    <line ref={ref} geometry={geometry}>
      <lineBasicMaterial color={color} opacity={0.5} transparent />
    </line>
  )
}

function FloatingSphere({ position, color, size }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 1.5 + position[0]) * 0.15
    }
  })
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        transparent
        opacity={0.8}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  )
}

export default function BrainVisualization({ predictionCode = null, size = 'hero' }) {
  const h = size === 'hero' ? '500px' : '300px'
  const scale = size === 'hero' ? 1.2 : 0.8

  return (
    <div style={{ width: '100%', height: h, position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#8b5cf6" />
        <pointLight position={[-5, -5, 5]} intensity={1.5} color="#3b82f6" />
        <pointLight position={[0, 5, -5]} intensity={1} color="#06b6d4" />

        {/* Stars */}
        <Stars radius={50} depth={50} count={3000} factor={2} saturation={0} fade speed={1} />

        {/* Main brain sphere */}
        <group scale={[scale, scale, scale]}>
          <BrainCore predictionCode={predictionCode} />

          {/* Orbital rings */}
          <RingOrbit radius={2} speed={0.5} color="#8b5cf6" />
          <RingOrbit radius={2.5} speed={-0.3} color="#3b82f6" />
          <RingOrbit radius={1.8} speed={0.8} color="#06b6d4" />

          {/* Floating particles */}
          <FloatingSphere position={[2.2, 0.5, 0]} color="#8b5cf6" size={0.1} />
          <FloatingSphere position={[-2, 0.8, 0.5]} color="#3b82f6" size={0.08} />
          <FloatingSphere position={[1.5, -1.2, -0.5]} color="#06b6d4" size={0.12} />
          <FloatingSphere position={[-1.8, -0.5, 1]} color="#8b5cf6" size={0.07} />
          <FloatingSphere position={[0.5, 2, 0.8]} color="#a78bfa" size={0.09} />
        </group>

        {/* Controls */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  )
}
