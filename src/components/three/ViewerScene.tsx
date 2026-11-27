"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useImperativeHandle, useRef, type Ref } from "react";
import * as THREE from "three";
type OrbitControlsImpl = React.ComponentRef<typeof OrbitControls>;
import { Bottle, type BottleAnim } from "./Bottle";
import { Mist } from "./Mist";
import { Backlight, Studio } from "./Studio";

export type ViewerApi = {
  rotate: (dTheta: number, dPhi?: number) => void;
  zoom: (factor: number) => void;
  reset: () => void;
  spray: () => void;
};

const HOME = new THREE.Vector3(0.9, 0.7, 5.9);
const TARGET = new THREE.Vector3(0, 0.3, 0);
const MIN_D = 2.2;
const MAX_D = 7.5;

function Rig({ apiRef, reducedMotion, onSprayEnd, liquid, label }: { apiRef: Ref<ViewerApi>; reducedMotion: boolean; onSprayEnd?: () => void; liquid: string; label: string }) {
  const controls = useRef<OrbitControlsImpl>(null);
  const { camera, clock } = useThree();
  const goal = useRef<THREE.Spherical | null>(null);
  const anim = useRef<BottleAnim>({ cap: 0, press: 0 });
  const spray = useRef({ start: -1, phase: "idle" as "idle" | "cap" | "press" | "mist" | "close" });

  const current = () => {
    const off = camera.position.clone().sub(TARGET);
    return new THREE.Spherical().setFromVector3(off);
  };

  useImperativeHandle(apiRef, () => ({
    rotate(dTheta, dPhi = 0) {
      const s = goal.current ?? current();
      s.theta += dTheta;
      s.phi = THREE.MathUtils.clamp(s.phi + dPhi, 0.35, Math.PI - 0.6);
      goal.current = s;
    },
    zoom(factor) {
      const s = goal.current ?? current();
      s.radius = THREE.MathUtils.clamp(s.radius * factor, MIN_D, MAX_D);
      goal.current = s;
    },
    reset() {
      goal.current = new THREE.Spherical().setFromVector3(HOME.clone().sub(TARGET));
    },
    spray() {
      spray.current = { start: clock.elapsedTime, phase: "cap" };
    },
  }));

  useFrame((_, dt) => {
    const c = controls.current;
    // smooth camera moves for buttons / keyboard
    if (goal.current && c) {
      const s = current();
      const k = reducedMotion ? 1 : 1 - Math.pow(0.0015, dt);
      let dTheta = goal.current.theta - s.theta;
      dTheta = Math.atan2(Math.sin(dTheta), Math.cos(dTheta));
      s.theta += dTheta * k;
      s.phi += (goal.current.phi - s.phi) * k;
      s.radius += (goal.current.radius - s.radius) * k;
      camera.position.copy(new THREE.Vector3().setFromSpherical(s).add(TARGET));
      c.update();
      if (Math.abs(dTheta) < 0.001 && Math.abs(goal.current.radius - s.radius) < 0.002 && Math.abs(goal.current.phi - s.phi) < 0.001) {
        goal.current = null;
      }
    }
    // spray choreography: cap lifts -> atomiser pressed -> mist -> cap returns
    const sp = spray.current;
    if (sp.phase !== "idle") {
      const t = clock.elapsedTime - sp.start;
      const a = anim.current;
      a.cap = THREE.MathUtils.clamp(t / 0.7, 0, 1);
      a.press = t < 0.8 ? 0 : t < 0.95 ? (t - 0.8) / 0.15 : t < 1.35 ? 1 : Math.max(0, 1 - (t - 1.35) / 0.2);
      if (t > 5.5) a.cap = Math.max(0, 1 - (t - 5.5) / 0.8);
      if (t > 6.4) {
        spray.current = { start: -1, phase: "idle" };
        a.cap = 0;
        onSprayEnd?.();
      }
    }
  });

  const mistTime = () => (spray.current.start < 0 ? -1 : clock.elapsedTime - spray.current.start - 0.9);

  return (
    <>
      <OrbitControls
        ref={controls}
        target={TARGET}
        enableDamping
        dampingFactor={0.08}
        enablePan={false}
        minDistance={MIN_D}
        maxDistance={MAX_D}
        minPolarAngle={0.35}
        maxPolarAngle={Math.PI - 0.6}
        onStart={() => (goal.current = null)}
      />
      <Bottle anim={anim} liquid={liquid} label={label} />
      <Mist getTime={mistTime} />
    </>
  );
}

export default function ViewerScene({
  apiRef,
  liquid,
  label,
  reducedMotion,
  onSprayEnd,
  active = true,
  onReady,
  onFail,
}: {
  apiRef: Ref<ViewerApi>;
  liquid: string;
  label: string;
  reducedMotion: boolean;
  onSprayEnd?: () => void;
  /** render frames only while the viewer is near/in view */
  active?: boolean;
  onReady?: () => void;
  onFail?: () => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: HOME.toArray(), fov: 32, near: 0.1, far: 60 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        // the refraction pass only needs a soft, half-resolution image
        (gl as THREE.WebGLRenderer & { transmissionResolutionScale?: number }).transmissionResolutionScale = 0.5;
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onFail?.();
        });
        // first frame rendered -> reveal the canvas over the poster
        requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()));
      }}
      aria-hidden
    >
      <color attach="background" args={["#0B0B0D"]} />
      <fog attach="fog" args={["#0B0B0D", 6, 14]} />
      <Studio sweep={!reducedMotion} />
      <Backlight />
      <Rig apiRef={apiRef} liquid={liquid} label={label} reducedMotion={reducedMotion} onSprayEnd={onSprayEnd} />
    </Canvas>
  );
}
