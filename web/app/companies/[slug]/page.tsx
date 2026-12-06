import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/plex/page-title";
import { CardSkeleton, QuestionCard, ReferralCard } from "@/components/plex/cards";
import { EmptyState, SampleDataBanner } from "@/components/plex/empty-state";
import { companies, mockQuestions, mockReferrals } from "@/lib/mock-data";

/**
 * The page shell renders instantly; company data streams in inside <Suspense>,
 * showing skeleton cards meanwhile. Keep this pattern when the data comes from Supabase.
 */
export default function CompanyPage({ params }: PageProps<"/companies/[slug]">) {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-5 pt-14 pb-20">
      <Suspense fallback={<CompanySkeleton />}>
        <CompanyContent params={params} />
      </Suspense>
    </div>
  );
}

async function CompanyContent({ params }: { params: PageProps<"/companies/[slug]">["params"] }) {
  const { slug } = await params;
  // Later: replace with lib/data/companies.ts (Supabase).
  const company = Object.values(companies).find((c) => c.slug === slug);
  if (!company) notFound();

  const questions = mockQuestions.filter((q) => q.company.id === company.id);
  const referrals = mockReferrals.filter((r) => r.company.id === company.id);

  return (
    <>
      <PageTitle title={company.name} subtitle="Interview process, questions members have seen and Plex alumni who can refer." />
      <SampleDataBanner />
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Interview process</h2>
        <EmptyState
          title="Process summary coming soon"
          description="This fills in once the interview-process scraper is live."
          className="py-10"
        />
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Questions ({questions.length})</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {questions.map((q) => <QuestionCard key={q.id} question={q} />)}
        </div>
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Plex referrals ({referrals.length})</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {referrals.map((r) => <ReferralCard key={r.id} referral={r} />)}
        </div>
      </section>
    </>
  );
}

function CompanySkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
    </div>
  );
}
