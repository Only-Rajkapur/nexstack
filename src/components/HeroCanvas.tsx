"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function ParticleNetwork() {
  const pointsRef = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const count = 900;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 3.2 + Math.random() * 4.5;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.04 + pointer.x * 0.35;
    pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.1 + pointer.y * 0.25;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.032}
        color="#E2C285"
        transparent
        opacity={0.75}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function GeometricCore() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        pointer.y * 0.4 + t * 0.12,
        0.05
      );
      outerRef.current.rotation.y = THREE.MathUtils.lerp(
        outerRef.current.rotation.y,
        pointer.x * 0.5 + t * 0.18,
        0.05
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.22;
      innerRef.current.rotation.y = -t * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.1;
      ringRef.current.rotation.x = Math.PI / 3 + pointer.y * 0.2;
      ringRef.current.rotation.y = pointer.x * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
      <group position={[1.8, 0, 0]}>
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshStandardMaterial
            color="#C5A059"
            wireframe
            emissive="#C5A059"
            emissiveIntensity={0.25}
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>

        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.95, 0]} />
          <meshStandardMaterial
            color="#0D0E12"
            emissive="#38BDF8"
            emissiveIntensity={0.18}
            roughness={0.15}
            metalness={0.95}
          />
        </mesh>

        <mesh ref={ringRef}>
          <torusGeometry args={[2.35, 0.015, 16, 120]} />
          <meshBasicMaterial color="#E2C285" transparent opacity={0.45} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroCanvas() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#050507"]} />
        <fog attach="fog" args={["#050507", 5, 16]} />
        <ambientLight intensity={0.4} />
        <pointLight position={[6, 6, 6]} intensity={2.2} color="#E2C285" />
        <pointLight position={[-6, -4, 4]} intensity={1.4} color="#38BDF8" />
        <ParticleNetwork />
        <GeometricCore />
        <Sparkles
          count={80}
          scale={10}
          size={1.8}
          speed={0.3}
          opacity={0.4}
          color="#38BDF8"
        />
      </Canvas>
    </div>
  );
}
