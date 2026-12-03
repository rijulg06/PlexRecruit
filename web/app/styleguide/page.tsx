import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { PageTitle } from "@/components/plex/page-title";
import { CardSkeleton, OpportunityCard, QuestionCard, ReferralCard } from "@/components/plex/cards";
import { EmptyState, SampleDataBanner } from "@/components/plex/empty-state";
import { mockOpportunities, mockQuestions, mockReferrals } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Styleguide" };

const colors = [
  { name: "primary", hex: "#EA580C", note: "orange-600 · links, outline buttons", cls: "bg-primary" },
  { name: "accent", hex: "#F97316", note: "orange-500 · highlights", cls: "bg-accent" },
  { name: "accent-soft", hex: "#FFF7ED", note: "orange-50 · tinted fills", cls: "bg-accent-soft" },
  { name: "heading", hex: "#0F172A", note: "slate-900 · titles", cls: "bg-heading" },
  { name: "foreground", hex: "#171717", note: "neutral-900 · body", cls: "bg-foreground" },
  { name: "muted-foreground", hex: "#334155", note: "slate-700 · secondary", cls: "bg-muted-foreground" },
  { name: "muted", hex: "#F8FAFC", note: "slate-50 · panels", cls: "bg-muted" },
  { name: "border", hex: "#E2E8F0", note: "slate-200 · borders", cls: "bg-border" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="border-b border-border pb-2 text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-5 pt-14 pb-20">
      <PageTitle title="Styleguide" subtitle="Every color and component in one place. Matches plextech.studentorg.berkeley.edu." />

      <Section title="Colors">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {colors.map((c) => (
            <Card key={c.name} className="overflow-hidden p-0">
              <div className={`h-16 border-b border-border ${c.cls}`} />
              <div className="p-3">
                <p className="font-semibold text-heading">{c.name}</p>
                <p className="font-mono text-xs text-muted-foreground">{c.hex}</p>
                <p className="text-xs text-muted-foreground">{c.note}</p>
              </div>
            </Card>
          ))}
          <Card className="col-span-2 overflow-hidden p-0 sm:col-span-4">
            <div className="h-16 bg-brand-gradient" />
            <div className="p-3">
              <p className="font-semibold text-heading">brand gradient</p>
              <p className="font-mono text-xs text-muted-foreground">#FB923C → #EC4899 → #9333EA</p>
            </div>
          </Card>
        </div>
      </Section>

      <Section title="Type · DM Sans">
        <div className="space-y-3">
          <p className="text-5xl font-extrabold text-heading">Heading 1 · 48 / 800</p>
          <p className="text-2xl font-bold text-heading">Heading 2 · 24 / 700</p>
          <p className="text-base font-semibold text-heading">Nav link · 16 / 600</p>
          <p className="text-base">Body text · 16 / 400. Real interview questions from Plex members.</p>
          <p className="text-sm text-muted-foreground">Secondary text · 14 / 400</p>
          <p className="text-3xl font-extrabold">
            Gradient <span className="text-brand-gradient">text accent</span>
          </p>
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="gradient" size="lg"><Plus /> Log a question</Button>
          <Button variant="gradient">Gradient</Button>
          <Button variant="outline">Outline pill</Button>
          <Button variant="outline" size="sm">Small outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button variant="outline" disabled>Disabled</Button>
        </div>
      </Section>

      <Section title="Badges">
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="accent">Accent</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="gradient">Plex referral</Badge>
        </div>
      </Section>

      <Section title="Page title">
        <Card className="py-10">
          <PageTitle title="Opportunities" subtitle="Centered title with the gradient bar underneath." />
        </Card>
      </Section>

      <Section title="Cards">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Card interactive>
            <CardTitle>Base card</CardTitle>
            <CardDescription>White, rounded, soft shadow. Hover to lift.</CardDescription>
          </Card>
          <QuestionCard question={mockQuestions[0]} />
          <ReferralCard referral={mockReferrals[0]} />
        </div>
        <OpportunityCard opportunity={mockOpportunities[0]} hasReferral />
      </Section>

      <Section title="Loading · empty · notices">
        <div className="grid gap-5 sm:grid-cols-3">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
        <EmptyState
          title="No questions yet"
          description="The shapes background shows behind empty states."
          action={<Button variant="gradient"><Plus /> Log the first one</Button>}
        />
        <SampleDataBanner />
      </Section>
    </div>
  );
}
