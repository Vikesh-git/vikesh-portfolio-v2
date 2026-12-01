
import { useRef, useState, useEffect } from 'react';

import { Canvas, useFrame } from '@react-three/fiber';

import {
  Float,
  Environment,
  Lightformer,
  ContactShadows
} from '@react-three/drei';

import { MathUtils } from 'three';

import { useReducedMotion } from 'framer-motion';


/* ========================================
   3D SCULPTURE
======================================== */

function Sculpture({ reduceMotion }) {

  const meshRef = useRef();

  useFrame((state, delta) => {

    if (!meshRef.current || reduceMotion) return;

    meshRef.current.rotation.y +=
      Math.min(delta, 0.05) * 0.25;

    meshRef.current.rotation.x = MathUtils.lerp(
      meshRef.current.rotation.x,
      state.pointer.y * 0.5,
      0.05
    );

    meshRef.current.rotation.z = MathUtils.lerp(
      meshRef.current.rotation.z,
      state.pointer.x * 0.3,
      0.05
    );

  });

  return (

    <Float
      speed={reduceMotion ? 0 : 1.5}
      rotationIntensity={reduceMotion ? 0 : 0.3}
      floatIntensity={reduceMotion ? 0 : 0.6}
    >

      <mesh ref={meshRef}>

        <torusKnotGeometry
          args={[1.25, 0.42, 128, 32, 2, 3]}
        />

        <meshPhysicalMaterial
          color="#FF5A1F"
          metalness={0.95}
          roughness={0.32}
          clearcoat={0.6}
          clearcoatRoughness={0.3}
          emissive="#FF3300"
          emissiveIntensity={0.05}
        />

      </mesh>

    </Float>

  );

}


/* ========================================
   LOCAL STUDIO LIGHTING
======================================== */

function StudioLighting() {

  return (

    <Environment
      resolution={128}
      frames={1}
      environmentIntensity={0.6}
    >

      <Lightformer
        intensity={3}
        color="#FFFFFF"
        position={[0, 5, 2]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[10, 3, 1]}
      />

      <Lightformer
        intensity={2}
        color="#FF5A1F"
        position={[-5, 1, 0]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[5, 5, 1]}
      />

      <Lightformer
        intensity={2}
        color="#FFFFFF"
        position={[5, 2, -3]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[4, 6, 1]}
      />

    </Environment>

  );

}


/* ========================================
   MAIN HERO SCENE
======================================== */

export default function HeroScene() {

  const containerRef = useRef(null);

  const [isVisible, setIsVisible] = useState(true);

  const reduceMotion = useReducedMotion();


  /* Pause rendering when outside viewport */

  useEffect(() => {

    const element = containerRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {

        setIsVisible(entry.isIntersecting);

      },
      {
        threshold: 0
      }
    );

    observer.observe(element);

    return () => observer.disconnect();

  }, []);


  return (

    <div
      ref={containerRef}
      className="hero-scene-wrapper"
    >

      <Canvas

        camera={{
          position: [0, 0, 8],
          fov: 45
        }}

        dpr={[1, 1.25]}

        frameloop={
          isVisible && !reduceMotion
            ? "always"
            : "demand"
        }

        gl={{
          antialias: true,
          powerPreference: "default"
        }}

      >

        <ambientLight intensity={0.5} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={1.5}
          color="#FFFFFF"
        />

        <pointLight
          position={[-4, 2, 3]}
          intensity={30}
          color="#FF5A1F"
        />

        <pointLight
          position={[3, -3, -3]}
          intensity={20}
          color="#FF2200"
        />

        <Sculpture reduceMotion={reduceMotion} />

        <StudioLighting />

        <ContactShadows
          position={[0, -2.2, 0]}
          opacity={0.4}
          scale={8}
          blur={2.5}
          far={4}
          resolution={128}
          frames={1}
        />

      </Canvas>

    </div>

  );

}
