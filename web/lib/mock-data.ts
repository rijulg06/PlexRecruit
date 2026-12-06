/**
 * SAMPLE DATA ONLY — every name, question and job below is made up for UI work.
 * When Supabase is connected, pages should get data from lib/data/* instead,
 * and this file stays only for /styleguide.
 */
import type { Company, Opportunity, Question, Referral } from "./types";

export const companies: Record<string, Company> = {
  google: { id: "c1", name: "Google", slug: "google" },
  stripe: { id: "c2", name: "Stripe", slug: "stripe" },
  meta: { id: "c3", name: "Meta", slug: "meta" },
  databricks: { id: "c4", name: "Databricks", slug: "databricks" },
  jpm: { id: "c5", name: "JPMorgan Chase", slug: "jpmorgan-chase" },
  figma: { id: "c6", name: "Figma", slug: "figma" },
  notion: { id: "c7", name: "Notion", slug: "notion" },
};

export const mockQuestions: Question[] = [
  {
    id: "q1",
    questionText: "Given an array of integers and a target, return the indices of two numbers that add up to the target.",
    company: companies.google,
    roleType: "SWE",
    round: "Phone screen",
    createdAt: "2026-12-02",
    tags: ["arrays", "hash map"],
    matchedKnownQuestion: { title: "Two Sum", url: "https://leetcode.com/problems/two-sum/", difficulty: "Easy" },
  },
  {
    id: "q2",
    questionText: "Design a rate limiter for a public payments API. Walk through how you'd handle bursts.",
    company: companies.stripe,
    roleType: "SWE",
    round: "Technical",
    createdAt: "2026-12-01",
    tags: ["system design"],
  },
  {
    id: "q3",
    questionText: "Tell me about a time you disagreed with a teammate and how you resolved it.",
    company: companies.meta,
    roleType: "PM",
    round: "Behavioral",
    createdAt: "2026-11-30",
  },
  {
    id: "q4",
    questionText: "Write a SQL query that returns each user's longest streak of consecutive active days.",
    company: companies.databricks,
    roleType: "Data",
    round: "OA",
    createdAt: "2026-11-29",
    tags: ["SQL", "window functions"],
  },
  {
    id: "q5",
    questionText: "Walk me through a DCF. What would make you change your discount rate?",
    company: companies.jpm,
    roleType: "Business",
    round: "Final",
    createdAt: "2026-11-27",
  },
  {
    id: "q6",
    questionText: "Merge overlapping intervals in a list of meeting times.",
    company: companies.figma,
    roleType: "SWE",
    round: "Technical",
    createdAt: "2026-11-25",
    tags: ["sorting", "intervals"],
    matchedKnownQuestion: { title: "Merge Intervals", url: "https://leetcode.com/problems/merge-intervals/", difficulty: "Medium" },
  },
];

export const mockReferrals: Referral[] = [
  { id: "r1", name: "Jordan Lee", role: "Software Engineer", company: companies.google, gradYear: 2025, contactUrl: "#" },
  { id: "r2", name: "Priya Shah", role: "Product Manager", company: companies.meta, gradYear: 2024, contactUrl: "#" },
  { id: "r3", name: "Marcus Wu", role: "Data Scientist", company: companies.databricks, gradYear: 2025, contactUrl: "#" },
  { id: "r4", name: "Elena Park", role: "Software Engineer", company: companies.stripe, gradYear: 2026, contactUrl: "#" },
  { id: "r5", name: "Sam Rivera", role: "Investment Banking Analyst", company: companies.jpm, gradYear: 2024, contactUrl: "#" },
  { id: "r6", name: "Nina Patel", role: "Product Designer", company: companies.figma, gradYear: 2025, contactUrl: "#" },
];

export const mockOpportunities: Opportunity[] = [
  { id: "o1", company: companies.google, title: "Software Engineering Intern, Summer 2027", location: "Mountain View, CA", type: "Intern", applyUrl: "#", datePosted: "2026-12-02" },
  { id: "o2", company: companies.stripe, title: "Software Engineer, New Grad", location: "San Francisco, CA", type: "New grad", applyUrl: "#", datePosted: "2026-12-01" },
  { id: "o3", company: companies.databricks, title: "Data Science Intern", location: "San Francisco, CA", type: "Intern", applyUrl: "#", datePosted: "2026-11-30" },
  { id: "o4", company: companies.notion, title: "Product Manager Intern", location: "San Francisco, CA", type: "Intern", applyUrl: "#", datePosted: "2026-11-28" },
  { id: "o5", company: companies.figma, title: "Software Engineer, Early Career", location: "San Francisco, CA", type: "New grad", applyUrl: "#", datePosted: "2026-11-26" },
  { id: "o6", company: companies.jpm, title: "Summer Analyst, Investment Banking", location: "New York, NY", type: "Intern", applyUrl: "#", datePosted: "2026-11-24" },
];

/** Companies that have at least one Plex referral (for the "Plex referral" badge). */
export const companiesWithReferrals = new Set(mockReferrals.map((r) => r.company.id));
