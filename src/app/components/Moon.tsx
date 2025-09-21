"use client";

import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { useRef } from "react";
import { Group } from "three";

function MoonModel() {
  const { viewport } = useThree();
  const { scene } = useGLTF("/models/lune.glb");
  const ref = useRef<Group>(null!);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.001; // slow spin
    }
  });

  const scale = Math.max(viewport.width, viewport.height) * 0.2;

  return <primitive ref={ref} object={scene} scale={scale} />;
}

export default function Moon() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 20], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} />
        <MoonModel />
      </Canvas>
    </div>
  );
}
