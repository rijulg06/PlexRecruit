"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { FilterChips } from "./filter-chips";
import { EmptyState } from "./empty-state";
import { OpportunityCard, QuestionCard, ReferralCard } from "./cards";
import type {
  InterviewRound,
  Opportunity,
  OpportunityType,
  Question,
  Referral,
  RoleType,
} from "@/lib/types";

const ROLE_TYPES = ["SWE", "PM", "Data", "Business"] as const satisfies readonly RoleType[];
const ROUNDS = ["OA", "Phone screen", "Technical", "Behavioral", "Final"] as const satisfies readonly InterviewRound[];
const OPP_TYPES = ["Intern", "New grad"] as const satisfies readonly OpportunityType[];

/** Animates items in and out as filters change. */
function AnimatedGrid<T extends { id: string }>({
  items,
  render,
  className,
}: {
  items: T[];
  render: (item: T) => React.ReactNode;
  className: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div layout={!reduce} className={className}>
      <AnimatePresence mode="popLayout">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            layout={!reduce}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, delay: reduce ? 0 : Math.min(i, 8) * 0.04 }}
          >
            {render(item)}
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

function SearchInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <label className="relative block w-full sm:max-w-sm">
      <span className="sr-only">{placeholder}</span>
      <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-full border border-border bg-background pr-4 pl-10 text-[15px] text-foreground shadow-card outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/60 focus:ring-4 focus:ring-ring/20"
      />
    </label>
  );
}

/** Home: newest questions with role and round filters. */
export function QuestionFeed({ questions }: { questions: Question[] }) {
  const [role, setRole] = useState<RoleType | null>(null);
  const [round, setRound] = useState<InterviewRound | null>(null);

  const filtered = useMemo(
    () =>
      [...questions]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .filter((q) => (!role || q.roleType === role) && (!round || q.round === round)),
    [questions, role, round],
  );

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <FilterChips label="Role" options={ROLE_TYPES} value={role} onChange={setRole} />
        <FilterChips label="Round" options={ROUNDS} value={round} onChange={setRound} />
      </div>
      {filtered.length === 0 ? (
        <EmptyState
          title="No questions match yet"
          description="Be the first to log one for this role and round."
          action={
            <Button asChild variant="gradient">
              <Link href="/questions/new">
                <Plus /> Log a question
              </Link>
            </Button>
          }
        />
      ) : (
        <AnimatedGrid
          items={filtered}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          render={(q) => <QuestionCard question={q} />}
        />
      )}
    </div>
  );
}

/** Referrals: search by name/company/role, filter by company. */
export function ReferralDirectory({ referrals }: { referrals: Referral[] }) {
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState<string | null>(null);
  const companyNames = useMemo(
    () => [...new Set(referrals.map((r) => r.company.name))].sort(),
    [referrals],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return referrals.filter(
      (r) =>
        (!company || r.company.name === company) &&
        (!q || [r.name, r.role, r.company.name].some((s) => s.toLowerCase().includes(q))),
    );
  }, [referrals, query, company]);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <SearchInput value={query} onChange={setQuery} placeholder="Search by name, role or company" />
        <FilterChips label="Company" options={companyNames} value={company} onChange={setCompany} />
      </div>
      {filtered.length === 0 ? (
        <EmptyState
          title="No Plex alumni found"
          description="Try a different name or company. Know someone who should be here? Ask them to add themselves."
        />
      ) : (
        <AnimatedGrid
          items={filtered}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          render={(r) => <ReferralCard referral={r} />}
        />
      )}
    </div>
  );
}

/** Opportunities: filter by type; "Mark applied" kept in local state for now (later: Supabase). */
export function OpportunityList({
  opportunities,
  companyIdsWithReferrals = [],
}: {
  opportunities: Opportunity[];
  companyIdsWithReferrals?: string[];
}) {
  const [type, setType] = useState<OpportunityType | null>(null);
  const [applied, setApplied] = useState<Set<string>>(new Set());
  const withReferral = useMemo(() => new Set(companyIdsWithReferrals), [companyIdsWithReferrals]);

  const filtered = useMemo(
    () =>
      [...opportunities]
        .sort((a, b) => b.datePosted.localeCompare(a.datePosted))
        .filter((o) => !type || o.type === type),
    [opportunities, type],
  );

  const toggle = (id: string) =>
    setApplied((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterChips label="Type" options={OPP_TYPES} value={type} onChange={setType} />
        <p className="text-sm text-muted-foreground">
          {filtered.length} open {filtered.length === 1 ? "role" : "roles"} · {applied.size} applied
        </p>
      </div>
      {filtered.length === 0 ? (
        <EmptyState title="No roles here yet" description="New openings are added every day. Check back soon." />
      ) : (
        <AnimatedGrid
          items={filtered}
          className="flex flex-col gap-4"
          render={(o) => (
            <OpportunityCard
              opportunity={o}
              hasReferral={withReferral.has(o.company.id)}
              applied={applied.has(o.id)}
              onToggleApplied={() => toggle(o.id)}
            />
          )}
        />
      )}
    </div>
  );
}
