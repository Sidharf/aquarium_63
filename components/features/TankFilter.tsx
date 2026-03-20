'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Cylinder, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { filterData, animationConfig } from '@/data/mock';

interface TankFilterProps {
  onScumChange?: (scumLevel: number) => void;
}

export function TankFilter({ onScumChange }: TankFilterProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [isOn, setIsOn] = useState(filterData.isOn);
  const [scumLevel, setScumLevel] = useState(0);
  const lastToggleTime = useRef(Date.now());
  const switchRef = useRef<THREE.Mesh>(null);

  // Handle scum accumulation
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const timeSinceToggle = now - lastToggleTime.current;
      
      if (!isOn) {
        // Scum accumulates over 10 seconds
        const progress = Math.min(timeSinceToggle / animationConfig.filterScumAccumulationTime, 1);
        setScumLevel(progress * 100);
      } else {
        // Scum reduces when filter is on
        const progress = Math.max(0, 1 - (timeSinceToggle / animationConfig.filterScumAccumulationTime));
        setScumLevel(progress * 100);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isOn]);

  // Notify parent of scum changes
  useEffect(() => {
    onScumChange?.(scumLevel);
  }, [scumLevel, onScumChange]);

  // Animation for filter
  useFrame((state) => {
    if (groupRef.current && isOn) {
      // Subtle vibration when filter is on
      groupRef.current.position.y = filterData.position[1] + Math.sin(state.clock.elapsedTime * 20) * 0.01;
    }
  });

  const handleClick = useCallback(() => {
    setIsOn(!isOn);
    lastToggleTime.current = Date.now();
  }, [isOn]);

  return (
    <group
      ref={groupRef}
      position={filterData.position}
      onClick={handleClick}
    >
      {/* Main filter cylinder (submerged part) */}
      <Cylinder
        args={[0.4, 0.5, 2, 16]}
        position={[0, -1, 0]}
      >
        <meshStandardMaterial
          color="#8B6DFF"
          metalness={0.8}
          roughness={0.3}
        />
      </Cylinder>

      {/* Filter intake holes */}
      {[0, Math.PI / 2, Math.PI, -Math.PI / 2].map((angle, i) => (
        <Cylinder
          key={i}
          args={[0.08, 0.08, 0.3, 8]}
          position={[Math.sin(angle) * 0.35, -1.2, Math.cos(angle) * 0.35]}
          rotation={[0, 0, angle]}
        >
          <meshStandardMaterial color="#333" />
        </Cylinder>
      ))}

      {/* Filter top housing (above water) */}
      <Box args={[0.8, 0.6, 0.8]} position={[0, 0.5, 0]}>
        <meshStandardMaterial
          color="#6B5BCD"
          metalness={0.6}
          roughness={0.4}
        />
      </Box>

      {/* Power switch */}
      <group ref={switchRef} position={[0, 0.5, 0.45]}>
        <Box
          args={[0.3, 0.2, 0.1]}
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
        >
          <meshStandardMaterial
            color={isOn ? '#4CD3A1' : '#FF6B6B'}
            emissive={isOn ? '#2a8a5e' : '#8b0000'}
            emissiveIntensity={0.3}
          />
        </Box>
        {/* Switch indicator light */}
        <Sphere args={[0.05]} position={[0, 0, 0.08]}>
          <meshStandardMaterial
            color={isOn ? '#4CD3A1' : '#FF6B6B'}
            emissive={isOn ? '#4CD3A1' : '#FF6B6B'}
            emissiveIntensity={0.8}
          />
        </Sphere>
      </group>

      {/* Power cord */}
      <Cylinder
        args={[0.03, 0.03, 3, 8]}
        position={[0.4, -1, 0]}
        rotation={[0, 0, -Math.PI / 6]}
      >
        <meshStandardMaterial color="#222" />
      </Cylinder>

      {/* Label */}
      <group position={[0, 0.9, 0]}>
        <Box args={[0.6, 0.25, 0.05]}>
          <meshStandardMaterial color="#333" />
        </Box>
      </group>

      {/* Filter status indicator */}
      <pointLight
        position={[0, 0.5, 0.5]}
        color={isOn ? '#4CD3A1' : '#FF6B6B'}
        intensity={0.5}
        distance={2}
      />
    </group>
  );
}
