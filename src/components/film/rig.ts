// Timeline + forward-kinematics for the single rigged character "Adrian".
export const DURATION = 34;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const ease = (k: number) => k * k * (3 - 2 * k);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const es = (t: number, a: number, b: number) => ease(seg(t, a, b));

export const scenes = [
  { id: "A", start: 0, label: "A · Before" },
  { id: "B", start: 5, label: "B · The spray" },
  { id: "C", start: 10, label: "C · The mist" },
  { id: "D", start: 13, label: "D · Transformation" },
  { id: "E", start: 17, label: "E · The entrance" },
  { id: "F", start: 23, label: "F · Noticed" },
  { id: "End", start: 29, label: "Finale" },
] as const;

export const cues = [
  { start: 0, end: 5, text: "[Night. A small apartment. Adrian, in a creased hoodie, waits — shoulders low, hair unkempt.]" },
  { start: 5, end: 10, text: "[Adrian crosses the room, picks up NOIRÉ SIGNATURE and sprays once.]" },
  { start: 10, end: 13, text: "[A lit mist fills the room.]" },
  { start: 13, end: 17, text: "[As it clears, his clothes are a tailored evening suit.]" },
  { start: 17, end: 23, text: "[Adrian straightens and walks into a candlelit evening reception.]" },
  { start: 23, end: 24.4, text: "[Guests turn as he passes.]" },
  { start: 24.4, end: 26.6, text: "CAMILLE (a guest): “You smell incredible.”", speaker: "Camille" },
  { start: 26.6, end: 29, text: "MARCUS (a guest): “What fragrance is that?”", speaker: "Marcus" },
  { start: 29, end: 34.1, text: "One Spray. A Different Presence." },
];

export type Pose = {
  x: number;
  y: number; // ground line
  lean: number; // deg, + = forward hunch
  head: number; // deg tilt, + = looking down
  armF: [number, number]; // front arm upper/fore (deg)
  armB: [number, number];
  legF: [number, number]; // thigh / knee
  legB: [number, number];
  bob: number;
  outfit: number; // 0 casual -> 1 tailored
  hair: number; // 0 messy -> 1 groomed
  smile: number;
  holding: boolean;
  facing: 1 | -1;
};

const LEG = 240;

function walk(t: number, t0: number, speed = 1.8, amp = 1) {
  const ph = (t - t0) * speed * Math.PI * 2;
  const s = Math.sin(ph);
  const c = Math.cos(ph);
  return {
    legF: [-s * 24 * amp, Math.max(0, c) * 32 * amp] as [number, number],
    legB: [s * 24 * amp, Math.max(0, -c) * 32 * amp] as [number, number],
    armF: [s * 16 * amp, -8 * amp] as [number, number],
    armB: [-s * 16 * amp, -8 * amp] as [number, number],
    bob: Math.abs(c) * 6 * amp,
  };
}

export function poseAt(t: number): Pose {
  const breathe = Math.sin(t * 1.6) * 0.8;
  const p: Pose = {
    x: 520,
    y: 760,
    lean: 9 + breathe,
    head: 14,
    armF: [6, 6],
    armB: [-4, 4],
    legF: [-3, 2],
    legB: [4, 2],
    bob: 0,
    outfit: 0,
    hair: 0,
    smile: 0,
    holding: false,
    facing: 1,
  };

  // A: glance at the bottle
  p.head = lerp(14, 4, es(t, 3, 4.2));

  // B: walk to table 5..7
  if (t >= 5 && t < 7) {
    const k = es(t, 5, 7);
    p.x = lerp(520, 760, k);
    const w = walk(t, 5, 1.4, 0.8 * Math.sin(Math.PI * seg(t, 5, 7)) + 0.2);
    Object.assign(p, { legF: w.legF, legB: w.legB, armB: w.armB, bob: w.bob });
    p.armF = [w.armF[0] + 4, 6];
  }
  if (t >= 7) p.x = 760;
  // reach 7..7.8 then lift to neck 8..8.8, hold+spray to 9.6, lower to 10.4
  if (t >= 7 && t < 13) {
    const reach = es(t, 7, 7.8);
    const lift = es(t, 8, 8.8);
    const lower = es(t, 9.6, 10.4);
    let up = lerp(6, -55, reach);
    let fore = lerp(6, 20, reach);
    up = lerp(up, -100, lift);
    fore = lerp(fore, -147, lift);
    up = lerp(up, 4, lower);
    fore = lerp(fore, 8, lower);
    p.armF = [up, fore];
    p.head = lerp(lerp(4, 10, reach), -6, lift);
    p.head = lerp(p.head, 2, lower);
    p.lean = lerp(9, 4, lift);
    p.holding = t >= 7.8 && t < 10.4;
  }
  // D: outfit + hair + posture
  p.outfit = es(t, 13, 16);
  p.hair = es(t, 13.4, 16);
  if (t >= 13) {
    const up = es(t, 14.8, 16.8);
    p.lean = lerp(4, -2, up) + breathe * 0.5;
    p.head = lerp(2, -3, up);
    p.armF = [lerp(4, 2, up), lerp(8, 10, up)];
    p.armB = [-4, 6];
    p.smile = es(t, 16, 17) * 0.4;
  }
  // E: teleport under the mist sweep, then confident walk 18.6..22.6
  if (t >= 18.2) {
    const k = seg(t, 18.6, 22.6);
    p.x = lerp(160, 700, k);
    if (t < 22.6) {
      const w = walk(t, 18.6, 1.15, 1);
      Object.assign(p, { legF: w.legF, legB: w.legB, armF: [w.armF[0], 10], armB: w.armB, bob: w.bob });
      p.lean = -2;
    }
    p.head = -3;
  }
  // F: noticed — slight nod and smile
  if (t >= 23) {
    p.x = 700;
    p.head = -3 + Math.sin(seg(t, 26.6, 27.6) * Math.PI) * 6;
    p.smile = lerp(0.4, 1, es(t, 24.8, 25.8));
    p.armF = [-6, -20];
  }
  return p;
}

type V = { x: number; y: number };
const rot = (v: V, deg: number): V => {
  const r = (deg * Math.PI) / 180;
  return { x: v.x * Math.cos(r) - v.y * Math.sin(r), y: v.x * Math.sin(r) + v.y * Math.cos(r) };
};

/** World position of the front hand (for the bottle) */
export function frontHand(p: Pose): V {
  const hip = { x: p.x, y: p.y - LEG - p.bob };
  const shoulder = rot({ x: 30, y: -180 }, p.lean);
  const a1 = p.lean + p.armF[0];
  const elbow = rot({ x: 0, y: 100 }, a1);
  const hand = rot({ x: 0, y: 95 }, a1 + p.armF[1]);
  return { x: hip.x + shoulder.x + elbow.x + hand.x, y: hip.y + shoulder.y + elbow.y + hand.y };
}

export function neck(p: Pose): V {
  const hip = { x: p.x, y: p.y - LEG - p.bob };
  const n = rot({ x: 8, y: -215 }, p.lean);
  return { x: hip.x + n.x, y: hip.y + n.y };
}

export const HIP_HEIGHT = LEG;
