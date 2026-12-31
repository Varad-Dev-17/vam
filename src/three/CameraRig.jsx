import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function CameraRig({ reducedMotion, isMobile }) {
  const { camera } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);
  const targetPos = useRef(new THREE.Vector3());

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (reducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.current.x = nx;
      pointer.current.y = ny;
    };

    const handleScroll = () => {
      if (reducedMotion) return;
      const maxScroll = Math.max(window.innerHeight, 700);
      scrollProgress.current = Math.min(window.scrollY / maxScroll, 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion]);

  useFrame((_, delta) => {
    const baseZ = isMobile ? 6.6 : 5.4;
    const scrollZ = scrollProgress.current * 0.85;
    const scrollY = scrollProgress.current * 0.45;
    const mouseX = reducedMotion ? 0 : pointer.current.x * 0.35;
    const mouseY = reducedMotion ? 0 : pointer.current.y * 0.22;

    targetPos.current.set(mouseX, mouseY - scrollY, baseZ + scrollZ);

    const damping = 1 - Math.exp(-3.5 * Math.min(delta, 0.05));
    camera.position.lerp(targetPos.current, damping);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

