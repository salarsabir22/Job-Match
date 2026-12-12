import { NextResponse, type NextRequest } from "next/server"
import { DASHBOARD_ORIGIN } from "@/lib/auth-sites"

function staysOnLanding(pathname: string) {
  if (pathname === "/") return true
  if (pathname === "/waitlist" || pathname.startsWith("/waitlist/")) return true
  if (pathname === "/universities" || pathname.startsWith("/universities/")) return true
  if (pathname === "/corporates" || pathname.startsWith("/corporates/")) return true
  if (pathname === "/privacy" || pathname === "/terms") return true
  if (pathname === "/api/waitlist" || pathname.startsWith("/api/waitlist/")) return true
  if (pathname === "/api/briefing" || pathname.startsWith("/api/briefing/")) return true
  if (pathname === "/auth/native" || pathname.startsWith("/auth/native/")) return true
  if (pathname === "/auth/google" || pathname.startsWith("/auth/google/")) return true
  // Google returns here with the PKCE cookie. Forwarding this hop to the dashboard
  // drops that cookie and the dashboard can only show its login page.
  if (pathname === "/auth/callback" || pathname.startsWith("/auth/callback/")) return true
  // Crawlers and link previews need these from the marketing site itself (QA WEB-1).
  if (pathname === "/robots.txt" || pathname === "/sitemap.xml") return true
  if (pathname === "/manifest.webmanifest") return true
  if (/^\/(icon|apple-icon|opengraph-image|twitter-image)(\.\w+)?$/.test(pathname)) return true
  return false
}

/**
 * Paths that belong to the dashboard app. Only these are forwarded; any other unknown
 * path stays here and gets the landing 404 instead of bouncing to the dashboard login.
 */
const DASHBOARD_SEGMENTS = new Set([
  "admin",
  "announcements",
  "api",
  "appointments",
  "auth",
  "calendar",
  "campus",
  "candidates",
  "career-office",
  "chat",
  "community",
  "company",
  "dashboard",
  "discover",
  "events",
  "feed",
  "feedback",
  "forgot-password",
  "help",
  "internships",
  "invite",
  "iobm",
  "jobs",
  "login",
  "matches",
  "mentorship",
  "messages",
  "notifications",
  "onboarding",
  "opportunities",
  "partnerships",
  "profile",
  "reset-password",
  "resume",
  "saved",
  "signup",
  "university",
])

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  if (staysOnLanding(pathname)) return NextResponse.next()

  const first = pathname.split("/")[1] || ""
  if (!DASHBOARD_SEGMENTS.has(first)) return NextResponse.next()

  const dest = new URL(pathname + search, DASHBOARD_ORIGIN)
  return NextResponse.redirect(dest)
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
}
