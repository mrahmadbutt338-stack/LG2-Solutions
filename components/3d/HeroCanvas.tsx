'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function PlexusNetwork() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const groupRef = useRef<THREE.Group>(null);
  
  const particleCount = 200;
  const maxDistance = 3.5;
  
  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const vel = [];
    
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;     // x spread
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20; // y spread
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15 - 5; // z depth
      
      vel.push(new THREE.Vector3(
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02
      ));
    }
    
    return { positions: pos, velocities: vel };
  }, []);

  const { pointer } = useThree();

  useFrame((state) => {
    if (pointsRef.current && linesRef.current && groupRef.current) {
      // Smooth parallax effect based on mouse movement
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, pointer.y * 0.05, 0.02);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.05, 0.02);

      const positionsArray = pointsRef.current.geometry.attributes.position.array as Float32Array;
      const linePositions = [];
      
      for (let i = 0; i < particleCount; i++) {
        // Move particles
        positionsArray[i * 3] += velocities[i].x;
        positionsArray[i * 3 + 1] += velocities[i].y;
        positionsArray[i * 3 + 2] += velocities[i].z;
        
        // Bounce off invisible boundaries
        if (Math.abs(positionsArray[i * 3]) > 15) velocities[i].x *= -1;
        if (Math.abs(positionsArray[i * 3 + 1]) > 10) velocities[i].y *= -1;
        if (positionsArray[i * 3 + 2] > 5 || positionsArray[i * 3 + 2] < -15) velocities[i].z *= -1;

        // Connect nearby points
        for (let j = i + 1; j < particleCount; j++) {
          const dx = positionsArray[i * 3] - positionsArray[j * 3];
          const dy = positionsArray[i * 3 + 1] - positionsArray[j * 3 + 1];
          const dz = positionsArray[i * 3 + 2] - positionsArray[j * 3 + 2];
          const distSq = dx * dx + dy * dy + dz * dz;
          
          if (distSq < maxDistance * maxDistance) {
            linePositions.push(
              positionsArray[i * 3], positionsArray[i * 3 + 1], positionsArray[i * 3 + 2],
              positionsArray[j * 3], positionsArray[j * 3 + 1], positionsArray[j * 3 + 2]
            );
          }
        }
      }
      
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      linesRef.current.geometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={particleCount} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.6} blending={THREE.AdditiveBlending} />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial color="#d4af37" transparent opacity={0.25} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}

function CyberGlobe() {
  const globeRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      globeRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.x = state.clock.elapsedTime * 0.1;
      ringsRef.current.rotation.y = state.clock.elapsedTime * -0.05;
    }
  });

  return (
    <group position={[5, 0, -10]}>
      <group ref={globeRef}>
        {/* Globe Wireframe */}
        <mesh>
          <icosahedronGeometry args={[5, 2]} />
          <meshBasicMaterial color="#d4af37" wireframe transparent opacity={0.15} blending={THREE.AdditiveBlending} />
        </mesh>
        {/* Inner Core */}
        <mesh>
          <sphereGeometry args={[4.8, 32, 32]} />
          <meshBasicMaterial color="#0a0a0a" />
        </mesh>
      </group>
      
      {/* Orbital Data Rings */}
      <group ref={ringsRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[6.5, 0.02, 16, 100]} />
          <meshBasicMaterial color="#ffd700" transparent opacity={0.3} blending={THREE.AdditiveBlending} />
        </mesh>
        <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[7, 0.01, 16, 100]} />
          <meshBasicMaterial color="#d4af37" transparent opacity={0.2} blending={THREE.AdditiveBlending} />
        </mesh>
      </group>
    </group>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 60 }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.5} />
      <PlexusNetwork />
      <CyberGlobe />
    </Canvas>
  );
}
