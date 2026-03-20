'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Box } from '@react-three/drei';
import * as THREE from 'three';
import { clownFishData } from '@/data/mock';

export function OrangeFish() {
  const groupRef = useRef<THREE.Group>(null);
  const velocity = useRef(new THREE.Vector3(
    (Math.random() - 0.5) * 0.02,
    (Math.random() - 0.5) * 0.01,
    (Math.random() - 0.5) * 0.02
  ));
  const position = useRef(new THREE.Vector3(...clownFishData.position));
  const targetPosition = useRef(new THREE.Vector3(
    2 + Math.random() * 1.5,
    -2 + (Math.random() - 0.5) * 1,
    1 + Math.random() * 1.5
  ));
  const timeSinceLastTarget = useRef(0);

  // Fish body geometry with stripes
  const bodyColor = clownFishData.color; // Orange
  const stripeColor = '#FFFFFF'; // White stripes

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const now = state.clock.elapsedTime;
    timeSinceLastTarget.current += delta;

    // Change target periodically for random swimming
    if (timeSinceLastTarget.current > 3 + Math.random() * 2) {
      targetPosition.current.set(
        1.5 + Math.random() * 2, // Stay in bottom right region (positive x, z)
        -2.5 + Math.random() * 1.5, // Near bottom
        0.5 + Math.random() * 2
      );
      timeSinceLastTarget.current = 0;
    }

    // Move towards target
    const direction = new THREE.Vector3().subVectors(targetPosition.current, position.current);
    const distance = direction.length();

    if (distance > 0.1) {
      direction.normalize();
      velocity.current.lerp(direction.multiplyScalar(clownFishData.speed), 0.02);
    }

    // Update position
    position.current.add(velocity.current);

    // Boundary constraints (keep in tank)
    position.current.x = THREE.MathUtils.clamp(position.current.x, -3.5, 3.5);
    position.current.y = THREE.MathUtils.clamp(position.current.y, -3.5, 2);
    position.current.z = THREE.MathUtils.clamp(position.current.z, -2.5, 2.5);

    // Apply position
    groupRef.current.position.copy(position.current);

    // Rotate to face movement direction
    if (velocity.current.length() > 0.001) {
      const lookTarget = position.current.clone().add(velocity.current);
      groupRef.current.lookAt(lookTarget);
    }

    // Fin animation
    const finWiggle = Math.sin(now * 15) * 0.2;
    const tailWiggle = Math.sin(now * 10) * 0.3;

    // Animate fins
    const leftFin = groupRef.current.children.find(child => child.name === 'leftFin');
    const rightFin = groupRef.current.children.find(child => child.name === 'rightFin');
    const tail = groupRef.current.children.find(child => child.name === 'tail');

    if (leftFin) leftFin.rotation.z = -0.3 + finWiggle;
    if (rightFin) rightFin.rotation.z = 0.3 - finWiggle;
    if (tail) tail.rotation.y = tailWiggle;
  });

  const scale = clownFishData.scale;

  return (
    <group ref={groupRef} scale={[scale, scale, scale]}>
      {/* Main body - orange with egg shape */}
      <Sphere args={[0.5, 16, 16]} scale={[1.6, 1, 1]}>
        <meshStandardMaterial
          color={bodyColor}
          roughness={0.4}
          metalness={0.1}
        />
      </Sphere>

      {/* White stripes */}
      <Box args={[0.15, 0.9, 0.85]} position={[-0.3, 0, 0]}>
        <meshStandardMaterial color={stripeColor} />
      </Box>
      <Box args={[0.15, 0.95, 0.9]} position={[0.15, 0, 0]}>
        <meshStandardMaterial color={stripeColor} />
      </Box>
      <Box args={[0.12, 0.85, 0.8]} position={[0.5, 0, 0]}>
        <meshStandardMaterial color={stripeColor} />
      </Box>

      {/* Black outlines on stripes (thin boxes) */}
      <Box args={[0.16, 0.92, 0.87]} position={[-0.3, 0, 0]}>
        <meshStandardMaterial color="#000" transparent opacity={0.3} />
      </Box>

      {/* Eyes */}
      <group position={[0.4, 0.15, 0.25]}>
        <Sphere args={[0.12, 8, 8]}>
          <meshStandardMaterial color="#fff" />
        </Sphere>
        <Sphere args={[0.06, 8, 8]} position={[0.06, 0, 0.08]}>
          <meshStandardMaterial color="#000" />
        </Sphere>
      </group>
      <group position={[0.4, 0.15, -0.25]}>
        <Sphere args={[0.12, 8, 8]}>
          <meshStandardMaterial color="#fff" />
        </Sphere>
        <Sphere args={[0.06, 8, 8]} position={[0.06, 0, -0.08]}>
          <meshStandardMaterial color="#000" />
        </Sphere>
      </group>

      {/* Side fins (pectoral) */}
      <Box
        name="leftFin"
        args={[0.25, 0.4, 0.05]}
        position={[-0.1, -0.2, 0.4]}
        rotation={[0, 0, -0.3]}
      >
        <meshStandardMaterial color={bodyColor} transparent opacity={0.9} />
      </Box>
      <Box
        name="rightFin"
        args={[0.25, 0.4, 0.05]}
        position={[-0.1, -0.2, -0.4]}
        rotation={[0, 0, 0.3]}
      >
        <meshStandardMaterial color={bodyColor} transparent opacity={0.9} />
      </Box>

      {/* Tail fin */}
      <Box
        name="tail"
        args={[0.4, 0.6, 0.08]}
        position={[-0.9, 0, 0]}
        rotation={[0, 0, 0]}
      >
        <meshStandardMaterial color={bodyColor} />
      </Box>

      {/* Dorsal fin (top) */}
      <Box
        args={[0.4, 0.05, 0.3]}
        position={[-0.1, 0.5, 0]}
      >
        <meshStandardMaterial color={bodyColor} />
      </Box>

      {/* Pelvic fins (bottom) */}
      <Box
        args={[0.2, 0.3, 0.05]}
        position={[-0.1, -0.4, 0.15]}
        rotation={[0, 0, 0.5]}
      >
        <meshStandardMaterial color={bodyColor} transparent opacity={0.8} />
      </Box>
      <Box
        args={[0.2, 0.3, 0.05]}
        position={[-0.1, -0.4, -0.15]}
        rotation={[0, 0, -0.5]}
      >
        <meshStandardMaterial color={bodyColor} transparent opacity={0.8} />
      </Box>
    </group>
  );
}
