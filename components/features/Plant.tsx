'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cylinder, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { plantData, animationConfig } from '@/data/mock';

export function Plant() {
  const groupRef = useRef<THREE.Group>(null);
  const stemRef = useRef<THREE.Group>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [swingAngle, setSwingAngle] = useState(0);
  const [swingVelocity, setSwingVelocity] = useState(0);
  const dragStartX = useRef(0);
  const currentAngle = useRef(0);
  const swayOffset = useRef(0);

  // Natural swaying animation
  useFrame((state) => {
    if (!groupRef.current || !stemRef.current) return;

    const time = state.clock.elapsedTime;

    // Base natural sway
    const naturalSway = Math.sin(time * 0.8) * 0.1 + Math.sin(time * 0.5) * 0.05;

    // Apply elastic swing physics when not dragging
    if (!isDragging) {
      // Spring physics
      const targetAngle = naturalSway + swayOffset.current;
      const springForce = (targetAngle - swingAngle) * animationConfig.plantElasticity;
      const damping = 0.95;

      setSwingVelocity((v) => (v + springForce) * damping);
      setSwingAngle((a) => a + swingVelocity);
    }

    // Apply rotation
    stemRef.current.rotation.z = swingAngle;
    stemRef.current.rotation.x = Math.sin(time * 0.3) * 0.05;

    // Animate individual leaves
    stemRef.current.children.forEach((child, i) => {
      if (child.name === 'leaf') {
        const leafSway = Math.sin(time * 1.5 + i * 0.5) * 0.15;
        child.rotation.z = leafSway + swingAngle * 0.5;
        child.rotation.y = Math.sin(time * 0.7 + i) * 0.2;
      }
    });
  });

  const handlePointerDown = useCallback((e: THREE.Event<PointerEvent>) => {
    e.stopPropagation();
    setIsDragging(true);
    dragStartX.current = e.point.x;
    currentAngle.current = swingAngle;
  }, [swingAngle]);

  const handlePointerMove = useCallback((e: THREE.Event<PointerEvent>) => {
    if (!isDragging) return;
    e.stopPropagation();

    const deltaX = e.point.x - dragStartX.current;
    const newAngle = Math.max(-1, Math.min(1, deltaX * 0.5));
    setSwingAngle(newAngle);
    currentAngle.current = newAngle;
  }, [isDragging]);

  const handlePointerUp = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);

    // Calculate release velocity for elastic swing
    const releaseVelocity = (currentAngle.current - swingAngle) * 2;
    setSwingVelocity(releaseVelocity);
  }, [isDragging, swingAngle]);

  // Global pointer up handler
  useEffect(() => {
    const handleGlobalPointerUp = () => {
      if (isDragging) {
        setIsDragging(false);
        const releaseVelocity = (currentAngle.current - swingAngle) * 2;
        setSwingVelocity(releaseVelocity);
      }
    };

    window.addEventListener('pointerup', handleGlobalPointerUp);
    return () => window.removeEventListener('pointerup', handleGlobalPointerUp);
  }, [isDragging, swingAngle]);

  const segments = plantData.segments;
  const segmentHeight = plantData.height / segments;

  return (
    <group ref={groupRef} position={plantData.position}>
      {/* Base/Roots */}
      <Sphere args={[0.25, 8, 6]} position={[0, -3.8, 0]} scale={[1, 0.5, 1]}>
        <meshStandardMaterial color="#4a7c59" roughness={1} />
      </Sphere>

      {/* Main stem with leaves */}
      <group ref={stemRef} position={[0, -3.5, 0]}>
        {/* Stem segments */}
        {Array.from({ length: segments }).map((_, i) => (
          <Cylinder
            key={`stem-${i}`}
            args={[
              0.06 - i * 0.005,
              0.08 - i * 0.005,
              segmentHeight,
              6,
            ]}
            position={[0, i * segmentHeight + segmentHeight / 2, 0]}
          >
            <meshStandardMaterial color="#4CD3A1" />
          </Cylinder>
        ))}

        {/* Leaves along the stem */}
        {Array.from({ length: segments * 2 }).map((_, i) => {
          const height = (i + 1) * (segmentHeight / 2);
          const side = i % 2 === 0 ? 1 : -1;
          const angle = (i * 0.8) * side;

          return (
            <group
              key={`leaf-${i}`}
              name="leaf"
              position={[0, height, 0]}
              rotation={[0, angle, side * 0.3]}
            >
              {/* Leaf blade */}
              <Cylinder
                args={[0.02, 0.15, 0.6, 5]}
                position={[side * 0.3, 0.2, 0]}
                rotation={[0, 0, side * -0.5]}
              >
                <meshStandardMaterial color={plantData.color} />
              </Cylinder>
              {/* Leaf vein */}
              <Cylinder
                args={[0.01, 0.01, 0.5, 4]}
                position={[side * 0.25, 0.18, 0]}
                rotation={[0, 0, side * -0.5]}
              >
                <meshStandardMaterial color="#3cb88f" />
              </Cylinder>
            </group>
          );
        })}

        {/* Top leaves cluster */}
        <group position={[0, plantData.height, 0]}>
          {Array.from({ length: 5 }).map((_, i) => {
            const angle = (i / 5) * Math.PI * 2;
            return (
              <group
                key={`top-leaf-${i}`}
                name="leaf"
                rotation={[0, angle, 0.4]}
              >
                <Cylinder
                  args={[0.02, 0.12, 0.5, 5]}
                  position={[0.25, 0.15, 0]}
                  rotation={[0, 0, -0.4]}
                >
                  <meshStandardMaterial color={plantData.color} />
                </Cylinder>
              </group>
            );
          })}
        </group>
      </group>

      {/* Invisible hit box for easier clicking/dragging */}
      <Box
        args={[1.5, plantData.height + 1, 1.5]}
        position={[0, -3.5 + plantData.height / 2, 0]}
        visible={false}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      />

      {/* Visual indicator when dragging */}
      {isDragging && (
        <pointLight
          position={[0, -2, 0.5]}
          color="#4CD3A1"
          intensity={0.5}
          distance={2}
        />
      )}
    </group>
  );
}

// Box component needed for hit detection
function Box({
  args,
  position,
  visible,
  onPointerDown,
  onPointerMove,
  onPointerUp,
}: {
  args: [number, number, number];
  position: [number, number, number];
  visible: boolean;
  onPointerDown: (e: THREE.Event<PointerEvent>) => void;
  onPointerMove: (e: THREE.Event<PointerEvent>) => void;
  onPointerUp: () => void;
}) {
  return (
    <mesh
      position={position}
      visible={visible}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      <boxGeometry args={args} />
      <meshBasicMaterial transparent opacity={0} />
    </mesh>
  );
}
