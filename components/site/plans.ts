import type { Plan } from "@/components/site/blocks"
import { SALES_EMAIL, SITE } from "@/components/site/site-links"

/** Employer plans, shown on /pricing and the small-business page. Same limits as the app enforces (DEV-68). */
export const EMPLOYER_PLANS: Plan[] = [
  {
    name: "Free",
    price: "Free",
    note: "For one recruiter",
    items: ["3 open jobs", "1 recruiter seat", "Applicants from partner campuses", "Pipeline, chat and interviews"],
    cta: { href: SITE.employerSignup, label: "Start free" },
  },
  {
    name: "Pro",
    price: "Rs 5,499 / mo",
    note: "For growing teams",
    items: ["15 open jobs", "Everything in Free", "Up to 5 recruiter seats", "Find people: search and invite students", "AI hiring assistant"],
    cta: { href: SITE.employerSignup, label: "Get Pro" },
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    note: "500+ people",
    items: ["Everything in Pro", "More jobs and seats", "SSO and reports", "Dedicated support"],
    cta: { href: SALES_EMAIL, label: "Talk to sales" },
  },
]

/** Row by row, what each plan includes. Order of values: Free, Pro, Enterprise. Keep in step with the app's lib/plans.ts. */
export const PLAN_COMPARISON: { group: string; rows: { label: string; values: [Included, Included, Included] }[] }[] = [
  {
    group: "Jobs and team",
    rows: [
      { label: "Open jobs at a time", values: ["3", "15", "Custom"] },
      { label: "Recruiter seats", values: ["1", "Up to 5", "Custom"] },
      { label: "Verified company page", values: [true, true, true] },
    ],
  },
  {
    group: "Hiring",
    rows: [
      { label: "Applicants from partner campuses", values: [true, true, true] },
      { label: "Pipeline, chat and interviews", values: [true, true, true] },
      { label: "Find people: search and invite students", values: [false, true, true] },
      { label: "AI hiring assistant", values: [false, true, true] },
    ],
  },
  {
    group: "For large teams",
    rows: [
      { label: "Single sign-on", values: [false, false, true] },
      { label: "Hiring reports", values: [false, false, true] },
      { label: "Dedicated support", values: [false, false, true] },
    ],
  },
]
type Included = string | boolean
