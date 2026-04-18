"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import type { Group } from "three";

type AmbientSceneProps = {
  isDark: boolean;
  reducedMotion: boolean;
};

export function AmbientScene({ isDark, reducedMotion }: AmbientSceneProps) {
  const group = useRef<Group>(null);
  const accent = isDark ? "#ff9a6b" : "#e2561a";
  const fogColor = isDark ? "#0a0b10" : "#f0f2f7";
  const still = reducedMotion;

  useFrame((_, delta) => {
    if (still || !group.current) return;
    group.current.rotation.y += delta * 0.05;
  });

  return (
    <>
      <color attach="background" args={[fogColor]} />
      <fog attach="fog" args={[fogColor, 10, 36]} />
      <ambientLight intensity={isDark ? 0.32 : 0.58} />
      <directionalLight position={[8, 10, 6]} intensity={isDark ? 0.75 : 1.15} color="#ffffff" />
      <directionalLight position={[-6, -4, -2]} intensity={isDark ? 0.28 : 0.32} color="#cbd5e1" />
      <pointLight position={[-4, 1, 3]} intensity={isDark ? 1.45 : 0.65} color={accent} distance={22} decay={2} />

      <group ref={group}>
        <Float speed={still ? 0 : 1.1} rotationIntensity={still ? 0 : 0.12} floatIntensity={still ? 0 : 0.35}>
          <mesh position={[-1.35, 0.15, 0]} scale={1.08}>
            <icosahedronGeometry args={[1.12, 1]} />
            <meshPhysicalMaterial
              color={isDark ? "#14141c" : "#fafafc"}
              emissive={accent}
              emissiveIntensity={isDark ? 0.48 : 0.18}
              metalness={0.42}
              roughness={0.38}
              clearcoat={0.35}
              clearcoatRoughness={0.45}
            />
          </mesh>
        </Float>
        <Float speed={still ? 0 : 1.6} rotationIntensity={still ? 0 : 0.18} floatIntensity={still ? 0 : 0.5}>
          <mesh position={[1.55, -0.35, -0.6]} rotation={[0.4, 0.7, 0.15]} scale={0.82}>
            <torusKnotGeometry args={[0.72, 0.22, 128, 16]} />
            <meshPhysicalMaterial
              color={isDark ? "#1c1c26" : "#ffffff"}
              metalness={0.55}
              roughness={0.22}
              emissive={accent}
              emissiveIntensity={isDark ? 0.08 : 0.04}
            />
          </mesh>
        </Float>
        <Float speed={still ? 0 : 1.25} rotationIntensity={still ? 0 : 0.1} floatIntensity={still ? 0 : 0.3}>
          <mesh position={[0.2, 1.1, -1.8]} scale={0.28}>
            <octahedronGeometry args={[1, 0]} />
            <meshPhysicalMaterial color={accent} emissive={accent} emissiveIntensity={isDark ? 0.55 : 0.35} metalness={0.2} roughness={0.4} />
          </mesh>
        </Float>
      </group>

      <Sparkles
        count={isDark ? 72 : 42}
        scale={[22, 16, 14]}
        size={1.6}
        speed={still ? 0 : 0.18}
        opacity={isDark ? 0.88 : 0.5}
        color={accent}
      />
    </>
  );
}
