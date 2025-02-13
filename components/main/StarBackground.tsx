"use client";

import React, { useState, useRef, Suspense } from "react";
import dynamic from "next/dynamic";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random";
import * as THREE from "three";

// Componente para as estrelas
const StarBackground: React.FC<JSX.IntrinsicElements["group"]> = (props) => {
  const ref = useRef<THREE.Points>(null);

  // Gerando posições para as estrelas
  const [sphere] = useState<Float32Array>(
    () => new Float32Array(random.inSphere(new Float32Array(5000), { radius: 1.5 }))
  );

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta / 20; // Movimentação mais suave e elegante
      ref.current.rotation.y += delta / 25;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 6]} {...props}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#b3d4fc" // Azul-claro para um efeito mais moderno
          size={0.0025} // Estrelas um pouco mais perceptíveis
          opacity={0.8} // Melhor controle do brilho
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

// Canvas para renderizar as estrelas
const StarsCanvasComponent: React.FC = () => (
  <div className="w-full h-full fixed inset-0 pointer-events-none z-[20]">
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Suspense fallback={null}>
        <StarBackground />
      </Suspense>
    </Canvas>
  </div>
);

// Evitar SSR para o componente
const StarsCanvas = dynamic(() => Promise.resolve(StarsCanvasComponent), {
  ssr: false,
});

export default StarsCanvas;
