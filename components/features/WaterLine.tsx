'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Plane, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { waterLineConfig, tankBounds } from '@/data/mock';

export function WaterLine() {
  const waterRef = useRef<THREE.Mesh>(null);
  const bubblesRef = useRef<THREE.Group>(null);

  // Generate bubble positions
  const bubbles = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * tankBounds.width * 0.8,
        -Math.random() * tankBounds.height * 0.8,
        (Math.random() - 0.5) * tankBounds.depth * 0.8,
      ] as [number, number, number],
      scale: 0.03 + Math.random() * 0.08,
      speed: 0.005 + Math.random() * 0.015,
    }));
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    // Animate water surface
    if (waterRef.current) {
      const material = waterRef.current.material as THREE.MeshStandardMaterial;
      if (material) {
        material.opacity = 0.6 + Math.sin(time * 2) * 0.1;
      }
    }

    // Animate bubbles rising
    if (bubblesRef.current) {
      bubblesRef.current.children.forEach((child, i) => {
        const bubble = bubbles[i];
        if (bubble) {
          child.position.y += bubble.speed;
          // Reset bubble when it reaches top
          if (child.position.y > waterLineConfig.position[1]) {
            child.position.y = -tankBounds.height / 2 + 0.5;
            child.position.x = (Math.random() - 0.5) * tankBounds.width * 0.7;
            child.position.z = (Math.random() - 0.5) * tankBounds.depth * 0.7;
          }
          // Wobble
          child.position.x += Math.sin(time * 3 + i) * 0.002;
          child.position.z += Math.cos(time * 2 + i) * 0.002;
        }
      });
    }
  });

  return (
    <group>
      {/* Water surface plane */}
      <Plane
        ref={waterRef}
        args={[tankBounds.width, tankBounds.depth, 32, 32]}
        position={waterLineConfig.position}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial
          color={waterLineConfig.color}
          transparent
          opacity={0.5}
          roughness={0.1}
          metalness={0.3}
          side={THREE.DoubleSide}
        />
      </Plane>

      {/* Shimmer effect - light reflection */}
      <Plane
        args={[tankBounds.width * 0.6, tankBounds.depth * 0.6]}
        position={[waterLineConfig.position[0], waterLineConfig.position[1] + 0.02, waterLineConfig.position[2]]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.2}
          roughness={0}
          metalness={1}
          side={THREE.DoubleSide}
        />
      </Plane>

      {/* Bubbles */}
      <group ref={bubblesRef}>
        {bubbles.map((bubble) => (
          <Sphere
            key={bubble.id}
            args={[bubble.scale, 8, 8]}
            position={bubble.position}
          >
            <meshStandardMaterial
              color="#ffffff"
              transparent
              opacity={0.6}
              roughness={0}
              metalness={0.1}
            />
          </Sphere>
        ))}
      </group>

      {/* Ambient light for shimmer */}
      <pointLight
        position={[0, waterLineConfig.position[1] - 1, 0]}
        color={waterLineConfig.color}
        intensity={0.3}
        distance={5}
      />

      {/* Directional light for water shimmer */}
      <directionalLight
        position={[2, waterLineConfig.position[1] + 2, 2]}
        color="#ffffff"
        intensity={0.4}
        target-position={[0, 0, 0]}
      />
    </group>
  );
}
