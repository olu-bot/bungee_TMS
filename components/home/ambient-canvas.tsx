"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { AmbientScene } from "@/components/home/ambient-scene";

type AmbientCanvasProps = {
  isDark: boolean;
  reducedMotion: boolean;
};

export function AmbientCanvas({ isDark, reducedMotion }: AmbientCanvasProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <Canvas
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0.2, 9.2], fov: 36 }}
      >
        <Suspense fallback={null}>
          <AmbientScene isDark={isDark} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
}
