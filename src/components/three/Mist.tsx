"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { NOZZLE, NOZZLE_DIR } from "./Bottle";

/**
 * GPU mist. Every particle's position is a pure function of spray time `t`,
 * so the effect is deterministic and can be scrubbed forwards AND backwards
 * (used by the ScrollTrigger story) as well as played in real time.
 */
const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uSpread;
  uniform vec3 uOrigin;
  uniform vec3 uDir;
  attribute vec4 aSeed;
  attribute float aBirth;
  varying float vAlpha;
  varying float vHeat;
  void main() {
    float age = uTime - aBirth;
    float life = 2.6 + aSeed.w * 2.8;
    if (age <= 0.0 || age > life) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      return;
    }
    float speed = 2.4 + aSeed.x * 2.6;
    float drag = 2.6;
    float dist = speed * (1.0 - exp(-drag * age)) / drag;
    vec3 jitter = (aSeed.yzw - 0.5);
    vec3 dir = normalize(uDir + jitter * (0.16 + age * 0.22));
    vec3 p = uOrigin + dir * dist;
    // turbulent diffusion that slowly fills the scene
    float ph = aSeed.x * 6.2831;
    p += vec3(sin(age * 1.3 + ph), cos(age * 1.1 + ph * 1.7), sin(age * 0.9 + ph * 2.3)) * 0.18 * age;
    p += jitter * age * uSpread;
    p.y += age * age * 0.05;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = uSize * (0.012 + age * 0.11 + aSeed.y * 0.02);
    gl_PointSize = size * (300.0 / -mv.z);
    float fadeIn = smoothstep(0.0, 0.05, age);
    float fadeOut = 1.0 - smoothstep(life * 0.45, life, age);
    vAlpha = fadeIn * fadeOut * (0.22 + 0.78 * exp(-age * 1.6));
    vHeat = exp(-age * 3.0);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uHot;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vHeat;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = dot(c, c);
    float a = exp(-d * 24.0) * vAlpha * uOpacity;
    if (a < 0.003) discard;
    vec3 col = mix(uColor, uHot, vHeat);
    gl_FragColor = vec4(col, a);
  }
`;

export function Mist({
  getTime,
  count = 4200,
  color = "#f5f0e8",
  hot = "#ffe2a8",
  spread = 0.55,
  emitDuration = 0.55,
}: {
  /** returns seconds since the spray started (negative = idle) */
  getTime: () => number;
  count?: number;
  color?: string;
  hot?: string;
  spread?: number;
  emitDuration?: number;
}) {
  const light = useRef<THREE.PointLight>(null);
  const pts = useRef<THREE.Points>(null);
  const { geometry, material } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const seeds = new Float32Array(count * 4);
    const births = new Float32Array(count);
    const pos = new Float32Array(count * 3);
    // deterministic pseudo-random so scrubbing is stable
    let s = 1234567;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < count; i++) {
      seeds.set([rnd(), rnd(), rnd(), rnd()], i * 4);
      // denser at the start of the burst
      births[i] = Math.pow(i / count, 1.6) * emitDuration;
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));
    g.setAttribute("aBirth", new THREE.BufferAttribute(births, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 50);
    const m = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: -1 },
        uSize: { value: 1 },
        uSpread: { value: spread },
        uOrigin: { value: NOZZLE.clone().add(NOZZLE_DIR.clone().multiplyScalar(0.03)) },
        uDir: { value: NOZZLE_DIR.clone() },
        uColor: { value: new THREE.Color(color) },
        uHot: { value: new THREE.Color(hot) },
        uOpacity: { value: 0.9 },
      },
    });
    return { geometry: g, material: m };
  }, [count, color, hot, spread, emitDuration]);

  useFrame((state) => {
    const t = getTime();
    const m = pts.current?.material as THREE.ShaderMaterial | undefined;
    if (m) {
      m.uniforms.uTime.value = t;
      m.uniforms.uSize.value = state.gl.getPixelRatio();
    }
    if (light.current) {
      // the lit burst at the nozzle
      const flash = t > 0 ? Math.exp(-t * 2.2) * Math.min(1, t * 20) : 0;
      light.current.intensity = flash * 6;
    }
  });

  return (
    <group>
      <points ref={pts} geometry={geometry} material={material} frustumCulled={false} />
      <pointLight
        ref={light}
        position={NOZZLE.clone().add(NOZZLE_DIR.clone().multiplyScalar(0.35)).toArray()}
        color={hot}
        intensity={0}
        distance={3}
        decay={2}
      />
    </group>
  );
}
