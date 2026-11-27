"use client";

import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";

/** Animated values (0..1) read every frame — no React re-render needed. */
export type BottleAnim = { cap: number; press: number };

/** Nozzle position (bottle local space) and spray direction. */
export const NOZZLE = new THREE.Vector3(0.105, 1.08, 0.075);
export const NOZZLE_DIR = new THREE.Vector3(0.82, 0.06, 0.57).normalize();
const NOZZLE_Q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), NOZZLE_DIR);
const CAP_Y = 1.21;

function makeLabelTexture(name: string) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "rgba(11,11,13,0.88)";
  g.fillRect(0, 0, 512, 256);
  g.strokeStyle = "#C6A76B";
  g.lineWidth = 4;
  g.strokeRect(10, 10, 492, 236);
  g.fillStyle = "#E9D6A6";
  g.textAlign = "center";
  g.font = "86px Didot, 'Bodoni 72', Georgia, serif";
  g.fillText("NOIRÉ", 256, 130);
  g.fillStyle = "#C6A76B";
  g.font = "600 30px Arial, sans-serif";
  g.fillText(name.split("").join(" "), 256, 196);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function Gold() {
  return (
    <meshPhysicalMaterial color="#C6A76B" metalness={1} roughness={0.18} clearcoat={0.6} clearcoatRoughness={0.1} envMapIntensity={1.4} />
  );
}

export function Bottle({
  anim,
  liquid = "#b8873f",
  label = "SIGNATURE",
}: {
  anim: RefObject<BottleAnim>;
  liquid?: string;
  label?: string;
}) {
  const cap = useRef<THREE.Group>(null);
  const actuator = useRef<THREE.Group>(null);
  const liquidMesh = useRef<THREE.Mesh>(null);
  const labelTex = useMemo(() => makeLabelTexture(label), [label]);

  useFrame((state) => {
    const a = anim.current;
    if (cap.current) {
      const k = a.cap;
      const e = k * k * (3 - 2 * k);
      cap.current.position.set(e * 0.95, CAP_Y + e * 1.05, e * -0.25);
      cap.current.rotation.set(0, e * 0.6, -e * 0.42);
    }
    if (actuator.current) actuator.current.position.y = -a.press * 0.055;
    if (liquidMesh.current) {
      const t = state.clock.elapsedTime;
      liquidMesh.current.rotation.z = Math.sin(t * 0.9) * 0.004 + a.press * 0.01;
    }
  });

  return (
    <group>
      {/*
        Layered glass: the amber liquid is the transmissive (refracting) volume; the glass is a
        thin clear-coated shell drawn on top (outer + inner wall) so heavy edges catch the studio
        Lightformers. Nested transmission is avoided because transmissive objects can't see each other.
      */}
      {/* liquid volume */}
      <mesh ref={liquidMesh} position={[0, -0.12, 0]}>
        <boxGeometry args={[1.1, 1.14, 0.44]} />
        <meshPhysicalMaterial
          color="#ffd9a8"
          transmission={1}
          thickness={0.9}
          roughness={0.04}
          ior={1.36}
          attenuationColor={liquid}
          attenuationDistance={0.55}
          emissive={liquid}
          emissiveIntensity={0.15}
          specularIntensity={0.6}
          envMapIntensity={1.2}
        />
      </mesh>
      {/* meniscus: a bright, slightly lighter skin where the light catches the surface */}
      <mesh position={[0, 0.452, 0]}>
        <boxGeometry args={[1.1, 0.012, 0.44]} />
        <meshStandardMaterial color="#f2b866" emissive="#c9782a" emissiveIntensity={0.35} metalness={0.2} roughness={0.05} envMapIntensity={2} />
      </mesh>
      {/* dip tube: opaque so it is refracted through the liquid */}
      <mesh position={[0, 0.2, -0.04]}>
        <cylinderGeometry args={[0.014, 0.014, 1.48, 10]} />
        <meshStandardMaterial color="#e8e2d6" roughness={0.25} metalness={0} />
      </mesh>
      {/* heavy glass base (sits below the liquid, refracts the floor and backlight) */}
      <RoundedBox args={[1.2, 0.18, 0.52]} radius={0.05} position={[0, -0.68, 0]}>
        <meshPhysicalMaterial color="#ffffff" transmission={1} thickness={1.4} roughness={0.03} ior={1.52} attenuationColor="#efe6d4" attenuationDistance={2} />
      </RoundedBox>
      {/* glass walls: outer shell + inner wall give visible thickness at the edges */}
      <RoundedBox args={[1.3, 1.6, 0.62]} radius={0.09} smoothness={6} renderOrder={2}>
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.1}
          depthWrite={false}
          roughness={0.02}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0.01}
          envMapIntensity={4}
          specularIntensity={1}
        />
      </RoundedBox>
      <RoundedBox args={[1.17, 1.47, 0.5]} radius={0.05} smoothness={4} renderOrder={1}>
        <meshPhysicalMaterial color="#fffaf0" transparent opacity={0.06} depthWrite={false} roughness={0.05} envMapIntensity={2.4} side={THREE.BackSide} />
      </RoundedBox>      {/* label */}
      <mesh position={[0, -0.05, 0.312]}>
        <planeGeometry args={[0.78, 0.39]} />
        <meshStandardMaterial map={labelTex} metalness={0.35} roughness={0.35} transparent />
      </mesh>
      {/* collar */}
      <mesh position={[0, 0.88, 0]}>
        <cylinderGeometry args={[0.24, 0.26, 0.16, 48]} />
        <Gold />
      </mesh>
      <mesh position={[0, 0.975, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.06, 24]} />
        <meshStandardMaterial color="#d8d4cc" metalness={0.9} roughness={0.25} />
      </mesh>
      {/* atomiser actuator */}
      <group ref={actuator}>
        <mesh position={[0, 1.07, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.16, 40]} />
          <Gold />
        </mesh>
        <mesh position={[0, 1.152, 0]}>
          <cylinderGeometry args={[0.12, 0.13, 0.01, 40]} />
          <meshStandardMaterial color="#0e0e10" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[NOZZLE.x, NOZZLE.y, NOZZLE.z]} quaternion={NOZZLE_Q}>
          <cylinderGeometry args={[0.022, 0.03, 0.03, 16]} />
          <meshStandardMaterial color="#050505" roughness={0.6} />
        </mesh>
      </group>
      {/* cap */}
      <group ref={cap} position={[0, CAP_Y, 0]}>
        <mesh>
          <cylinderGeometry args={[0.3, 0.3, 0.5, 64]} />
          <meshPhysicalMaterial color="#0d0d0f" metalness={0.85} roughness={0.22} clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={1.2} />
        </mesh>
        <mesh position={[0, 0.255, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.02, 64]} />
          <Gold />
        </mesh>
        <mesh position={[0, -0.24, 0]}>
          <cylinderGeometry args={[0.305, 0.305, 0.04, 64]} />
          <Gold />
        </mesh>
      </group>
    </group>
  );
}
