import Link from "next/link";
import { ArrowUpRight, Building2, CalendarDays, Check, MapPin, Sparkles, UserRound } from "lucide-react";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/utils";
import type { Opportunity, Question, Referral } from "@/lib/types";

function CompanyLink({ name, slug }: { name: string; slug: string }) {
  return (
    <Link href={`/companies/${slug}`} className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
      <Building2 className="size-4" />
      {name}
    </Link>
  );
}

/** One logged interview question. */
export function QuestionCard({ question }: { question: Question }) {
  return (
    <Card interactive className="flex h-full flex-col">
      <CardHeader>
        <CompanyLink name={question.company.name} slug={question.company.slug} />
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <CalendarDays className="size-3.5" />
          {formatDate(question.createdAt)}
        </span>
      </CardHeader>
      <p className="text-[15px] leading-relaxed text-foreground">{question.questionText}</p>
      {question.matchedKnownQuestion && (
        <a
          href={question.matchedKnownQuestion.url}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-primary hover:underline"
        >
          <Sparkles className="size-3.5" />
          Matches {question.matchedKnownQuestion.title} · {question.matchedKnownQuestion.difficulty}
        </a>
      )}
      <CardFooter className="mt-auto pt-4">
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="accent">{question.roleType}</Badge>
          <Badge>{question.round}</Badge>
          {question.tags?.map((t) => (
            <Badge key={t} variant="outline">
              {t}
            </Badge>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}

/** One past Plex member who can refer at their company. */
export function ReferralCard({ referral }: { referral: Referral }) {
  const initials = referral.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
  return (
    <Card interactive className="flex h-full flex-col">
      <div className="flex items-center gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-gradient text-base font-bold text-white">
          {initials}
        </span>
        <div className="min-w-0">
          <CardTitle className="truncate">{referral.name}</CardTitle>
          <CardDescription className="truncate">{referral.role}</CardDescription>
        </div>
      </div>
      <CardFooter className="mt-auto pt-4">
        <div className="flex flex-col gap-1 text-sm">
          <CompanyLink name={referral.company.name} slug={referral.company.slug} />
          <span className="text-muted-foreground">Plex alum · Class of {referral.gradYear}</span>
        </div>
        {referral.contactUrl && (
          <Button asChild variant="outline" size="sm">
            <a href={referral.contactUrl} target="_blank" rel="noreferrer">
              <UserRound /> Reach out
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

/** One open role. `applied` / `onToggleApplied` let the parent own state (later: Supabase). */
export function OpportunityCard({
  opportunity,
  hasReferral = false,
  applied = false,
  onToggleApplied,
}: {
  opportunity: Opportunity;
  hasReferral?: boolean;
  applied?: boolean;
  onToggleApplied?: () => void;
}) {
  return (
    <Card interactive className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <CompanyLink name={opportunity.company.name} slug={opportunity.company.slug} />
          <Badge variant={opportunity.type === "Intern" ? "accent" : "default"}>{opportunity.type}</Badge>
          {hasReferral && <Badge variant="gradient">Plex referral</Badge>}
        </div>
        <CardTitle>{opportunity.title}</CardTitle>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" /> {opportunity.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="size-3.5" /> Posted {formatDate(opportunity.datePosted)}
          </span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {onToggleApplied && (
          <Button variant={applied ? "ghost" : "outline"} size="sm" onClick={onToggleApplied} aria-pressed={applied}>
            {applied ? (
              <>
                <Check /> Applied
              </>
            ) : (
              "Mark applied"
            )}
          </Button>
        )}
        <Button asChild variant="gradient" size="sm">
          <a href={opportunity.applyUrl} target="_blank" rel="noreferrer">
            Apply <ArrowUpRight />
          </a>
        </Button>
      </div>
    </Card>
  );
}

/** Loading placeholder shaped like a card. */
export function CardSkeleton() {
  return (
    <Card className="space-y-4">
      <div className="flex justify-between">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-16" />
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
      <div className="flex gap-2 pt-2">
        <Skeleton className="h-5 w-12 rounded-full" />
        <Skeleton className="h-5 w-20 rounded-full" />
      </div>
    </Card>
  );
}
