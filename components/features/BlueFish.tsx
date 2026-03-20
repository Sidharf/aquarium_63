'use client';

import { useRef, useState, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Box } from '@react-three/drei';
import * as THREE from 'three';
import { blueFishData, animationConfig } from '@/data/mock';

export function BlueFish() {
  const groupRef = useRef<THREE.Group>(null);
  const [isWriggling, setIsWriggling] = useState(false);
  const [eyesWide, setEyesWide] = useState(false);
  const wriggleEndTime = useRef(0);
  
  const velocity = useRef(new THREE.Vector3(
    (Math.random() - 0.5) * 0.015,
    (Math.random() - 0.5) * 0.008,
    (Math.random() - 0.5) * 0.015
  ));
  const position = useRef(new THREE.Vector3(...blueFishData.position));
  const targetPosition = useRef(new THREE.Vector3(
    (Math.random() - 0.5) * 2,
    (Math.random() - 0.5) * 1,
    (Math.random() - 0.5) * 2
  ));
  const timeSinceLastTarget = useRef(0);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const now = state.clock.elapsedTime;
    timeSinceLastTarget.current += delta;

    // End wriggling after duration
    if (isWriggling && now > wriggleEndTime.current) {
      setIsWriggling(false);
      setEyesWide(false);
    }

    // Change target periodically for random swimming
    if (timeSinceLastTarget.current > 4 + Math.random() * 3) {
      targetPosition.current.set(
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 3
      );
      timeSinceLastTarget.current = 0;
    }

    // Move towards target (slower when not wriggling)
    const direction = new THREE.Vector3().subVectors(targetPosition.current, position.current);
    const distance = direction.length();

    let speed = blueFishData.speed;
    if (isWriggling) {
      speed *= 4; // Fast when wriggling
    }

    if (distance > 0.1) {
      direction.normalize();
      velocity.current.lerp(direction.multiplyScalar(speed), isWriggling ? 0.1 : 0.015);
    }

    // Update position
    position.current.add(velocity.current);

    // Boundary constraints
    position.current.x = THREE.MathUtils.clamp(position.current.x, -3.5, 3.5);
    position.current.y = THREE.MathUtils.clamp(position.current.y, -3, 2.5);
    position.current.z = THREE.MathUtils.clamp(position.current.z, -2.5, 2.5);

    // Apply position
    groupRef.current.position.copy(position.current);

    // Rotate to face movement direction
    if (velocity.current.length() > 0.001) {
      const lookTarget = position.current.clone().add(velocity.current);
      groupRef.current.lookAt(lookTarget);
    }

    // Animation
    const finWiggle = Math.sin(now * (isWriggling ? 30 : 8)) * (isWriggling ? 0.4 : 0.15);
    const tailWiggle = Math.sin(now * (isWriggling ? 25 : 5)) * (isWriggling ? 0.5 : 0.2);
    const bodyWiggle = isWriggling ? Math.sin(now * 40) * 0.15 : 0;

    // Apply body wriggle
    groupRef.current.rotation.z = bodyWiggle;

    // Animate fins
    const leftFin = groupRef.current.children.find(child => child.name === 'leftFin');
    const rightFin = groupRef.current.children.find(child => child.name === 'rightFin');
    const tail = groupRef.current.children.find(child => child.name === 'tail');

    if (leftFin) leftFin.rotation.z = -0.3 + finWiggle;
    if (rightFin) rightFin.rotation.z = 0.3 - finWiggle;
    if (tail) tail.rotation.y = tailWiggle;
  });

  const handleClick = useCallback(() => {
    setIsWriggling(true);
    setEyesWide(true);
    wriggleEndTime.current = Date.now() / 1000 + animationConfig.fishWriggleDuration / 1000;
  }, []);

  const scale = blueFishData.scale;
  const bodyColor = blueFishData.color; // Dark blue
  const finColor = (blueFishData as typeof blueFishData & { finColor: string }).finColor; // Yellow

  return (
    <group
      ref={groupRef}
      scale={[scale, scale, scale]}
      onClick={handleClick}
    >
      {/* Main body - dark blue */}
      <Sphere args={[0.55, 16, 16]} scale={[1.5, 1, 1]}>
        <meshStandardMaterial
          color={bodyColor}
          roughness={0.3}
          metalness={0.2}
        />
      </Sphere>

      {/* Eyes */}
      <group position={[0.5, 0.12, 0.22]}>
        <Sphere args={[eyesWide ? 0.14 : 0.1, 8, 8]}>
          <meshStandardMaterial color="#fff" />
        </Sphere>
        <Sphere args={[eyesWide ? 0.08 : 0.05, 8, 8]} position={[0.08, 0, 0.06]}>
          <meshStandardMaterial color="#000" />
        </Sphere>
      </group>
      <group position={[0.5, 0.12, -0.22]}>
        <Sphere args={[eyesWide ? 0.14 : 0.1, 8, 8]}>
          <meshStandardMaterial color="#fff" />
        </Sphere>
        <Sphere args={[eyesWide ? 0.08 : 0.05, 8, 8]} position={[0.08, 0, -0.06]}>
          <meshStandardMaterial color="#000" />
        </Sphere>
      </group>

      {/* Side fins - yellow */}
      <Box
        name="leftFin"
        args={[0.3, 0.35, 0.05]}
        position={[-0.05, -0.15, 0.5]}
        rotation={[0, 0, -0.4]}
      >
        <meshStandardMaterial color={finColor} />
      </Box>
      <Box
        name="rightFin"
        args={[0.3, 0.35, 0.05]}
        position={[-0.05, -0.15, -0.5]}
        rotation={[0, 0, 0.4]}
      >
        <meshStandardMaterial color={finColor} />
      </Box>

      {/* Tail fin - yellow */}
      <Box
        name="tail"
        args={[0.35, 0.5, 0.08]}
        position={[-0.85, 0, 0]}
      >
        <meshStandardMaterial color={finColor} />
      </Box>

      {/* Dorsal fin (top) - yellow */}
      <Box
        args={[0.35, 0.06, 0.25]}
        position={[-0.1, 0.55, 0]}
      >
        <meshStandardMaterial color={finColor} />
      </Box>

      {/* Click hint glow when wriggling */}
      {isWriggling && (
        <pointLight
          position={[0, 0, 0]}
          color="#FFD700"
          intensity={0.8}
          distance={3}
        />
      )}
    </group>
  );
}
