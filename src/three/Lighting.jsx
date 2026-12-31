import React from 'react';

export function Lighting() {
  return (
    <>
      <ambientLight intensity={0.65} color="#B4BCC9" />
      <directionalLight
        position={[6, 4, 5]}
        intensity={1.25}
        color="#F5F7FA"
      />
      <directionalLight
        position={[-6, -3, -4]}
        intensity={0.35}
        color="#B8FF3D"
      />
      <pointLight
        position={[3.5, 2.2, 4]}
        intensity={0.6}
        distance={14}
        color="#B8FF3D"
      />
    </>
  );
}

