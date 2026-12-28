"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

const NODE_COUNT = 85;
const MAX_DISTANCE = 2.35;

function NeuralConstellation() {
  const groupRef = useRef<THREE.Group>(null);
  const lineGeoRef = useRef<THREE.BufferGeometry>(null);
  const pointGeoRef = useRef<THREE.BufferGeometry>(null);
  const { pointer } = useThree();

  const { positions, velocities, linePositions } = useMemo(() => {
    const pos = new Float32Array(NODE_COUNT * 3);
    const vel = new Float32Array(NODE_COUNT * 3);
    for (let i = 0; i < NODE_COUNT; i++) {
      const r = 3.2 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = r * Math.cos(phi) - 1.5;

      vel[i * 3] = (Math.random() - 0.5) * 0.004;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.004;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.003;
    }
    const maxSegments = NODE_COUNT * NODE_COUNT;
    return {
      positions: pos,
      velocities: vel,
      linePositions: new Float32Array(maxSegments * 3),
    };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        t * 0.03 + pointer.x * 0.28,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        Math.sin(t * 0.06) * 0.08 - pointer.y * 0.18,
        0.04
      );
    }

    // Subtle organic node drift
    for (let i = 0; i < NODE_COUNT; i++) {
      const ix = i * 3;
      positions[ix] += velocities[ix];
      positions[ix + 1] += velocities[ix + 1];
      positions[ix + 2] += velocities[ix + 2];

      const distSq =
        positions[ix] * positions[ix] +
        positions[ix + 1] * positions[ix + 1] +
        (positions[ix + 2] + 1.5) * (positions[ix + 2] + 1.5);
      if (distSq > 56 || distSq < 6.5) {
        velocities[ix] *= -1;
        velocities[ix + 1] *= -1;
        velocities[ix + 2] *= -1;
      }
    }

    if (pointGeoRef.current) {
      const attr = pointGeoRef.current.attributes.position as THREE.BufferAttribute;
      attr.needsUpdate = true;
    }

    // Rebuild constellation edges
    let ptr = 0;
    const maxDistSq = MAX_DISTANCE * MAX_DISTANCE;
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dSq = dx * dx + dy * dy + dz * dz;
        if (dSq < maxDistSq && ptr < linePositions.length - 6) {
          linePositions[ptr++] = positions[i * 3];
          linePositions[ptr++] = positions[i * 3 + 1];
          linePositions[ptr++] = positions[i * 3 + 2];
          linePositions[ptr++] = positions[j * 3];
          linePositions[ptr++] = positions[j * 3 + 1];
          linePositions[ptr++] = positions[j * 3 + 2];
        }
      }
    }

    if (lineGeoRef.current) {
      const attr = lineGeoRef.current.attributes.position as THREE.BufferAttribute;
      attr.needsUpdate = true;
      lineGeoRef.current.setDrawRange(0, ptr / 3);
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry ref={pointGeoRef}>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.065}
          color="#F0D59C"
          transparent
          opacity={0.9}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <lineSegments>
        <bufferGeometry ref={lineGeoRef}>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#C9A25B"
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

