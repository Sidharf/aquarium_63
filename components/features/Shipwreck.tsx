'use client';

import { useRef } from 'react';
import { Box, Cylinder } from '@react-three/drei';
import * as THREE from 'three';
import { shipwreckData } from '@/data/mock';

export function Shipwreck() {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group
      ref={groupRef}
      position={shipwreckData.position}
      rotation={shipwreckData.rotation}
      scale={[shipwreckData.scale, shipwreckData.scale, shipwreckData.scale]}
    >
      {/* Main hull - broken wooden ship */}
      <Box args={[3, 0.8, 1.2]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#5D4037"
          roughness={0.9}
          metalness={0.0}
        />
      </Box>

      {/* Hull damage - broken front */}
      <Box args={[0.6, 0.7, 1.1]} position={[1.5, 0.1, 0]} rotation={[0, 0, -0.3]}>
        <meshStandardMaterial color="#4E342E" roughness={0.9} />
      </Box>

      {/* Ship deck */}
      <Box args={[2.8, 0.1, 1.1]} position={[0, 0.45, 0]}>
        <meshStandardMaterial color="#6D4C41" roughness={0.8} />
      </Box>

      {/* Mast - broken */}
      <Cylinder args={[0.1, 0.12, 2.5, 8]} position={[-0.5, 1, 0]} rotation={[0, 0, -0.4]}>
        <meshStandardMaterial color="#5D4037" roughness={0.9} />
      </Cylinder>

      {/* Broken mast tip on ground */}
      <Cylinder args={[0.08, 0.1, 1.2, 8]} position={[1.2, -0.3, 0.5]} rotation={[0.5, 0, -0.8]}>
        <meshStandardMaterial color="#4E342E" roughness={0.9} />
      </Cylinder>

      {/* Ship railing (partial) */}
      <Box args={[2.5, 0.3, 0.05]} position={[0, 0.8, 0.5]}>
        <meshStandardMaterial color="#5D4037" roughness={0.9} />
      </Box>
      <Box args={[2.5, 0.3, 0.05]} position={[0, 0.8, -0.5]}>
        <meshStandardMaterial color="#5D4037" roughness={0.9} />
      </Box>

      {/* Cannon port holes */}
      <Cylinder args={[0.15, 0.15, 0.1, 8]} position={[-0.8, 0, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#1a1a1a" />
      </Cylinder>
      <Cylinder args={[0.15, 0.15, 0.1, 8]} position={[0, 0, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#1a1a1a" />
      </Cylinder>
      <Cylinder args={[0.15, 0.15, 0.1, 8]} position={[0.8, 0, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#1a1a1a" />
      </Cylinder>
      <Cylinder args={[0.15, 0.15, 0.1, 8]} position={[-0.8, 0, -0.6]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#1a1a1a" />
      </Cylinder>
      <Cylinder args={[0.15, 0.15, 0.1, 8]} position={[0, 0, -0.6]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#1a1a1a" />
      </Cylinder>
      <Cylinder args={[0.15, 0.15, 0.1, 8]} position={[0.8, 0, -0.6]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#1a1a1a" />
      </Cylinder>

      {/* Tattered sail remains */}
      <Box args={[0.8, 0.6, 0.02]} position={[-0.3, 1.8, 0]} rotation={[0, 0, -0.4]}>
        <meshStandardMaterial color="#D7CCC8" transparent opacity={0.7} roughness={1} />
      </Box>
      <Box args={[0.5, 0.4, 0.02]} position={[0.2, 1.2, 0.1]} rotation={[0, 0.1, -0.4]}>
        <meshStandardMaterial color="#D7CCC8" transparent opacity={0.6} roughness={1} />
      </Box>

      {/* Debris around ship */}
      <Box args={[0.4, 0.1, 0.3]} position={[1.8, -0.3, 0.8]} rotation={[0.3, 0.5, 0.2]}>
        <meshStandardMaterial color="#5D4037" roughness={0.9} />
      </Box>
      <Box args={[0.3, 0.08, 0.25]} position={[2, -0.35, -0.6]} rotation={[0.2, -0.3, 0.1]}>
        <meshStandardMaterial color="#4E342E" roughness={0.9} />
      </Box>
      <Cylinder args={[0.03, 0.03, 0.8, 6]} position={[1.5, -0.3, 1.2]} rotation={[1, 0, 0.5]}>
        <meshStandardMaterial color="#3E2723" />
      </Cylinder>

      {/* "seabench" lettering on side */}
      <group position={[0, 0, 0.62]}>
        {/* Background plate for text */}
        <Box args={[1.8, 0.25, 0.02]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#3E2723" />
        </Box>
        {/* Letter S */}
        <Box args={[0.08, 0.15, 0.03]} position={[-0.7, 0, 0.01]}>
          <meshStandardMaterial color="#000" />
        </Box>
        {/* Letter E */}
        <Box args={[0.08, 0.15, 0.03]} position={[-0.5, 0, 0.01]}>
          <meshStandardMaterial color="#000" />
        </Box>
        {/* Letter A */}
        <Box args={[0.08, 0.15, 0.03]} position={[-0.3, 0, 0.01]}>
          <meshStandardMaterial color="#000" />
        </Box>
        {/* Letter B */}
        <Box args={[0.08, 0.15, 0.03]} position={[-0.1, 0, 0.01]}>
          <meshStandardMaterial color="#000" />
        </Box>
        {/* Letter E */}
        <Box args={[0.08, 0.15, 0.03]} position={[0.1, 0, 0.01]}>
          <meshStandardMaterial color="#000" />
        </Box>
        {/* Letter N */}
        <Box args={[0.08, 0.15, 0.03]} position={[0.3, 0, 0.01]}>
          <meshStandardMaterial color="#000" />
        </Box>
        {/* Letter C */}
        <Box args={[0.08, 0.15, 0.03]} position={[0.5, 0, 0.01]}>
          <meshStandardMaterial color="#000" />
        </Box>
        {/* Letter H */}
        <Box args={[0.08, 0.15, 0.03]} position={[0.7, 0, 0.01]}>
          <meshStandardMaterial color="#000" />
        </Box>
      </group>

      {/* Same text on other side */}
      <group position={[0, 0, -0.62]}>
        <Box args={[1.8, 0.25, 0.02]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#3E2723" />
        </Box>
        {/* Letters */}
        {[-0.7, -0.5, -0.3, -0.1, 0.1, 0.3, 0.5, 0.7].map((x, i) => (
          <Box key={i} args={[0.08, 0.15, 0.03]} position={[x, 0, -0.01]}>
            <meshStandardMaterial color="#000" />
          </Box>
        ))}
      </group>

      {/* Algae/moss on ship */}
      <Box args={[0.3, 0.4, 0.1]} position={[-1.2, -0.3, 0.5]}>
        <meshStandardMaterial color="#4CD3A1" transparent opacity={0.6} roughness={1} />
      </Box>
      <Box args={[0.2, 0.3, 0.08]} position={[0.8, -0.25, -0.4]}>
        <meshStandardMaterial color="#4CD3A1" transparent opacity={0.5} roughness={1} />
      </Box>
      <Box args={[0.15, 0.25, 0.06]} position={[-0.4, -0.2, 0.58]}>
        <meshStandardMaterial color="#4CD3A1" transparent opacity={0.4} roughness={1} />
      </Box>
    </group>
  );
}
