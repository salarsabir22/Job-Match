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
  pricing: "/pricing",
  login: "/login",
  signup: "/signup",
  employerSignup: "/signup",
  // The community is behind sign-in (DEV-84).
  community: "/login",
} as const

export const CONTACT_ADDRESS = "hello@swypejobs.app"

/**
 * Opens a new message in Gmail. A mailto: link opens a blank page on computers without a
 * mail app (DEV-86, 87, 88).
 */
export function emailLink(to: string = CONTACT_ADDRESS, subject?: string) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to })
  if (subject) params.set("su", subject)
  return `https://mail.google.com/mail/?${params}`
}

export const SALES_EMAIL = emailLink(CONTACT_ADDRESS, "Talk to sales")
export const DEMO_EMAIL = emailLink(CONTACT_ADDRESS, "Book a demo")
export const PARTNER_EMAIL = emailLink(CONTACT_ADDRESS, "Career center partnership")

export const EMPLOYER_SOLUTIONS = [
  { href: SITE.employers, label: "How hiring works", short: "Overview", blurb: "Post free, swipe back, hire" },
  { href: SITE.individuals, label: "Individuals", short: "Individuals", blurb: "Recruiters and founders hiring 1 or 2 people" },
  { href: SITE.smb, label: "Small and mid-size business", short: "Small and mid-size business", blurb: "Teams of 10 to 500" },
  { href: SITE.enterprise, label: "Enterprise", short: "Enterprise", blurb: "Graduate and campus hiring at scale" },
] as const
