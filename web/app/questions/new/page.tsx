import type { Metadata } from "next";
import { PageTitle } from "@/components/plex/page-title";
import { Card } from "@/components/ui/card";
import { LogQuestionForm } from "./log-question-form";
import { companies } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Log a question" };

export default function LogQuestionPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8 px-5 pt-14 pb-20">
      <PageTitle title="Log a question" subtitle="Takes under a minute. It helps the next Plex member walk in prepared." />
      <Card className="p-6 sm:p-8">
        <LogQuestionForm companies={Object.values(companies)} />
      </Card>
    </div>
  );
}
