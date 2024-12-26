"use client";

import React, { useState, useRef, Suspense } from "react";
import dynamic from "next/dynamic";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random";
import * as THREE from "three";

const StarBackground = (props: JSX.IntrinsicElements["group"]) => {
  const ref = useRef<THREE.Points>(null);

  // Ajustando o tipo para ser explicitamente Float32Array
  const [sphere] = useState<Float32Array>(() =>
    random.inSphere(new Float32Array(5000), { radius: 1.2 }) as Float32Array
  );

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]} {...props}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.002}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvasComponent = () => (
  <div className="w-full h-auto fixed inset-0 z-[20]">
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Suspense fallback={<div>Loading...</div>}>
        <StarBackground />
      </Suspense>
    </Canvas>
  </div>
);

// Carregando apenas no cliente para evitar SSR
const StarsCanvas = dynamic(() => Promise.resolve(StarsCanvasComponent), {
  ssr: false,
});

export default StarsCanvas;
