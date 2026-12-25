import type { Plan } from "@/components/site/blocks"
import { SALES_EMAIL, SITE } from "@/components/site/site-links"

/** Employer plans, shown on /pricing and the small-business page. Same limits as the app enforces (DEV-68). */
export const EMPLOYER_PLANS: Plan[] = [
  {
    name: "Free",
    price: "Free",
    note: "For one recruiter",
    items: ["3 open jobs", "1 seat", "Swipe and chat"],
    cta: { href: SITE.employerSignup, label: "Start free" },
  },
  {
    name: "Pro",
    price: "Rs 5,499 / mo",
    note: "For growing teams",
    items: ["3 open jobs", "Up to 5 seats", "AI hiring assistant"],
    cta: { href: SITE.employerSignup, label: "Get Pro" },
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    note: "500+ people",
    items: ["More jobs and seats", "SSO and reports", "Dedicated support"],
    cta: { href: SALES_EMAIL, label: "Talk to sales" },
  },
]
