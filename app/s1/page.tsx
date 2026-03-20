'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { AquariumTank } from '@/components/features/AquariumTank';

export default function S1Screen() {
  return (
    <main className="w-full h-screen bg-[#1F2933]">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Camera */}
        <PerspectiveCamera
          makeDefault
          position={[0, 2, 12]}
          fov={45}
          near={0.1}
          far={100}
        />

        {/* Lighting */}
        <ambientLight intensity={0.4} color="#ffffff" />
        
        {/* Main directional light (sun-like) */}
        <directionalLight
          position={[5, 10, 5]}
          intensity={0.8}
          color="#ffffff"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />

        {/* Underwater glow */}
        <pointLight
          position={[0, -1, 0]}
          intensity={0.5}
          color="#5DA9FF"
          distance={10}
        />

        {/* Fill light */}
        <directionalLight
          position={[-5, 0, -5]}
          intensity={0.3}
          color="#8B6DFF"
        />

        {/* Controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={5}
          maxDistance={20}
          target={[0, 0, 0]}
        />

        {/* Aquarium */}
        <AquariumTank />
      </Canvas>

      {/* UI Overlay */}
      <div className="absolute top-4 left-4 bg-black/50 text-white p-4 rounded-lg backdrop-blur-sm">
        <h1 className="text-xl font-bold mb-2">3D Aquarium</h1>
        <p className="text-sm text-gray-300 mb-1">🖱️ Click & drag to rotate view</p>
        <p className="text-sm text-gray-300 mb-1">🐠 Click the blue fish to interact</p>
        <p className="text-sm text-gray-300 mb-1">🌿 Click and drag the plant</p>
        <p className="text-sm text-gray-300">🔘 Click filter switch to toggle</p>
      </div>
    </main>
  );
}
