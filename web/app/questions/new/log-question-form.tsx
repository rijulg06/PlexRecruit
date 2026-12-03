"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Company } from "@/lib/types";

const fieldClass =
  "h-11 w-full rounded-xl border border-border bg-background px-3.5 text-[15px] text-foreground outline-none transition focus:border-primary/60 focus:ring-4 focus:ring-ring/20";
const labelClass = "mb-1.5 block text-sm font-semibold text-heading";

/**
 * UI only for now. When Supabase is connected, replace the submit handler
 * with a call to lib/data/questions.ts and add the "Is this your question?" step.
 */
export function LogQuestionForm({ companies }: { companies: Company[] }) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 py-6 text-center">
        <CheckCircle2 className="size-10 text-primary" />
        <h2 className="text-xl font-bold">Looks good</h2>
        <p className="text-muted-foreground">Saving turns on once Supabase is connected.</p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Log another
        </Button>
      </div>
    );
  }

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className={labelClass}>Company</label>
          <select id="company" required className={fieldClass} defaultValue="">
            <option value="" disabled>Choose a company</option>
            {companies.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="role" className={labelClass}>Role type</label>
          <select id="role" required className={fieldClass} defaultValue="">
            <option value="" disabled>Choose a role</option>
            {["SWE", "PM", "Data", "Business"].map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="round" className={labelClass}>Round</label>
          <select id="round" required className={fieldClass} defaultValue="">
            <option value="" disabled>Choose a round</option>
            {["OA", "Phone screen", "Technical", "Behavioral", "Final"].map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="date" className={labelClass}>
            Interview date <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input id="date" type="date" className={fieldClass} />
        </div>
      </div>
      <div>
        <label htmlFor="question" className={labelClass}>The question</label>
        <textarea
          id="question"
          required
          minLength={10}
          rows={5}
          placeholder="Describe it the way the interviewer asked it."
          className={`${fieldClass} h-auto py-3`}
        />
      </div>
      <div className="flex justify-end">
        <Button type="submit" variant="gradient" size="lg">Submit question</Button>
      </div>
    </form>
  );
}
