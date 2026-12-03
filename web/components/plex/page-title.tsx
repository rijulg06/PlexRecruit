import { cn } from "@/lib/utils";

/** Centered bold title with the short gradient bar under it, like plextech.studentorg.berkeley.edu. */
export function PageTitle({
  title,
  subtitle,
  align = "center",
  className,
}: {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3", align === "center" ? "items-center text-center" : "items-start", className)}>
      <h1 className="text-4xl font-extrabold tracking-tight text-heading sm:text-5xl">{title}</h1>
      <span aria-hidden className="h-1 w-12 rounded-full bg-brand-gradient" />
      {subtitle && <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">{subtitle}</p>}
    </div>
  );
}
