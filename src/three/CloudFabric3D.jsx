import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticFallback() {
  return (
    <div
      className="flex h-full w-full items-center justify-center"
      aria-label="Multi-cloud infrastructure constellation"
    >
      <svg
        viewBox="0 0 360 360"
        className="h-full max-h-[420px] w-full max-w-[420px]"
        fill="none"
      >
        <circle cx="180" cy="180" r="115" stroke="#2E3643" strokeWidth="1.2" />
        <circle cx="180" cy="180" r="16" fill="#ADFF2F" />
        <circle cx="180" cy="65" r="7" fill="#ADFF2F" />
        <circle cx="280" cy="122" r="7" fill="#F2F5F1" />
        <circle cx="280" cy="238" r="7" fill="#ADFF2F" />
        <circle cx="180" cy="295" r="7" fill="#F2F5F1" />
        <circle cx="80" cy="238" r="7" fill="#ADFF2F" />
        <circle cx="80" cy="122" r="7" fill="#F2F5F1" />
      </svg>
    </div>
  );
}

const CLOUD_NODES = [
  {
    id: 'aws',
    label: 'AWS',
    detail: 'EKS, EC2, RDS & Multi-Account Landing Zones',
    pos: [2.15, 0.35, 0.0],
    accent: true,
  },
  {
    id: 'azure',
    label: 'Azure',
    detail: 'AKS, Azure VNet, Entra ID & Enterprise Governance',
    pos: [1.08, -0.35, 1.86],
    accent: false,
  },
  {
    id: 'gcp',
    label: 'Google Cloud',
    detail: 'GKE, Cloud SQL, BigQuery & Global Load Balancing',
    pos: [-1.08, 0.35, 1.86],
    accent: true,
  },
  {
    id: 'k8s',
    label: 'Kubernetes',
    detail: 'Production Cluster Ops, GitOps & Auto-Scaling',
    pos: [-2.15, -0.35, 0.0],
    accent: false,
  },
  {
    id: 'terraform',
    label: 'Terraform',
    detail: 'Repeatable Infrastructure as Code & Drift Control',
    pos: [-1.08, 0.35, -1.86],
    accent: true,
  },
  {
    id: 'cloudflare',
    label: 'Cloudflare',
    detail: 'Global Anycast Edge, WAF & DDoS Mitigation',
    pos: [1.08, -0.35, -1.86],
    accent: false,
  },
];

