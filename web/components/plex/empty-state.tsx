import { ShapesBackground } from "./shapes-background";
import { cn } from "@/lib/utils";

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative isolate flex flex-col items-center gap-3 overflow-hidden rounded-card border border-dashed border-border px-6 py-16 text-center",
        className,
      )}
    >
      <ShapesBackground />
      <h3 className="text-xl font-bold text-heading">{title}</h3>
      {description && <p className="max-w-md text-muted-foreground">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

/** Small notice shown while pages use lib/mock-data.ts. Remove once Supabase is connected. */
export function SampleDataBanner() {
  return (
    <p className="rounded-xl border border-border bg-muted px-4 py-2.5 text-sm text-muted-foreground">
      Showing <span className="font-semibold text-heading">sample data</span> until Supabase is connected.
    </p>
  );
}
