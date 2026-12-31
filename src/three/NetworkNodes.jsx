import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Convert lat/lon degrees to 3D position on sphere of radius R
export function latLonToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

// Major global infrastructure hub coordinates
export const INFRA_HUBS = [
  { name: 'Ashburn', lat: 39.04, lon: -77.48, primary: true },
  { name: 'San Francisco', lat: 37.77, lon: -122.41, primary: true },
  { name: 'London', lat: 51.5, lon: -0.12, primary: true },
  { name: 'Frankfurt', lat: 50.11, lon: 8.68, primary: true },
  { name: 'Tokyo', lat: 35.67, lon: 139.65, primary: true },
  { name: 'Singapore', lat: 1.35, lon: 103.81, primary: true },
  { name: 'Sydney', lat: -33.86, lon: 151.2, primary: false },
  { name: 'Sao Paulo', lat: -23.55, lon: -46.63, primary: false },
  { name: 'Mumbai', lat: 19.07, lon: 72.87, primary: false },
  { name: 'Dublin', lat: 53.34, lon: -6.26, primary: false },
  { name: 'Seoul', lat: 37.56, lon: 126.97, primary: false },
  { name: 'Toronto', lat: 43.65, lon: -79.38, primary: false },
  { name: 'Stockholm', lat: 59.32, lon: 18.06, primary: false },
  { name: 'Cape Town', lat: -33.92, lon: 18.42, primary: false },
];

export function NetworkNodes({ radius = 2.02, reducedMotion = false }) {
  const pulseRef = useRef([]);

  const nodes = useMemo(() => {
    return INFRA_HUBS.map((hub, idx) => ({
      ...hub,
      position: latLonToVector3(hub.lat, hub.lon, radius),
      phase: idx * 0.7,
    }));
  }, [radius]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    pulseRef.current.forEach((mesh, i) => {
      if (!mesh) return;
      const scale = 1 + Math.sin(t * 2.2 + nodes[i].phase) * 0.35;
      mesh.scale.setScalar(scale);
    });
  });

  return (
    <group>
      {nodes.map((node, i) => (
        <group key={node.name} position={node.position}>
          {/* Core node */}
          <mesh>
            <sphereGeometry args={[node.primary ? 0.032 : 0.022, 10, 10]} />
            <meshBasicMaterial
              color={node.primary ? '#B8FF3D' : '#F5F7FA'}
            />
          </mesh>
          {/* Subtle halo pulse on primary hubs */}
          {node.primary && (
            <mesh
              ref={(el) => {
                pulseRef.current[i] = el;
              }}
            >
              <sphereGeometry args={[0.058, 10, 10]} />
              <meshBasicMaterial
                color="#B8FF3D"
                transparent
                opacity={0.22}
                depthWrite={false}
              />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

