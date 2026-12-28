import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import * as THREE from 'three';

/**
 * Procedural SAAK trainee ID badge.
 *
 * Geometry built from primitives — this is a REPLACEABLE placeholder
 * that mirrors the intended composition (translucent plastic card on a
 * woven navy lanyard with a brushed metallic clip). Swap this file for a
 * <Suspense><GLTFLoader src="/models/badge.glb" /></Suspense> wrapper
 * once a real Blender export lives at public/models/badge.glb.
 */
export function Badge({
  swing = true,
  scale = 1,
}: {
  swing?: boolean;
  scale?: number;
}) {
  const root = useRef<Group>(null!);

  useFrame((state) => {
    if (!swing || !root.current) return;
    const t = state.clock.getElapsedTime();
    // Gentle pendulum settle — amplitude decays over the first few seconds.
    const decay = Math.min(1, 2.5 / (t + 0.5));
    root.current.rotation.z = Math.sin(t * 1.4) * 0.08 * decay;
    root.current.rotation.y = Math.sin(t * 0.6) * 0.04;
  });

  return (
    <group ref={root} scale={scale}>
      {/* Lanyard — woven navy strap suggested by two parallel strips */}
      <mesh position={[-0.28, 2.2, 0]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[0.08, 2.0, 0.015]} />
        <meshStandardMaterial
          color="#193D70"
          roughness={0.82}
          metalness={0.05}
        />
      </mesh>
      <mesh position={[0.28, 2.2, 0]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[0.08, 2.0, 0.015]} />
        <meshStandardMaterial
          color="#193D70"
          roughness={0.82}
          metalness={0.05}
        />
      </mesh>

      {/* Metallic clip — brushed steel */}
      <group position={[0, 1.08, 0]}>
        <mesh>
          <cylinderGeometry args={[0.1, 0.1, 0.22, 24]} />
          <meshStandardMaterial
            color="#C7CDD4"
            roughness={0.28}
            metalness={0.95}
          />
        </mesh>
        <mesh position={[0, -0.14, 0]}>
          <boxGeometry args={[0.32, 0.08, 0.1]} />
          <meshStandardMaterial
            color="#C7CDD4"
            roughness={0.32}
            metalness={0.9}
          />
        </mesh>
      </group>

      {/* Card body — translucent PVC */}
      <group position={[0, 0.1, 0]}>
        {/* The card face */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.5, 2.1, 0.04]} />
          <meshPhysicalMaterial
            color="#F7F9FB"
            roughness={0.22}
            metalness={0.02}
            clearcoat={0.75}
            clearcoatRoughness={0.12}
            transmission={0.08}
            thickness={0.2}
            ior={1.48}
          />
        </mesh>

        {/* Navy header band */}
        <mesh position={[0, 0.78, 0.022]}>
          <planeGeometry args={[1.5, 0.52]} />
          <meshStandardMaterial
            color="#07182F"
            roughness={0.55}
            metalness={0.1}
          />
        </mesh>

        {/* Green accent stripe */}
        <mesh position={[0, 0.48, 0.023]}>
          <planeGeometry args={[1.5, 0.045]} />
          <meshStandardMaterial
            color="#05875D"
            roughness={0.5}
            metalness={0.08}
            emissive="#05875D"
            emissiveIntensity={0.15}
          />
        </mesh>

        {/* "SAAK" wordmark proxy — a hairline + two solid bars */}
        <mesh position={[0, 0.9, 0.024]}>
          <planeGeometry args={[0.76, 0.14]} />
          <meshStandardMaterial color="#FAFAF8" roughness={0.6} metalness={0.0} />
        </mesh>

        {/* Photo plate */}
        <mesh position={[0, 0.02, 0.024]}>
          <planeGeometry args={[0.9, 0.9]} />
          <meshStandardMaterial
            color="#E6EBEF"
            roughness={0.6}
            metalness={0.0}
          />
        </mesh>
        {/* Avatar silhouette inside the photo plate */}
        <mesh position={[0, -0.1, 0.0245]}>
          <circleGeometry args={[0.2, 24]} />
          <meshStandardMaterial color="#8F9AA6" roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.42, 0.0245]}>
          <planeGeometry args={[0.54, 0.26]} />
          <meshStandardMaterial color="#8F9AA6" roughness={0.6} />
        </mesh>

        {/* Metadata lines (name, id, role — suggested as rectangles) */}
        {[-0.65, -0.78, -0.91].map((y, i) => (
          <mesh key={i} position={[0, y, 0.024]}>
            <planeGeometry args={[1.0 - i * 0.14, 0.06]} />
            <meshStandardMaterial color="#193D70" roughness={0.6} />
          </mesh>
        ))}

        {/* Bottom-right green dot (status) */}
        <mesh position={[0.6, -0.95, 0.024]}>
          <circleGeometry args={[0.04, 16]} />
          <meshStandardMaterial
            color="#05875D"
            emissive="#05875D"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Lanyard hole */}
        <mesh position={[0, 1.02, 0.024]}>
          <ringGeometry args={[0.028, 0.045, 24]} />
          <meshBasicMaterial color="#07182F" side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}
