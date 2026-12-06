import type { Metadata } from "next";
import { Suspense } from "react";
import { Logo } from "@/components/plex/logo";
import { Navbar } from "@/components/plex/navbar";
import { Footer } from "@/components/plex/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Plex Prep", template: "%s · Plex Prep" },
  description: "PlexTech's members-only hub for interview questions, referrals and open roles.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Suspense
          fallback={
            <header className="sticky top-0 z-40 h-16 border-b border-border/70 bg-background/85 backdrop-blur-md">
              <div className="mx-auto flex h-16 max-w-6xl items-center px-5">
                <Logo />
              </div>
            </header>
          }
        >
          <Navbar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
