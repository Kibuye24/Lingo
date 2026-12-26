import { cn } from "@/lib/cn";

/**
 * Round flag glyphs drawn as SVG — emoji flags don't render on Windows, and
 * these stay crisp at any size. Unknown codes fall back to a neutral disc.
 */
const STRIPES: Record<string, { dir: "v" | "h"; colors: string[] }> = {
  fr: { dir: "v", colors: ["#2B4ACB", "#FFFFFF", "#E63B3F"] },
  nl: { dir: "h", colors: ["#AE1C28", "#FFFFFF", "#21468B"] },
  es: { dir: "h", colors: ["#C60B1E", "#FFC400", "#FFC400", "#C60B1E"] },
  de: { dir: "h", colors: ["#1B1B1B", "#DD0000", "#FFCE00"] },
  it: { dir: "v", colors: ["#009246", "#FFFFFF", "#CE2B37"] },
  // Swahili spans several countries; this follows the reference app's choice.
  sw: { dir: "h", colors: ["#1B1B1B", "#FFFFFF", "#BB0000", "#BB0000", "#FFFFFF", "#006600"] },
};

export default function Flag({ code, className }: { code: string; className?: string }) {
  const { dir, colors } = STRIPES[code] ?? { dir: "h" as const, colors: ["#dfd0f1"] };
  const size = 24 / colors.length;
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-6 shrink-0 rounded-full ring-1 ring-black/5", className)}>
      <defs>
        <clipPath id={`flag-${code}`}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#flag-${code})`}>
        {colors.map((color, i) =>
          dir === "v" ? (
            <rect key={i} x={i * size} y={0} width={size + 0.2} height={24} fill={color} />
          ) : (
            <rect key={i} x={0} y={i * size} width={24} height={size + 0.2} fill={color} />
          )
        )}
      </g>
    </svg>
  );
}
