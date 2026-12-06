import Link from "next/link";
import { BriefcaseBusiness, MessageSquareText, Plus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FadeIn } from "@/components/plex/fade-in";
import { QuestionFeed } from "@/components/plex/lists";
import { SampleDataBanner } from "@/components/plex/empty-state";
import { ShapesBackground } from "@/components/plex/shapes-background";
import { mockOpportunities, mockQuestions, mockReferrals } from "@/lib/mock-data";

export default function HomePage() {
  // Later: replace mock data with lib/data/questions.ts (Supabase).
  const questions = mockQuestions;
  const stats = [
    { label: "Questions logged", value: questions.length, icon: MessageSquareText, href: "/" },
    { label: "Plex referrals", value: mockReferrals.length, icon: Users, href: "/referrals" },
    { label: "Open roles", value: mockOpportunities.length, icon: BriefcaseBusiness, href: "/opportunities" },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <ShapesBackground />
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 pt-16 pb-12 text-center sm:pt-20">
          <FadeIn>
            <span className="rounded-full border border-border bg-background/80 px-3 py-1 text-sm font-semibold text-primary">
              PlexTech members only
            </span>
          </FadeIn>
          <FadeIn delay={0.05}>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-heading sm:text-5xl">
              Prep together. <span className="text-brand-gradient">Get hired together.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Real interview questions from Plex members, referrals from Plex alumni and fresh openings, in one place.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="flex flex-wrap justify-center gap-3">
            <Button asChild variant="gradient" size="lg">
              <Link href="/questions/new">
                <Plus /> Log a question
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/opportunities">Browse open roles</Link>
            </Button>
          </FadeIn>
          <FadeIn delay={0.2} className="mt-4 grid w-full max-w-3xl grid-cols-3 gap-2.5 sm:gap-4">
            {stats.map(({ label, value, icon: Icon, href }) => (
              <Link key={label} href={href} className="block h-full">
                <Card interactive className="flex h-full flex-col items-center gap-2 p-3 text-center sm:flex-row sm:gap-3 sm:p-4 sm:text-left">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-primary sm:size-10">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xl font-extrabold text-heading sm:text-2xl">{value}</span>
                    <span className="text-xs leading-tight text-muted-foreground sm:text-sm">{label}</span>
                  </span>
                </Card>
              </Link>
            ))}
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-6 px-5 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-heading">Recently logged</h2>
            <p className="text-muted-foreground">The newest questions members have seen in interviews.</p>
          </div>
        </div>
        <SampleDataBanner />
        <QuestionFeed questions={questions} />
      </section>
    </>
  );
}
