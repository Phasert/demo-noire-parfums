import type { Product } from "@/lib/products";

/**
 * Original vector product photography: studio-lit bottle illustration rendered locally as SVG.
 * Each fragrance gets its own liquid colour, glow, cap form and backdrop.
 */
export function ProductArt({
  product,
  className,
  capOff = false,
  label = true,
}: {
  product: Pick<Product, "slug" | "name" | "liquid" | "glow" | "backdrop" | "featured">;
  className?: string;
  capOff?: boolean;
  label?: boolean;
}) {
  const id = product.slug;
  const capStyle = product.featured % 3; // 0 tall, 1 square, 2 faceted
  const short = product.name.replace("NOIRÉ ", "");
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role="img"
      aria-label={`${product.name} bottle, studio photograph style illustration (fictional product)`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`bg-${id}`} cx="50%" cy="38%" r="75%">
          <stop offset="0" stopColor={product.glow} stopOpacity="0.38" />
          <stop offset="0.45" stopColor={product.backdrop} />
          <stop offset="1" stopColor="#060607" />
        </radialGradient>
        <linearGradient id={`beam-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6e2" stopOpacity="0.22" />
          <stop offset="1" stopColor="#fff6e2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`glass-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.32" />
          <stop offset="0.08" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.02" />
          <stop offset="0.9" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={`liq-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={product.glow} stopOpacity="0.95" />
          <stop offset="0.55" stopColor={product.liquid} />
          <stop offset="1" stopColor="#050505" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`gold-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6e5426" />
          <stop offset="0.25" stopColor="#f3dfa8" />
          <stop offset="0.5" stopColor="#c6a76b" />
          <stop offset="0.78" stopColor="#8a6a33" />
          <stop offset="1" stopColor="#e7cf92" />
        </linearGradient>
        <linearGradient id={`cap-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#050505" />
          <stop offset="0.3" stopColor="#3a3a3e" />
          <stop offset="0.55" stopColor="#0d0d0f" />
          <stop offset="1" stopColor="#2b2b2f" />
        </linearGradient>
        <radialGradient id={`floor-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={product.glow} stopOpacity="0.35" />
          <stop offset="1" stopColor={product.glow} stopOpacity="0" />
        </radialGradient>
        <filter id={`blur-${id}`}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect width="400" height="500" fill={`url(#bg-${id})`} />
      <polygon points="150,0 250,0 330,500 70,500" fill={`url(#beam-${id})`} />
      {/* floor */}
      <ellipse cx="200" cy="420" rx="150" ry="22" fill={`url(#floor-${id})`} />
      <ellipse cx="200" cy="414" rx="92" ry="8" fill="#000" opacity="0.6" filter={`url(#blur-${id})`} />
      {/* reflection */}
      <g opacity="0.12" transform="translate(0 828) scale(1 -1)">
        <rect x="118" y="230" width="164" height="182" rx="14" fill={product.liquid} />
      </g>
      {/* bottle body */}
      <rect x="112" y="210" width="176" height="204" rx="16" fill="#0a0a0c" opacity="0.55" />
      <rect x="124" y="236" width="152" height="166" rx="8" fill={`url(#liq-${id})`} />
      <rect x="124" y="236" width="152" height="10" fill="#fff" opacity="0.12" />
      <rect x="112" y="210" width="176" height="204" rx="16" fill={`url(#glass-${id})`} stroke="#ffffff" strokeOpacity="0.28" />
      <rect x="120" y="218" width="6" height="186" rx="3" fill="#fff" opacity="0.35" />
      <rect x="272" y="226" width="3" height="170" rx="1.5" fill="#fff" opacity="0.25" />
      {label && (
        <g>
          <rect x="146" y="300" width="108" height="54" fill="#0b0b0d" opacity="0.72" />
          <rect x="146" y="300" width="108" height="54" fill="none" stroke={`url(#gold-${id})`} strokeWidth="1" />
          <text x="200" y="322" textAnchor="middle" fill="#e9d6a6" fontFamily="Didot, Georgia, serif" fontSize="15" letterSpacing="4">
            NOIRÉ
          </text>
          <text x="200" y="342" textAnchor="middle" fill="#c6a76b" fontFamily="Arial, sans-serif" fontSize="7.5" letterSpacing="3">
            {short}
          </text>
        </g>
      )}
      {/* neck & collar */}
      <rect x="178" y="186" width="44" height="26" fill={`url(#gold-${id})`} />
      <rect x="186" y="172" width="28" height="16" fill={`url(#gold-${id})`} />
      <rect x="194" y="160" width="12" height="14" rx="2" fill="#d7d2c9" />
      {/* cap */}
      <g transform={capOff ? "translate(70 -60) rotate(14 200 120)" : undefined}>
        {capStyle === 0 && (
          <>
            <rect x="166" y="70" width="68" height="118" rx="4" fill={`url(#cap-${id})`} />
            <rect x="166" y="176" width="68" height="12" fill={`url(#gold-${id})`} />
          </>
        )}
        {capStyle === 1 && (
          <>
            <rect x="156" y="104" width="88" height="84" rx="6" fill={`url(#gold-${id})`} />
            <rect x="162" y="110" width="76" height="72" rx="4" fill={`url(#cap-${id})`} opacity="0.55" />
          </>
        )}
        {capStyle === 2 && (
          <>
            <polygon points="170,86 230,86 246,188 154,188" fill={`url(#cap-${id})`} />
            <polygon points="170,86 230,86 222,96 178,96" fill={`url(#gold-${id})`} />
            <rect x="154" y="180" width="92" height="8" fill={`url(#gold-${id})`} />
          </>
        )}
      </g>
    </svg>
  );
}
