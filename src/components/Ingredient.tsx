import type { IngredientKind } from "@/lib/products";

const tints: Record<string, string> = {
  Bergamot: "#c8c24a", Mandarin: "#e88a2a", Grapefruit: "#e8735a", "Black Pepper": "#3a2f2a", "Pink Pepper": "#c2566b",
  Cardamom: "#8da05a", Saffron: "#c8501e", Cinnamon: "#8a4a22", Ginger: "#d4a85a", Lavender: "#8a78c0",
  Iris: "#7a6fb0", "Damask Rose": "#b0304a", Neroli: "#f2ead8", Orris: "#b9a4cf", Vanilla: "#e9d9b0",
  Vetiver: "#6b7a3a", "Violet Leaf": "#4d6b3a", "Clary Sage": "#8ea07a", Geranium: "#5e8a4a", Cedarwood: "#a0683a",
  Sandalwood: "#c08a5a", Oud: "#4a2a1a", Amberwood: "#b0702a", "Guaiac Wood": "#7a4a2a", "White Cedar": "#d8c0a0",
  Incense: "#9a948c", "Birch Smoke": "#6a625a", "White Musk": "#e8e2d8", "Clean Musk": "#f0ece4",
  "Tonka Bean": "#5a3420", "Ambergris Accord": "#c8a878", Labdanum: "#8a5020", Benzoin: "#c08040", "Suede Accord": "#9a6a4a",
  Juniper: "#3a4a7a", Plum: "#5a2050",
};

/** Small original botanical illustrations, drawn per ingredient family and tinted per note. */
export function Ingredient({ name, kind, className }: { name: string; kind: IngredientKind; className?: string }) {
  const c = tints[name] ?? "#C6A76B";
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label={`${name} illustration`}>
      <defs>
        <radialGradient id={`ig-${name.replace(/\W/g, "")}`} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.35" stopColor={c} />
          <stop offset="1" stopColor="#000" stopOpacity="0.7" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="58" fill="#0f0e11" stroke="#C6A76B" strokeOpacity="0.25" />
      <Shape kind={kind} fill={`url(#ig-${name.replace(/\W/g, "")})`} c={c} />
    </svg>
  );
}

function Shape({ kind, fill, c }: { kind: IngredientKind; fill: string; c: string }) {
  switch (kind) {
    case "citrus":
      return (
        <g>
          <circle cx="60" cy="62" r="32" fill={fill} />
          <circle cx="60" cy="62" r="24" fill="#f6eed2" opacity="0.85" />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M60 62 L60 40 A22 22 0 0 1 75.5 46.4 Z" fill={c} opacity="0.8" transform={`rotate(${i * 45} 60 62)`} />
          ))}
          <path d="M66 26 q14 -8 20 4 q-12 4 -20 -4z" fill="#5a7a3a" />
        </g>
      );
    case "spice":
      return (
        <g>
          {[[44, 52], [66, 46], [56, 70], [76, 68], [40, 76], [62, 88]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={9 + (i % 2) * 2} fill={fill} />
          ))}
          <path d="M30 92 q30 -50 66 -62" stroke={c} strokeWidth="2" fill="none" opacity="0.6" />
        </g>
      );
    case "floral":
      return (
        <g>
          {Array.from({ length: 6 }, (_, i) => (
            <ellipse key={i} cx="60" cy="40" rx="11" ry="20" fill={fill} transform={`rotate(${i * 60} 60 60)`} />
          ))}
          <circle cx="60" cy="60" r="8" fill="#e8c77a" />
        </g>
      );
    case "wood":
      return (
        <g>
          <rect x="26" y="40" width="68" height="40" rx="20" fill={fill} />
          <ellipse cx="88" cy="60" rx="10" ry="20" fill="#d8b48a" />
          <ellipse cx="88" cy="60" rx="6" ry="12" fill="none" stroke={c} strokeWidth="1.5" />
          <ellipse cx="88" cy="60" rx="2.5" ry="5" fill="none" stroke={c} strokeWidth="1.5" />
          <path d="M34 50 h40 M38 68 h34" stroke="#000" strokeOpacity="0.3" strokeWidth="2" />
        </g>
      );
    case "resin":
      return (
        <g>
          <path d="M60 24 q26 34 22 54 q-4 20 -22 20 q-18 0 -22 -20 q-4 -20 22 -54z" fill={fill} />
          <ellipse cx="52" cy="66" rx="5" ry="9" fill="#fff" opacity="0.35" />
          <circle cx="86" cy="90" r="8" fill={fill} />
        </g>
      );
    case "leaf":
      return (
        <g>
          <path d="M28 92 q6 -60 64 -64 q-4 58 -64 64z" fill={fill} />
          <path d="M30 90 q24 -30 58 -58" stroke="#e8e2c0" strokeOpacity="0.5" strokeWidth="2" fill="none" />
          <path d="M48 72 l-4 -14 M60 60 l-2 -16 M70 50 l12 -2" stroke="#e8e2c0" strokeOpacity="0.4" strokeWidth="1.5" />
        </g>
      );
    case "smoke":
      return (
        <g fill="none" stroke={c} strokeLinecap="round">
          <path d="M60 96 q-16 -16 0 -32 q16 -16 0 -34" strokeWidth="6" opacity="0.8" />
          <path d="M44 92 q-10 -14 2 -26 q12 -12 2 -26" strokeWidth="4" opacity="0.5" />
          <path d="M76 92 q10 -14 -2 -26 q-12 -12 -2 -26" strokeWidth="4" opacity="0.5" />
        </g>
      );
    case "fruit":
      return (
        <g>
          <circle cx="50" cy="66" r="20" fill={fill} />
          <circle cx="72" cy="58" r="18" fill={fill} />
          <path d="M62 40 q4 -12 14 -14" stroke="#5a7a3a" strokeWidth="3" fill="none" />
        </g>
      );
  }
}
