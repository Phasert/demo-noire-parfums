"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { Bottle, type BottleAnim } from "./Bottle";
import { Mist } from "./Mist";
import { Studio } from "./Studio";

export type StoryState = {
  appear: number;
  cam: number;
  cap: number;
  press: number;
  mist: number;
  env: number;
  reveal: number;
};

// client-only module (loaded with ssr:false): lighter particle budget on small screens
const MIST_COUNT = typeof window !== "undefined" && window.innerWidth < 768 ? 2800 : 4800;
const C_DARK =new THREE.Color("#0B0B0D");
const C_EVENING = new THREE.Color("#2a0d15");

function Bokeh({ s }: { s: RefObject<StoryState> }) {
  const mat = useRef<THREE.PointsMaterial>(null);
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const n = 160;
    const p = new Float32Array(n * 3);
    let seed = 99;
    const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < n; i++) {
      p[i * 3] = (r() - 0.5) * 18;
      p[i * 3 + 1] = r() * 6 - 1;
      p[i * 3 + 2] = -4 - r() * 8;
    }
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return g;
  }, []);
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,230,180,1)");
    grd.addColorStop(0.5, "rgba(230,190,120,0.35)");
    grd.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }, []);
  useFrame(() => {
    if (mat.current) mat.current.opacity = s.current.env * 0.9;
  });
  return (
    <points geometry={geom}>
      <pointsMaterial ref={mat} map={tex} size={0.5} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} color="#C6A76B" />
    </points>
  );
}

function Director({ s, liquid }: { s: RefObject<StoryState>; liquid: string }) {
  const group = useRef<THREE.Group>(null);
  const anim = useRef<BottleAnim>({ cap: 0, press: 0 });
  const warm = useRef<THREE.PointLight>(null);
  const bg = useMemo(() => new THREE.Color(), []);
  const look = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const { camera, scene } = state;
    const v = s.current;
    anim.current.cap = v.cap;
    anim.current.press = v.press;
    if (group.current) {
      const a = v.appear;
      group.current.scale.setScalar(0.6 + a * 0.4);
      group.current.position.y = -0.6 + a * 0.6 - v.reveal * 0.1;
      group.current.rotation.y = -0.5 + a * 0.5 + v.reveal * Math.PI * 2 * 0.25 + Math.sin(state.clock.elapsedTime * 0.4) * 0.03;
      group.current.visible = a > 0.01;
      // keep captions (left) clear on wide screens
      group.current.position.x = state.size.width / state.size.height > 1.1 ? 0.9 : 0;
    }
    // camera: wide -> close on the atomiser -> pulled back reveal
    const close = v.cam * (1 - v.reveal);
    const ox = group.current?.position.x ?? 0;
    // portrait screens: pull back and frame the bottle in the upper half (captions sit below)
    const aspect = state.size.width / state.size.height;
    const pk = aspect < 0.9 ? 1.9 : 1;
    const py = aspect < 0.9 ? -1.1 : 0;
    camera.position.set(ox * 0.6 + 0.2 + close * 0.9, 0.5 + close * 0.5 + py, (8 - close * 3.4 - v.reveal * 0.4 + v.env * 0.4) * pk);
    look.set(ox * 0.6 + close * 0.45, 0.35 + close * 0.5 + py, 0);
    camera.lookAt(look);
    bg.copy(C_DARK).lerp(C_EVENING, v.env);
    scene.background = bg;
    if (scene.fog) (scene.fog as THREE.Fog).color.copy(bg);
    if (warm.current) warm.current.intensity = v.env * 25;
  });

  return (
    <>
      <group ref={group}>
        <Bottle anim={anim} liquid={liquid} label="SIGNATURE" />
        <Mist getTime={() => (s.current.mist > 0.001 ? s.current.mist : -1)} count={MIST_COUNT} spread={0.9} />
      </group>
      <pointLight ref={warm} position={[-3, 2.5, -2]} color="#e6a75a" intensity={0} distance={14} />
      <Bokeh s={s} />
    </>
  );
}

export default function StoryScene({
  state,
  liquid,
  active = true,
  onReady,
  onFail,
}: {
  state: RefObject<StoryState>;
  liquid: string;
  active?: boolean;
  onReady?: () => void;
  onFail?: () => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      onCreated={({ gl }) => {
        (gl as THREE.WebGLRenderer & { transmissionResolutionScale?: number }).transmissionResolutionScale = 0.5;
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onFail?.();
        });
        requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()));
      }}
      camera={{ position: [0.2, 0.5, 7.5], fov: 32 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      aria-hidden
    >
      <color attach="background" args={["#0B0B0D"]} />
      <fog attach="fog" args={["#0B0B0D", 8, 20]} />
      <Studio sweep={false} shadow={false} />
      <Director s={state} liquid={liquid} />
    </Canvas>
  );
}
