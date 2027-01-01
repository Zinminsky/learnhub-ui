import type { Level } from "@/lib/schemas";

const levelStyles: Record<Level, string> = {
  beginner: "bg-emerald-100 text-emerald-900",
  intermediate: "bg-amber-100 text-amber-900",
  advanced: "bg-rose-100 text-rose-900",
  expert: "bg-violet-100 text-violet-900",
};

const levelLabels: Record<Level, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  expert: "Expert",
};

/**
 * `Record<Level, string>` means: if you add a new level to the schema,
 * TypeScript forces you to add a style and label here too.
 */
export function LevelBadge({ level }: { level: Level }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${levelStyles[level]}`}>
      {levelLabels[level]}
    </span>
  );
}
