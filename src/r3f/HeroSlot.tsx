import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PresentationControls, useGLTF, ContactShadows, Bounds } from '@react-three/drei';
import type { Group } from 'three';
import { cn } from '@/lib/cn';

interface HeroSlotProps {
  /** Public path (relative to BASE_URL) of the GLB model to load. */
  model: string;
  /** Short name of the hero asset — kept for future hints, not shown. */
  label?: string;
  /** Background chapter tone — affects shadow colour only. */
  tone?: 'ivory' | 'ice' | 'navy';
  /** Height of the canvas region. Defaults to 70vh. */
  heightClass?: string;
}

/**
 * HeroSlot — reserved space for a chapter's 3D hero.
 *
 * Checks for a real GLB at the public path. If present, it mounts a
 * Three.js canvas and renders the model. If NOT present, the slot stays
 * as clean negative space — no border, no label, no placeholder text,
 * no substitute image — but still occupies the same layout footprint
 * so the composition doesn't shift when the GLB lands later.
 *
 * To add a model: drop the GLB in public/models/ and rebuild. No code
 * change required.
 */
export function HeroSlot({ model, tone = 'ivory', heightClass = 'h-[70vh]' }: HeroSlotProps) {
  const [available, setAvailable] = useState<boolean | null>(null);
  const url = `${import.meta.env.BASE_URL}${model}`;

  // Probe the first 4 bytes of the response and verify the glTF magic
  // ("glTF"). HEAD / status checks fool positive because Vite's preview
  // server returns index.html for unknown SPA paths.
  useEffect(() => {
    let cancelled = false;
    fetch(url, { headers: { Range: 'bytes=0-3' } })
      .then(async (r) => {
        if (!r.ok) {
          if (!cancelled) setAvailable(false);
          return;
        }
        const buf = await r.arrayBuffer();
        if (cancelled) return;
        const bytes = new Uint8Array(buf);
        const isGLB =
          bytes.length >= 4 &&
          bytes[0] === 0x67 &&
          bytes[1] === 0x6c &&
          bytes[2] === 0x54 &&
          bytes[3] === 0x46; // "glTF"
        setAvailable(isGLB);
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, [url]);

  // No GLB yet — reserve the space silently. Same height, no visual noise.
  if (available !== true) {
    return <div className={cn('w-full', heightClass)} aria-hidden="true" />;
  }

  const shadowColor = tone === 'navy' ? '#000' : '#07182F';

  return (
    <div className={cn('relative w-full', heightClass)}>
      <Canvas
        camera={{ position: [0, 0.3, 4.8], fov: 28 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
        style={{ background: 'transparent' }}
        shadows
      >
        <hemisphereLight args={['#FFFEFA', '#D7DFE6', 0.6]} />
        <directionalLight position={[4, 5, 3]} intensity={1.2} color="#FFFBF2" castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-3, 1.5, -3.5]} intensity={0.55} color="#A7C1E3" />
        <directionalLight position={[0, -2, 1.5]} intensity={0.2} />

        <Suspense fallback={null}>
          <PresentationControls
            global
            cursor={true}
            snap
            polar={[-0.2, 0.2]}
            azimuth={[-0.35, 0.35]}
            config={{ mass: 1.2, tension: 220, friction: 28 }}
          >
            <Bounds fit clip observe margin={1.1}>
              <GLTFModel url={url} />
            </Bounds>
          </PresentationControls>
          <ContactShadows
            position={[0, -1.0, 0]}
            opacity={0.35}
            blur={2.6}
            far={2.0}
            scale={3.0}
            resolution={512}
            color={shadowColor}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

function GLTFModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.z = Math.sin(t * 0.6) * 0.03;
    ref.current.position.y = Math.sin(t * 0.8) * 0.015;
  });
  return (
    <group ref={ref}>
      <primitive object={scene} />
    </group>
  );
}
