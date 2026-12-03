import type { Metadata } from "next";
import { PageTitle } from "@/components/plex/page-title";
import { OpportunityList } from "@/components/plex/lists";
import { SampleDataBanner } from "@/components/plex/empty-state";
import { companiesWithReferrals, mockOpportunities } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Opportunities" };

export default function OpportunitiesPage() {
  // Later: replace with lib/data/opportunities.ts (Supabase, filled by the scraper).
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-5 pt-14 pb-20">
      <PageTitle title="Opportunities" subtitle="Internship and new-grad roles, updated daily. Look for the Plex referral badge." />
      <SampleDataBanner />
      <OpportunityList opportunities={mockOpportunities} companyIdsWithReferrals={[...companiesWithReferrals]} />
    </div>
  );
}
