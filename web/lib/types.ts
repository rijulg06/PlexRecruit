/**
 * Front-end data shapes. These mirror the tables in the design doc so the
 * mock data can later be swapped for Supabase queries without touching
 * components. Once Supabase types are generated, map them to these.
 */

export type RoleType = "SWE" | "PM" | "Data" | "Business";
export type InterviewRound = "OA" | "Phone screen" | "Technical" | "Behavioral" | "Final";
export type OpportunityType = "Intern" | "New grad";

export interface Company {
  id: string;
  name: string;
  slug: string;
}

export interface Question {
  id: string;
  questionText: string;
  company: Company;
  roleType: RoleType;
  round: InterviewRound;
  interviewDate?: string; // ISO date
  createdAt: string; // ISO date
  tags?: string[];
  /** Filled in by question matching later ("Is this your question?") */
  matchedKnownQuestion?: { title: string; url: string; difficulty: "Easy" | "Medium" | "Hard" };
}

export interface Referral {
  id: string;
  name: string;
  role: string;
  company: Company;
  gradYear: number;
  contactUrl?: string;
}

export interface Opportunity {
  id: string;
  company: Company;
  title: string;
  location: string;
  type: OpportunityType;
  applyUrl: string;
  datePosted: string; // ISO date
}
