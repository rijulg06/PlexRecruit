"use client";

import { cn } from "@/lib/utils";

/** Single-select row of pill chips. "All" is value null. */
export function FilterChips<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: readonly T[];
  value: T | null;
  onChange: (value: T | null) => void;
  className?: string;
}) {
  const chip = (active: boolean) =>
    cn(
      "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-all duration-150",
      active
        ? "border-primary bg-accent-soft text-primary"
        : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-heading",
    );

  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap items-center gap-2", className)}>
      <span className="mr-1 text-sm font-semibold text-heading">{label}</span>
      <button type="button" aria-pressed={value === null} className={chip(value === null)} onClick={() => onChange(null)}>
        All
      </button>
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          aria-pressed={value === opt}
          className={chip(value === opt)}
          onClick={() => onChange(value === opt ? null : opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
