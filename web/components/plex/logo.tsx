import Link from "next/link";
import { cn } from "@/lib/utils";

/** Placeholder mark until we drop in the official PlexTech logo file (public/logo.svg). */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)} aria-label="Plex Prep home">
      <span className="grid size-9 place-items-center rounded-xl bg-brand-gradient text-lg font-extrabold text-white shadow-card">
        P
      </span>
      <span className="text-lg font-extrabold tracking-tight text-heading">
        Plex <span className="text-brand-gradient">Prep</span>
      </span>
    </Link>
  );
}
