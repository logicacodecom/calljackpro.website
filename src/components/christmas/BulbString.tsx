import { cn } from "@/lib/utils";

const colors = ["#D62839", "#2E8B3E", "#FFCC00", "#FFFFFF"];

/** Decorative strand of Christmas bulbs (red / green / brand yellow / white). */
export function BulbString({ className, count = 24 }: { className?: string; count?: number }) {
  const w = count * 40;
  return (
    <svg
      viewBox={`0 0 ${w} 34`}
      preserveAspectRatio="xMidYMin slice"
      className={cn("block h-6 w-full sm:h-8", className)}
      aria-hidden
      focusable="false"
    >
      <path
        d={Array.from({ length: count }, (_, i) => `${i ? "" : "M0 4 "}Q${i * 40 + 20} 16 ${i * 40 + 40} 4`).join(" ")}
        stroke="#3a3a40"
        strokeWidth="2"
        fill="none"
      />
      {Array.from({ length: count }, (_, i) => {
        const x = i * 40 + 20;
        return (
          <g key={i}>
            <rect x={x - 3} y={8} width={6} height={5} rx={1} fill="#55555c" />
            <ellipse cx={x} cy={20} rx={5.5} ry={8} fill={colors[i % colors.length]} />
            <ellipse cx={x - 1.8} cy={17} rx={1.6} ry={3} fill="#fff" opacity={0.55} />
          </g>
        );
      })}
    </svg>
  );
}
