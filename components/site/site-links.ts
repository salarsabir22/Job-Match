/** Routes for the marketing site (Dec 2026 redesign). */
export const SITE = {
  home: "/",
  seekers: "/job-seekers",
  employers: "/employers",
  individuals: "/employers/individuals",
  smb: "/employers/small-business",
  enterprise: "/employers/enterprise",
  centers: "/career-centers",
  story: "/our-story",
  privacy: "/privacy",
  terms: "/terms",
  login: "/login",
  signup: "/signup",
  employerSignup: "/signup",
  community: "/signup",
} as const

export const SALES_EMAIL = "mailto:hello@swypejobs.app?subject=Talk%20to%20sales"
export const DEMO_EMAIL = "mailto:hello@swypejobs.app?subject=Book%20a%20demo"
export const PARTNER_EMAIL = "mailto:hello@swypejobs.app?subject=Career%20center%20partnership"

export const EMPLOYER_SOLUTIONS = [
  { href: SITE.employers, label: "How hiring works", short: "Overview", blurb: "Post free, swipe back, hire" },
  { href: SITE.individuals, label: "Individuals", short: "Individuals", blurb: "Recruiters and founders hiring 1 or 2 people" },
  { href: SITE.smb, label: "Small and mid-size business", short: "Small and mid-size business", blurb: "Teams of 10 to 500" },
  { href: SITE.enterprise, label: "Enterprise", short: "Enterprise", blurb: "Graduate and campus hiring at scale" },
] as const
