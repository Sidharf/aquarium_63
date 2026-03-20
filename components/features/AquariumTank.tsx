'use client';

import { useRef, useState } from 'react';
import { Plane } from '@react-three/drei';
import * as THREE from 'three';
import { tankBounds } from '@/data/mock';
import { TankFilter } from './TankFilter';
import { OrangeFish } from './OrangeFish';
import { Shipwreck } from './Shipwreck';
import { BlueFish } from './BlueFish';
import { WaterLine } from './WaterLine';
import { Pebbles } from './Pebbles';
import { Plant } from './Plant';
import { GlassScum } from './GlassScum';

export function AquariumTank() {
  const [scumLevel, setScumLevel] = useState(0);

  const handleScumChange = (level: number) => {
    setScumLevel(level);
  };

  const w = tankBounds.width / 2;
  const h = tankBounds.height / 2;
  const d = tankBounds.depth / 2;
  const thickness = tankBounds.glassThickness;

  const glassMaterial = (
    <meshPhysicalMaterial
      color="#E0F7FA"
      transparent
      opacity={0.15}
      roughness={0.05}
      metalness={0.1}
      transmission={0.95}
      thickness={0.5}
      side={THREE.DoubleSide}
    />
  );

  return (
    <group>
      {/* Tank Glass Container */}
      {/* Bottom */}
      <Plane args={[tankBounds.width, tankBounds.depth]} position={[0, -h, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshPhysicalMaterial
          color="#F7F9FB"
          roughness={0.3}
          metalness={0.1}
          transparent
          opacity={0.9}
        />
      </Plane>

      {/* Front Glass */}
      <Plane args={[tankBounds.width, tankBounds.height]} position={[0, 0, d]}>
        {glassMaterial}
      </Plane>

      {/* Back Glass */}
      <Plane args={[tankBounds.width, tankBounds.height]} position={[0, 0, -d]} rotation={[0, Math.PI, 0]}>
        {glassMaterial}
      </Plane>

      {/* Left Glass */}
      <Plane args={[tankBounds.depth, tankBounds.height]} position={[-w, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        {glassMaterial}
      </Plane>

      {/* Right Glass */}
      <Plane args={[tankBounds.depth, tankBounds.height]} position={[w, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        {glassMaterial}
      </Plane>

      {/* Glass edges/rims */}
      {/* Top rim */}
      <mesh position={[0, h, 0]}>
        <boxGeometry args={[tankBounds.width + thickness * 2, thickness, tankBounds.depth + thickness * 2]} />
        <meshStandardMaterial color="#6B7280" roughness={0.3} metalness={0.5} />
      </mesh>

      {/* Bottom rim */}
      <mesh position={[0, -h - 0.1, 0]}>
        <boxGeometry args={[tankBounds.width + 0.2, 0.2, tankBounds.depth + 0.2]} />
        <meshStandardMaterial color="#4B5563" roughness={0.4} metalness={0.4} />
      </mesh>

      {/* Vertical corner posts */}
      {[
        [-w, -d],
        [w, -d],
        [-w, d],
        [w, d],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0, z]}>
          <boxGeometry args={[thickness * 2, tankBounds.height, thickness * 2]} />
          <meshStandardMaterial color="#6B7280" roughness={0.3} metalness={0.5} />
        </mesh>
      ))}

      {/* Water inside tank */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[tankBounds.width - 0.2, tankBounds.height - 0.5, tankBounds.depth - 0.2]} />
        <meshPhysicalMaterial
          color="#5DA9FF"
          transparent
          opacity={0.3}
          roughness={0.1}
          metalness={0.1}
          transmission={0.6}
        />
      </mesh>

      {/* Features inside the tank */}
      
      {/* Water line at top */}
      <WaterLine />

      {/* Tank filter - top left region */}
      <TankFilter onScumChange={handleScumChange} />

      {/* Orange fish - bottom right region */}
      <OrangeFish />

      {/* Blue fish - center region */}
      <BlueFish />

      {/* Shipwreck - bottom left region */}
      <Shipwreck />

      {/* Plant - bottom right region */}
      <Plant />

      {/* Pebbles - bottom center */}
      <Pebbles />

      {/* Green scum on glass */}
      <GlassScum scumLevel={scumLevel} />
    </group>
  );
}
