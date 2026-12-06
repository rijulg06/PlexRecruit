import { cn } from "@/lib/utils";

/**
 * Faint pastel-orange shapes (circles, squiggles, rounded squares, a star)
 * behind content. Decorative only. Use on Home and empty states, not behind
 * dense lists.
 */
export function ShapesBackground({ className }: { className?: string }) {
  const fill = "#fdba74"; // orange-300
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 800">
        <g fill={fill} fillOpacity="0.18">
          <circle cx="90" cy="520" r="38" />
          <circle cx="1080" cy="660" r="46" />
          <circle cx="640" cy="90" r="30" />
          <circle cx="260" cy="700" r="18" />
          <rect x="1020" y="140" width="70" height="56" rx="16" transform="rotate(28 1055 168)" />
          <rect x="300" y="160" width="64" height="40" rx="14" transform="rotate(32 332 180)" />
          <path d="M210 300 l9 24 25 1 -20 15 7 24 -21 -14 -21 14 7 -24 -20 -15 25 -1z" />
        </g>
        <g fill="none" stroke={fill} strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round">
          <rect x="1110" y="380" width="58" height="58" rx="14" transform="rotate(20 1139 409)" />
          <rect x="940" y="460" width="50" height="50" rx="12" transform="rotate(-18 965 485)" />
          <path d="M60 200 c0 -22 30 -22 30 0 s-50 34 -50 0 s70 -50 70 0" />
          <path d="M960 270 c0 -26 36 -26 36 0 s-58 40 -58 0 s82 -58 82 0" />
          <path d="M1130 600 q16 -14 0 -28" />
        </g>
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
}
