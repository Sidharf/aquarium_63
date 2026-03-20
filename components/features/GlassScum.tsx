'use client';

import { useRef, useMemo } from 'react';
import { Plane } from '@react-three/drei';
import * as THREE from 'three';
import { tankBounds } from '@/data/mock';

interface GlassScumProps {
  scumLevel: number; // 0-100
}

export function GlassScum({ scumLevel }: GlassScumProps) {
  // Generate organic-looking scum patches
  const scumPatches = useMemo(() => {
    return Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * tankBounds.width * 0.9,
      y: (Math.random() - 0.5) * tankBounds.height * 0.8,
      size: 0.3 + Math.random() * 0.8,
      opacity: 0.3 + Math.random() * 0.4,
    }));
  }, []);

  // Normalize scum level 0-100 to opacity 0-0.8
  const normalizedOpacity = Math.min(scumLevel / 100, 0.85);

  if (normalizedOpacity < 0.05) return null;

  return (
    <group>
      {/* Front glass scum */}
      {scumPatches.map((patch) => (
        <Plane
          key={`front-${patch.id}`}
          args={[patch.size, patch.size]}
          position={[patch.x, patch.y, tankBounds.depth / 2 + 0.01]}
        >
          <meshStandardMaterial
            color="#4a6741"
            transparent
            opacity={patch.opacity * normalizedOpacity}
            roughness={1}
            alphaMap={createNoiseTexture()}
          />
        </Plane>
      ))}

      {/* Back glass scum */}
      {scumPatches.map((patch) => (
        <Plane
          key={`back-${patch.id}`}
          args={[patch.size, patch.size]}
          position={[patch.x, patch.y, -tankBounds.depth / 2 - 0.01]}
          rotation={[0, Math.PI, 0]}
        >
          <meshStandardMaterial
            color="#4a6741"
            transparent
            opacity={patch.opacity * normalizedOpacity * 0.7}
            roughness={1}
          />
        </Plane>
      ))}

      {/* Side glass scum - Left */}
      {scumPatches.slice(0, 20).map((patch) => (
        <Plane
          key={`left-${patch.id}`}
          args={[patch.size, patch.size]}
          position={[-tankBounds.width / 2 - 0.01, patch.y, patch.x * 0.5]}
          rotation={[0, -Math.PI / 2, 0]}
        >
          <meshStandardMaterial
            color="#4a6741"
            transparent
            opacity={patch.opacity * normalizedOpacity * 0.8}
            roughness={1}
          />
        </Plane>
      ))}

      {/* Side glass scum - Right */}
      {scumPatches.slice(0, 20).map((patch) => (
        <Plane
          key={`right-${patch.id}`}
          args={[patch.size, patch.size]}
          position={[tankBounds.width / 2 + 0.01, patch.y, patch.x * 0.5]}
          rotation={[0, Math.PI / 2, 0]}
        >
          <meshStandardMaterial
            color="#4a6741"
            transparent
            opacity={patch.opacity * normalizedOpacity * 0.8}
            roughness={1}
          />
        </Plane>
      ))}
    </group>
  );
}

// Helper function to create a noise texture for organic scum look
function createNoiseTexture(): THREE.Texture {
  const size = 64;
  const data = new Uint8Array(size * size * 4);

  for (let i = 0; i < size * size; i++) {
    const value = Math.random() * 255;
    data[i * 4] = value;
    data[i * 4 + 1] = value;
    data[i * 4 + 2] = value;
    data[i * 4 + 3] = 255;
  }

  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  texture.needsUpdate = true;
  return texture;
}
