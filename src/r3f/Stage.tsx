import type { ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { PresentationControls } from '@react-three/drei';

interface StageProps {
  children: ReactNode;
  dprMax?: number;
  frameloop?: 'always' | 'demand';
  className?: string;
  interactive?: boolean;
  cameraPosition?: [number, number, number];
  fov?: number;
}

/**
 * Shared Three.js stage.
 *
 * Studio-ish lighting via three directional lamps + a hemisphere fill —
 * no HDRI, no CDN fetch. The alpha canvas sits on the ivory ground so
 * reflections pick up the surrounding page tone.
 *
 * Interactive mode wraps the children in PresentationControls so the user
 * can nudge the composition without being able to spin it off-axis.
 */
export function Stage({
  children,
  dprMax = 1.75,
  frameloop = 'always',
  className,
  interactive = true,
  cameraPosition = [0, 0.4, 5],
  fov = 32,
}: StageProps) {
  return (
    <Canvas
      className={className}
      dpr={[1, dprMax]}
      frameloop={frameloop}
      shadows
      camera={{ position: cameraPosition, fov }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        alpha: true,
        preserveDrawingBuffer: false,
      }}
      style={{ background: 'transparent' }}
    >
      {/* Hemispheric fill — warm ivory top, cool ice bottom */}
      <hemisphereLight args={['#FFFEFA', '#D7DFE6', 0.55]} />

      {/* Key light — warm, from above-front */}
      <directionalLight
        position={[4, 5, 3]}
        intensity={1.1}
        color="#FFFBF2"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
      />

      {/* Rim light — cool, from behind */}
      <directionalLight
        position={[-3, 1.5, -3.5]}
        intensity={0.55}
        color="#A7C1E3"
      />

      {/* Soft bounce from below so the card's underside isn't black */}
      <directionalLight
        position={[0, -2, 1.5]}
        intensity={0.18}
        color="#FFFFFF"
      />

      {interactive ? (
        <PresentationControls
          global
          snap
          polar={[-0.08, 0.14]}
          azimuth={[-0.35, 0.35]}
          config={{ mass: 2, tension: 320, friction: 36 }}
        >
          {children}
        </PresentationControls>
      ) : (
        children
      )}
    </Canvas>
  );
}
