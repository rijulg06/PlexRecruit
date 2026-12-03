import Link from "next/link";
import { NAV_ITEMS } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-muted/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>PlexTech · Members only</p>
        <nav aria-label="Footer" className="flex gap-5">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-primary">
              {item.label}
            </Link>
          ))}
          <Link href="/styleguide" className="hover:text-primary">
            Styleguide
          </Link>
        </nav>
      </div>
    </footer>
  );
}
