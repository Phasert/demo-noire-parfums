import { useId } from "react";
import { HIP_HEIGHT, type Pose } from "./rig";

const SKIN = "#c48d66";
const SKIN_SHADE = "#a5714f";
const HAIR = "#1d1511";

type Look = "casual" | "tailored";

const palette = {
  casual: { top: "#6d6863", topShade: "#57524e", sleeve: "#66615c", legs: "#3e4b5e", legsShade: "#334054", shoe: "#d9d4cc", sole: "#9a958e" },
  tailored: { top: "#121215", topShade: "#0a0a0c", sleeve: "#141417", legs: "#141417", legsShade: "#0d0d10", shoe: "#0a0a0a", sole: "#1d1d20" },
};

function Leg({ angle, look, x, back }: { angle: [number, number]; look: Look; x: number; back?: boolean }) {
  const c = palette[look];
  return (
    <g transform={`translate(${x} 0) rotate(${angle[0]})`}>
      <rect x={-16} y={-4} width={32} height={128} rx={14} fill={back ? c.legsShade : c.legs} />
      {look === "casual" && <path d="M-10 70 l8 4 M2 92 l9 -3" stroke="#56647a" strokeWidth={2} />}
      {look === "tailored" && <line x1={4} y1={0} x2={4} y2={120} stroke="#26262b" strokeWidth={1.5} />}
      <g transform={`translate(0 120) rotate(${angle[1]})`}>
        <rect x={-14} y={-6} width={28} height={118} rx={12} fill={back ? c.legsShade : c.legs} />
        {look === "casual" && <rect x={-15} y={92} width={30} height={14} rx={5} fill="#34404f" />}
        <path d="M-15 106 h36 q16 0 16 10 v4 h-52 z" fill={c.shoe} />
        <rect x={-15} y={118} width={52} height={5} rx={2} fill={c.sole} />
        {look === "tailored" && <path d="M10 108 q10 0 16 5" stroke="#3a3a40" strokeWidth={2} fill="none" />}
      </g>
    </g>
  );
}

function Arm({ angle, look, x, back }: { angle: [number, number]; look: Look; x: number; back?: boolean }) {
  const c = palette[look];
  const fill = back ? c.topShade : c.sleeve;
  return (
    <g transform={`translate(${x} -180) rotate(${angle[0]})`}>
      <rect x={-15} y={-10} width={30} height={112} rx={14} fill={fill} />
      <g transform={`translate(0 100) rotate(${angle[1]})`}>
        <rect x={-13} y={-8} width={26} height={96} rx={12} fill={fill} />
        {look === "casual" ? (
          <rect x={-13} y={74} width={26} height={14} rx={6} fill="#5a5550" />
        ) : (
          <rect x={-12} y={78} width={24} height={9} rx={3} fill="#f2eee6" />
        )}
        <ellipse cx={0} cy={98} rx={11} ry={13} fill={back ? SKIN_SHADE : SKIN} />
      </g>
    </g>
  );
}

function Torso({ look }: { look: Look }) {
  const c = palette[look];
  if (look === "casual") {
    return (
      <g>
        {/* hood bunched behind the neck */}
        <path d="M-40 -196 q40 -34 76 0 q-6 22 -38 22 q-30 0 -38 -22z" fill={c.topShade} />
        {/* slouchy hoodie, uneven hem */}
        <path d="M-46 -186 q46 -14 92 0 q10 60 6 120 q2 40 -4 76 q-22 8 -46 2 q-26 8 -50 -4 q-6 -40 -2 -80 q-6 -60 4 -114z" fill={c.top} />
        <path d="M-6 -80 q24 4 44 0 v40 q-22 6 -44 0z" fill={c.topShade} opacity={0.8} />
        <path d="M-2 -178 v38 M14 -178 v32" stroke="#e8e2d8" strokeWidth={2.5} strokeLinecap="round" />
        <path d="M-30 -120 q8 6 20 2 M10 -40 q10 6 22 0" stroke={c.topShade} strokeWidth={3} fill="none" />
        {/* untucked t-shirt */}
        <path d="M-32 4 q16 10 34 4 l-2 10 q-16 4 -30 -4z" fill="#b9b2a7" />
      </g>
    );
  }
  return (
    <g>
      {/* tailored jacket: squared shoulders, suppressed waist */}
      <path d="M-50 -190 q50 -12 100 0 q4 50 -6 96 q-4 30 4 70 l2 50 q-48 10 -96 0 l2 -50 q8 -40 4 -70 q-10 -46 -10 -96z" fill={c.top} />
      {/* shirt V and bow tie */}
      <path d="M-14 -192 h30 l-14 70z" fill="#f4f0e8" />
      <path d="M-10 -186 l11 6 l11 -6 v12 l-11 -6 l-11 6z" fill="#0a0a0a" />
      {/* satin lapels */}
      <path d="M-14 -192 l14 70 l-30 -40 l6 -14 l-8 -8z" fill="#1d1d22" />
      <path d="M16 -192 l-14 70 l30 -40 l-6 -14 l8 -8z" fill="#1d1d22" />
      <circle cx={2} cy={-102} r={3.5} fill="#C6A76B" />
      <circle cx={2} cy={-80} r={3.5} fill="#C6A76B" />
      <path d="M22 -150 l16 -2 l-2 10 l-14 2z" fill="#C6A76B" />
      <path d="M-46 -60 q44 10 92 0" stroke="#222227" strokeWidth={1.5} fill="none" />
    </g>
  );
}