function FineDustField() {
  const ref = useRef<THREE.Points>(null);
  const count = 900;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.012;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        color="#E2E8F0"
        transparent
        opacity={0.32}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function SculpturalCore() {
  const rootRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const { pointer, viewport } = useThree();

  const xOffset = viewport.width > 9 ? 2.15 : viewport.width > 6 ? 1.35 : 0;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointer.x * 0.42,
        0.04
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -pointer.y * 0.3,
        0.04
      );
    }

    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.16;
      knotRef.current.rotation.y = t * 0.22;
      const pulse = 1 + Math.sin(t * 1.1) * 0.022;
      knotRef.current.scale.setScalar(pulse);
    }

    if (cageRef.current) {
      cageRef.current.rotation.x = -t * 0.08;
      cageRef.current.rotation.y = t * 0.11;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.35) * 0.15;
      ring1Ref.current.rotation.z = t * 0.18;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = t * 0.14;
      ring2Ref.current.rotation.x = -Math.PI / 4 + Math.cos(t * 0.28) * 0.12;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = -t * 0.09;
      ring3Ref.current.rotation.y = Math.PI / 5;
    }
  });

  // Radial orbital tick marks for horology precision
  const tickAngles = useMemo(
    () => Array.from({ length: 48 }, (_, i) => (i / 48) * Math.PI * 2),
    []
  );

  return (
    <Float speed={1.3} rotationIntensity={0.18} floatIntensity={0.45}>
      <group ref={rootRef} position={[xOffset, 0.05, 0]} scale={viewport.width > 9 ? 1.05 : 0.82}>
        {/* Monumental liquid obsidian-gold torus knot sculpture */}
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[0.92, 0.27, 220, 40, 2, 3]} />
          <meshPhysicalMaterial
            color="#15171F"
            metalness={0.96}
            roughness={0.09}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={0.65}
            iridescenceIOR={1.8}
            reflectivity={1}
            emissive="#C9A25B"
            emissiveIntensity={0.06}
          />
        </mesh>

        {/* Fine geodesic champagne-gold architectural cage */}
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.76, 1]} />
          <meshBasicMaterial
            color="#F0D59C"
            wireframe
            transparent
            opacity={0.16}
          />
        </mesh>

        {/* Gyroscope Ring 1 - Brushed Champagne Gold */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.18, 0.016, 20, 140]} />
          <meshStandardMaterial
            color="#F0D59C"
            metalness={1}
            roughness={0.16}
            emissive="#C9A25B"
            emissiveIntensity={0.38}
          />
        </mesh>

        {/* Gyroscope Ring 2 - Platinum / Icy Cyan Hairline */}
        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.48, 0.01, 16, 140]} />
          <meshStandardMaterial
            color="#38BDF8"
            metalness={0.9}
            roughness={0.2}
            emissive="#38BDF8"
            emissiveIntensity={0.45}
            transparent
            opacity={0.68}
          />
        </mesh>

        {/* Gyroscope Ring 3 - Calibrated Horology Dial Ring */}
        <group ref={ring3Ref}>
          <mesh>
            <torusGeometry args={[2.78, 0.008, 12, 160]} />
            <meshBasicMaterial color="#C9A25B" transparent opacity={0.28} />
          </mesh>
          {tickAngles.map((angle, i) => {
            const major = i % 4 === 0;
            const r = 2.78;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * r, Math.sin(angle) * r, 0]}
                rotation={[0, 0, angle]}
              >
                <boxGeometry args={[major ? 0.14 : 0.06, major ? 0.016 : 0.008, 0.008]} />
                <meshBasicMaterial
                  color={major ? "#F0D59C" : "#C9A25B"}
                  transparent
                  opacity={major ? 0.78 : 0.35}
                />
              </mesh>
            );
          })}
        </group>

        {/* Inner radiant energy sphere */}
        <mesh>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshBasicMaterial
            color="#F0D59C"
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroCanvas() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.18,
        }}
      >
        <color attach="background" args={["#030305"]} />
        <fog attach="fog" args={["#030305", 6, 18]} />

        {/* Procedural Studio Environment for Luxury Specular Reflections */}
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={3.5}
            color="#FFF4DA"
            scale={[10, 4, 1]}
            position={[6, 6, 5]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={2.4}
            color="#C9A25B"
            scale={8}
            position={[-6, 4, 2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.8}
            color="#38BDF8"
            scale={[8, 3, 1]}
            position={[-5, -5, 4]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="circle"
            intensity={1.8}
            color="#FFFFFF"
            scale={5}
            position={[2, 8, -4]}
            target={[0, 0, 0]}
          />
        </Environment>

        <ambientLight intensity={0.25} />
        <directionalLight position={[7, 7, 6]} intensity={2.2} color="#FFF1D0" />
        <pointLight position={[-6, -4, 4]} intensity={1.8} color="#38BDF8" />
        <pointLight position={[4, -3, 3]} intensity={1.4} color="#C9A25B" />

        <FineDustField />
        <NeuralConstellation />
        <SculpturalCore />

        <Sparkles
          count={65}
          scale={11}
          size={1.6}
          speed={0.22}
          opacity={0.35}
          color="#F0D59C"
        />
      </Canvas>
    </div>
  );
}
