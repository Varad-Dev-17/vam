import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { NetworkNodes } from './NetworkNodes';
import { DataConnections } from './DataConnections';

export function Globe({ reducedMotion = false, isMobile = false }) {
  const groupRef = useRef();
  const orbitRef1 = useRef();
  const orbitRef2 = useRef();

  // Procedural dotted sphere surface for technical geographic density
  const surfaceDotsGeometry = useMemo(() => {
    const count = isMobile ? 900 : 1800;
    const positions = new Float32Array(count * 3);
    const radius = 2.005;

    // Fibonacci sphere distribution with deterministic pseudo-continental masking
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    let validCount = 0;

    for (let i = 0; i < count * 2 && validCount < count; i++) {
      const t = i / (count * 2);
      const inclination = Math.acos(1 - 2 * t);
      const azimuth = (2 * Math.PI * i) / goldenRatio;

      // Subtle deterministic wave to cluster points like landmasses
      const cluster =
        Math.sin(inclination * 3.1) * Math.cos(azimuth * 2.3) +
        Math.sin(inclination * 5.7 + azimuth * 1.9) * 0.45;

      if (cluster > -0.15) {
        const x = radius * Math.sin(inclination) * Math.cos(azimuth);
        const y = radius * Math.cos(inclination);
        const z = radius * Math.sin(inclination) * Math.sin(azimuth);

        positions[validCount * 3] = x;
        positions[validCount * 3 + 1] = y;
        positions[validCount * 3 + 2] = z;
        validCount++;
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute(
      'position',
      new THREE.BufferAttribute(positions.slice(0, validCount * 3), 3)
    );
    return geom;
  }, [isMobile]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.065;
    }
    if (orbitRef1.current) {
      orbitRef1.current.rotation.z += delta * 0.04;
    }
    if (orbitRef2.current) {
      orbitRef2.current.rotation.z -= delta * 0.03;
    }
  });

  return (
    <group rotation={[0.18, -0.4, 0.08]}>
      {/* Main rotating globe assembly */}
      <group ref={groupRef}>
        {/* Dark slate-graphite core */}
        <mesh>
          <sphereGeometry args={[1.98, isMobile ? 36 : 56, isMobile ? 36 : 56]} />
          <meshStandardMaterial
            color="#1B2029"
            roughness={0.82}
            metalness={0.18}
          />
        </mesh>

        {/* Fine neutral-grey wireframe grid */}
        <mesh>
          <sphereGeometry args={[2.0, isMobile ? 20 : 28, isMobile ? 20 : 28]} />
          <meshBasicMaterial
            color="#323B4A"
            wireframe
            transparent
            opacity={0.48}
          />
        </mesh>

        {/* Procedural surface dots */}
        <points geometry={surfaceDotsGeometry}>
          <pointsMaterial
            color="#848E9E"
            size={isMobile ? 0.024 : 0.02}
            sizeAttenuation
            transparent
            opacity={0.8}
            depthWrite={false}
          />
        </points>

        {/* Infrastructure hubs and curved data connections */}
        <NetworkNodes radius={2.02} reducedMotion={reducedMotion} />
        <DataConnections
          radius={2.02}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </group>

      {/* Thin orbital paths */}
      <mesh ref={orbitRef1} rotation={[Math.PI / 2.4, 0.25, 0]}>
        <torusGeometry args={[2.42, 0.004, 8, 128]} />
        <meshBasicMaterial
          color="#242A32"
          transparent
          opacity={0.7}
        />
      </mesh>

      <mesh ref={orbitRef2} rotation={[-Math.PI / 3.1, -0.35, 0]}>
        <torusGeometry args={[2.68, 0.003, 8, 128]} />
        <meshBasicMaterial
          color="#B8FF3D"
          transparent
          opacity={0.18}
        />
      </mesh>
    </group>
  );
}

