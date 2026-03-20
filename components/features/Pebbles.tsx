'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Box, Cylinder } from '@react-three/drei';
import * as THREE from 'three';
import { pebblesData, tankBounds } from '@/data/mock';

export function Pebbles() {
  const groupRef = useRef<THREE.Group>(null);

  // Randomize pebble shapes
  const pebbleShapes = useMemo(() => {
    return pebblesData.map((pebble) => {
      const shapeType = Math.floor(Math.random() * 3); // 0: sphere, 1: box, 2: cylinder
      const rotation: [number, number, number] = [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI,
      ];
      return { ...pebble, shapeType, rotation };
    });
  }, []);

  // Subtle movement to simulate water current effect
  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;

    groupRef.current.children.forEach((child, i) => {
      if (child) {
        // Very subtle vibration to simulate water movement
        child.position.y += Math.sin(time * 0.5 + i) * 0.0002;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {pebbleShapes.map((pebble) => {
        const material = (
          <meshStandardMaterial
            color={pebble.color}
            roughness={0.8}
            metalness={0.1}
          />
        );

        // Add slight random variation to scale
        const scaleVariation = 0.9 + Math.random() * 0.2;
        const finalScale = pebble.scale * scaleVariation;

        switch (pebble.shapeType) {
          case 0: // Sphere
            return (
              <Sphere key={pebble.id} position={pebble.position} rotation={pebble.rotation} args={[finalScale, 8, 6]} scale={[1.2, 0.7, 1]}>
                {material}
              </Sphere>
            );
          case 1: // Box
            return (
              <Box key={pebble.id} position={pebble.position} rotation={pebble.rotation} args={[finalScale * 1.5, finalScale * 0.8, finalScale]}>
                {material}
              </Box>
            );
          case 2: // Cylinder (flat stone)
            return (
              <Cylinder key={pebble.id} position={pebble.position} rotation={pebble.rotation} args={[finalScale, finalScale * 0.9, finalScale * 0.4, 7]}>
                {material}
              </Cylinder>
            );
          default:
            return null;
        }
      })}

      {/* Additional scattered small pebbles */}
      {Array.from({ length: 15 }, (_, i) => {
        const x = (Math.random() - 0.5) * tankBounds.width * 0.9;
        const z = (Math.random() - 0.5) * tankBounds.depth * 0.9;
        const scale = 0.08 + Math.random() * 0.12;
        const color = Math.random() > 0.5 ? '#D4A574' : '#C4956A';

        return (
          <Sphere
            key={`extra-${i}`}
            args={[scale, 6, 5]}
            position={[x, -3.9, z]}
            rotation={[Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]}
            scale={[1.3, 0.6, 1.1]}
          >
            <meshStandardMaterial color={color} roughness={0.9} />
          </Sphere>
        );
      })}
    </group>
  );
}
