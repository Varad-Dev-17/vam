import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { INFRA_HUBS, latLonToVector3 } from './NetworkNodes';

const CONNECTION_PAIRS = [
  [0, 2], // Ashburn -> London
  [0, 1], // Ashburn -> San Francisco
  [1, 4], // San Francisco -> Tokyo
  [2, 3], // London -> Frankfurt
  [3, 8], // Frankfurt -> Mumbai
  [8, 5], // Mumbai -> Singapore
  [5, 4], // Singapore -> Tokyo
  [5, 6], // Singapore -> Sydney
  [0, 7], // Ashburn -> Sao Paulo
  [2, 12], // London -> Stockholm
  [3, 13], // Frankfurt -> Cape Town
  [4, 10], // Tokyo -> Seoul
];

export function DataConnections({
  radius = 2.02,
  reducedMotion = false,
  isMobile = false,
}) {
  const pulsesRef = useRef([]);

  const arcs = useMemo(() => {
    const activePairs = isMobile ? CONNECTION_PAIRS.slice(0, 7) : CONNECTION_PAIRS;

    return activePairs.map(([startIdx, endIdx], idx) => {
      const startHub = INFRA_HUBS[startIdx];
      const endHub = INFRA_HUBS[endIdx];
      const startVec = latLonToVector3(startHub.lat, startHub.lon, radius);
      const endVec = latLonToVector3(endHub.lat, endHub.lon, radius);

      const distance = startVec.distanceTo(endVec);
      const midVec = startVec
        .clone()
        .add(endVec)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(radius + distance * 0.28);

      const curve = new THREE.QuadraticBezierCurve3(startVec, midVec, endVec);
      const points = curve.getPoints(40);
      const geometry = new THREE.BufferGeometry().setFromPoints(points);

      return {
        id: `${startHub.name}-${endHub.name}`,
        curve,
        geometry,
        speed: 0.24 + (idx % 4) * 0.06,
        offset: idx * 0.19,
      };
    });
  }, [radius, isMobile]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();

    arcs.forEach((arc, i) => {
      const pulseMesh = pulsesRef.current[i];
      if (!pulseMesh) return;
      const progress = (t * arc.speed + arc.offset) % 1;
      const pos = arc.curve.getPointAt(progress);
      pulseMesh.position.copy(pos);
    });
  });

  return (
    <group>
      {arcs.map((arc, i) => (
        <group key={arc.id}>
          <line geometry={arc.geometry}>
            <lineBasicMaterial
              color="#626B78"
              transparent
              opacity={0.42}
              depthWrite={false}
            />
          </line>
          {!reducedMotion && (
            <mesh
              ref={(el) => {
                pulsesRef.current[i] = el;
              }}
            >
              <sphereGeometry args={[0.024, 8, 8]} />
              <meshBasicMaterial color="#B8FF3D" />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