function CameraRig({ reducedMotion }) {
  const { camera } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const target = useRef(new THREE.Vector3(0, 1.95, 4.35));

  useEffect(() => {
    const onMove = (e) => {
      if (reducedMotion) return;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion]);

  useFrame((_, delta) => {
    const mx = reducedMotion ? 0 : pointer.current.x * 0.38;
    const my = reducedMotion ? 0 : pointer.current.y * 0.22;
    target.current.set(mx, 1.95 + my, 4.35);
    camera.position.lerp(target.current, 1 - Math.exp(-3.5 * Math.min(delta, 0.05)));
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function ConstellationScene({ reducedMotion, selectedId, onSelect }) {
  const outerGroupRef = useRef();
  const coreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const packetsRef = useRef([]);
  const nodeRefs = useRef([]);

  const routes = useMemo(() => {
    const origin = new THREE.Vector3(0, 0, 0);
    return CLOUD_NODES.map((node, idx) => {
      const end = new THREE.Vector3(...node.pos);
      const mid = origin
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .add(new THREE.Vector3(0, idx % 2 === 0 ? 0.32 : -0.32, 0.25));
      const curve = new THREE.QuadraticBezierCurve3(origin, mid, end);
      const points = curve.getPoints(32);
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      return {
        ...node,
        curve,
        geometry,
        speed: 0.78 + (idx % 3) * 0.18,
        offset: idx * 0.17,
      };
    });
  }, []);

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    if (outerGroupRef.current) {
      outerGroupRef.current.rotation.y += dt * 0.65;
      outerGroupRef.current.rotation.x = Math.sin(t * 0.75) * 0.06;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 1.1;
      coreRef.current.rotation.z += dt * 0.65;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.75;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.6;
    }

    routes.forEach((route, i) => {
      const packet = packetsRef.current[i];
      if (packet) {
        const progress = (t * route.speed + route.offset) % 1;
        packet.position.copy(route.curve.getPointAt(progress));
      }
      const nodeMesh = nodeRefs.current[i];
      if (nodeMesh) {
        nodeMesh.rotation.y += dt * 1.4;
        nodeMesh.rotation.x += dt * 0.95;
      }
    });
  });

  return (
    <group ref={outerGroupRef} position={[0, 0.25, 0]}>
      {/* Central VAM. Control Plane Core */}
      <group ref={coreRef}>
        <mesh>
          <octahedronGeometry args={[0.66, 0]} />
          <meshStandardMaterial
            color="#1F242D"
            metalness={0.35}
            roughness={0.55}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.68, 0]} />
          <meshBasicMaterial color="#ADFF2F" wireframe transparent opacity={0.7} />
        </mesh>
      </group>

      <Html center position={[0, 0, 0]} zIndexRange={[10, 0]}>
        <div className="pointer-events-none select-none border border-[var(--accent)]/60 bg-[var(--background)]/90 px-2.5 py-1 font-display text-xs font-bold text-[var(--primary-text)] backdrop-blur-sm">
          VAM<span className="text-[var(--accent)]">.</span>
        </div>
      </Html>

      {/* Precision Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.3, 0]}>
        <torusGeometry args={[1.62, 0.011, 8, 96]} />
        <meshBasicMaterial color="#4A5568" transparent opacity={0.65} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.2, -0.4, 0.2]}>
        <torusGeometry args={[2.12, 0.01, 8, 96]} />
        <meshBasicMaterial color="#ADFF2F" transparent opacity={0.42} />
      </mesh>

      {/* Orbiting Multi-Cloud Nodes & Labels */}
      {routes.map((route, i) => {
        const isSelected = selectedId === route.id;
        return (
          <group key={route.id}>
            <line geometry={route.geometry}>
              <lineBasicMaterial
                color={isSelected ? '#ADFF2F' : '#4A5568'}
                transparent
                opacity={isSelected ? 0.9 : 0.5}
              />
            </line>

            <group position={route.pos}>
              <mesh
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
              >
                <boxGeometry args={[0.24, 0.24, 0.24]} />
                <meshStandardMaterial
                  color="#1F242D"
                  metalness={0.3}
                  roughness={0.6}
                />
              </mesh>
              <mesh scale={1.06}>
                <boxGeometry args={[0.24, 0.24, 0.24]} />
                <meshBasicMaterial
                  color={isSelected || route.accent ? '#ADFF2F' : '#F2F5F1'}
                  wireframe
                />
              </mesh>

              <Html center position={[0, -0.28, 0]} zIndexRange={[10, 0]}>
                <button
                  type="button"
                  onClick={() => onSelect(route.id)}
                  onMouseEnter={() => onSelect(route.id)}
                  className={`whitespace-nowrap border px-2.5 py-1 font-mono-tech text-[11px] transition-colors duration-150 cursor-pointer backdrop-blur-sm ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--background)] font-semibold'
                      : 'border-[var(--border)] bg-[var(--surface)]/90 text-[var(--primary-text)] hover:border-[var(--accent)]'
                  }`}
                >
                  {route.label}
                </button>
              </Html>
            </group>

            {/* Moving data pulse */}
            {!reducedMotion && (
              <mesh
                ref={(el) => {
                  packetsRef.current[i] = el;
                }}
              >
                <sphereGeometry args={[0.04, 10, 10]} />
                <meshBasicMaterial color="#ADFF2F" />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function CloudFabric3D() {
  const reducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(true);
  const [webglSupported, setWebglSupported] = useState(true);
  const [selectedId, setSelectedId] = useState('aws');

  const activeNode =
    CLOUD_NODES.find((n) => n.id === selectedId) || CLOUD_NODES[0];

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      if (!c.getContext('webgl') && !c.getContext('experimental-webgl')) {
        setWebglSupported(false);
      }
    } catch {
      setWebglSupported(false);
    }

    const onVis = () => setIsVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  if (!webglSupported) return <StaticFallback />;

  return (
    <WebGLErrorBoundary fallback={<StaticFallback />}>
      <div
        className="relative flex h-full w-full flex-col"
        aria-label="Interactive 3D multi-cloud constellation"
      >
        <div className="relative flex-1 min-h-0">
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 1.95, 4.35], fov: 48 }}
            frameloop={isVisible ? 'always' : 'never'}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <Suspense fallback={null}>
              <ambientLight intensity={0.75} color="#B4BCC9" />
              <directionalLight position={[5, 5, 5]} intensity={1.3} color="#F2F5F1" />
              <pointLight position={[-4, -3, 3]} intensity={0.7} color="#ADFF2F" />
              <CameraRig reducedMotion={reducedMotion} />
              <ConstellationScene
                reducedMotion={reducedMotion}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </Suspense>
          </Canvas>
        </div>

        {/* Active provider readout strip */}
        <div className="mx-auto mt-2 flex w-full flex-col gap-1 border border-[var(--border)] bg-[var(--surface)]/95 px-4 py-3 font-mono-tech text-xs backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[var(--accent)]">
            <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
            {activeNode.label}
          </span>
          <span className="text-[var(--secondary-text)] sm:text-right">
            {activeNode.detail}
          </span>
        </div>
      </div>
    </WebGLErrorBoundary>
  );
}
