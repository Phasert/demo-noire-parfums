"use client";

import { Environment, Lightformer, ContactShadows } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Warm, out-of-focus backlight card behind the bottle (as in the campaign still). It is opaque,
 * so the transmissive liquid refracts it and glows amber; its edges fade into the background.
 */
export function Backlight({ color = "#b8641e", bg = "#0B0B0D" }: { color?: string; bg?: string }) {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(128, 118, 0, 128, 128, 128);
    grd.addColorStop(0, color);
    grd.addColorStop(0.35, "#4A1824");
    grd.addColorStop(1, bg);
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [color, bg]);
  return (
    <mesh position={[0, 0.35, -1.8]}>
      <planeGeometry args={[4.6, 4.6]} />
      <meshBasicMaterial map={tex} toneMapped={false} fog={false} />
    </mesh>
  );
}

/** Fully local studio lighting: no HDR downloads — reflections come from Lightformers. */
export function Studio({ accent = "#C6A76B", sweep = true, shadow = true }: { accent?: string; sweep?: boolean; shadow?: boolean }) {
  const rim = useRef<THREE.SpotLight>(null);
  useFrame((state) => {
    if (!sweep || !rim.current) return;
    const t = state.clock.elapsedTime * 0.35;
    rim.current.position.set(Math.sin(t) * 4, 3.2, Math.cos(t) * -3 - 1);
  });
  return (
    <>
      <ambientLight intensity={0.15} />
      <spotLight position={[3, 4, 4]} angle={0.45} penumbra={0.9} intensity={60} color="#fff3dc" />
      <spotLight ref={rim} position={[-3, 3, -3]} angle={0.5} penumbra={1} intensity={45} color={accent} />
      <pointLight position={[-2.5, 0.2, 2]} intensity={4} color="#4A1824" />
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#060607"]} />
        <Lightformer form="rect" intensity={3} position={[0, 4, 2]} scale={[6, 1.2, 1]} rotation-x={Math.PI / 2} />
        {/* tall strip softboxes: crisp vertical highlights on the glass edges */}
        <Lightformer form="rect" intensity={5} position={[-3, 1, 1.5]} scale={[0.35, 6, 1]} rotation-y={Math.PI / 2.6} />
        <Lightformer form="rect" intensity={5} position={[3, 1, 1.5]} scale={[0.35, 6, 1]} rotation-y={-Math.PI / 2.6} />
        <Lightformer form="rect" intensity={1.5} position={[0, 1, 4]} scale={[3, 0.25, 1]} />
        <Lightformer form="ring" intensity={1.6} color={accent} position={[0, 1, -5]} scale={3} />
        <Lightformer form="rect" intensity={1} color="#4A1824" position={[0, -3, 2]} scale={[8, 2, 1]} rotation-x={-Math.PI / 2} />
      </Environment>
      {/* rendered once (frames=1): the bottle never moves on the floor */}
      {shadow && <ContactShadows position={[0, -0.78, 0]} opacity={0.65} scale={6} blur={2.6} far={2} resolution={256} frames={1} color="#000000" />}
    </>
  );
}
