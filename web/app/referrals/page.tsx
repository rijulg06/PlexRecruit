import type { Metadata } from "next";
import { PageTitle } from "@/components/plex/page-title";
import { ReferralDirectory } from "@/components/plex/lists";
import { SampleDataBanner } from "@/components/plex/empty-state";
import { mockReferrals } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Referrals" };

export default function ReferralsPage() {
  // Later: replace with lib/data/referrals.ts (Supabase).
  const referrals = mockReferrals;
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-5 pt-14 pb-20">
      <PageTitle title="Referrals" subtitle="Past Plex members who've opted in to help. Be specific about the role when you reach out." />
      <SampleDataBanner />
      <ReferralDirectory referrals={referrals} />
    </div>
  );
}