function Head({ tilt, hair, smile }: { tilt: number; hair: number; smile: number }) {
  return (
    <g transform={`translate(4 -246) rotate(${tilt})`}>
      <ellipse cx={4} cy={-6} rx={38} ry={46} fill={SKIN} />
      <path d="M-30 6 q20 30 46 34 q22 -4 28 -30" fill={SKIN_SHADE} opacity={0.35} />
      <ellipse cx={-26} cy={-2} rx={8} ry={12} fill={SKIN_SHADE} />
      {/* eyes, brow, nose, mouth */}
      <ellipse cx={22} cy={-12} rx={4} ry={4.5} fill="#1b120d" />
      <path d={`M14 -24 q9 ${-4 + hair * -2} 18 0`} stroke={HAIR} strokeWidth={4} strokeLinecap="round" fill="none" />
      <path d="M38 -8 q6 10 -2 14" stroke={SKIN_SHADE} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d={`M18 22 q10 ${2 + smile * 6} 20 ${-smile * 4}`} stroke="#7b3b2d" strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* stubble fades as he is groomed */}
      <path d="M-6 18 q22 26 44 4" stroke={HAIR} strokeOpacity={0.18 * (1 - hair)} strokeWidth={10} fill="none" />
      {/* groomed hair */}
      <path d="M-38 -6 q-8 -50 40 -56 q44 -2 48 36 q-6 -12 -18 -14 q-34 -8 -54 6 q-10 8 -16 28z" fill={HAIR} opacity={hair} />
      <path d="M-20 -46 q30 -14 60 -2" stroke="#3a2a20" strokeWidth={3} fill="none" opacity={hair} />
      {/* messy hair */}
      <g opacity={1 - hair}>
        <path d="M-38 -10 q-8 -46 30 -50 q40 -6 50 30 q-6 -2 -10 6 q-6 -14 -14 -4 q-8 -14 -18 -2 q-8 -12 -18 2 q-8 -6 -20 18z" fill={HAIR} />
        <path d="M-20 -52 l-8 -14 M2 -56 l2 -16 M22 -52 l10 -12 M-34 -36 l-14 -6" stroke={HAIR} strokeWidth={6} strokeLinecap="round" />
      </g>
    </g>
  );
}

function Body({ p, look }: { p: Pose; look: Look }) {
  return (
    <g>
      <Leg angle={p.legB} look={look} x={-8} back />
      <g transform={`rotate(${p.lean})`}>
        <Arm angle={p.armB} look={look} x={-28} back />
        <rect x={-6} y={-226} width={22} height={40} fill={SKIN_SHADE} />
        <Torso look={look} />
        <Head tilt={p.head} hair={p.hair} smile={p.smile} />
      </g>
      <Leg angle={p.legF} look={look} x={10} />
      <g transform={`rotate(${p.lean})`}>
        <Arm angle={p.armF} look={look} x={30} />
      </g>
    </g>
  );
}

/**
 * One character, one rig. The tailored outfit is revealed over the SAME body by a clip mask,
 * so identity (face, hair, proportions, pose) is continuous through the transformation.
 */
export function Man({ p }: { p: Pose }) {
  const id = "adrian" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const k = p.outfit;
  const top = HIP_HEIGHT + 10 - k * 600;
  return (
    <g transform={`translate(${p.x} ${p.y - HIP_HEIGHT - p.bob}) scale(${p.facing} 1)`}>
      <defs>
        <clipPath id={`${id}-reveal`} clipPathUnits="userSpaceOnUse">
          <rect x={-300} y={top} width={600} height={700} />
        </clipPath>
        <clipPath id={`${id}-keep`} clipPathUnits="userSpaceOnUse">
          <rect x={-300} y={-400} width={600} height={top + 400} />
        </clipPath>
      </defs>
      <ellipse cx={10} cy={HIP_HEIGHT + 4} rx={80} ry={10} fill="#000" opacity={0.35} />
      {k < 1 && (
        <g clipPath={`url(#${id}-keep)`}>
          <Body p={p} look="casual" />
        </g>
      )}
      {k > 0 && (
        <g clipPath={`url(#${id}-reveal)`}>
          <Body p={p} look="tailored" />
        </g>
      )}
      {k > 0 && k < 1 && <rect x={-120} y={top - 2} width={240} height={4} fill="#C6A76B" opacity={0.85} />}
    </g>
  );
}
