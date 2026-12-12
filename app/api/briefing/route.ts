import { NextResponse } from "next/server"
import { sendMail, smtpConfigured } from "@/lib/email/smtp"
import { createAdminClient } from "@/lib/supabase/admin"

/**
 * University "Request a briefing" form (QA WEB-1). Replaces a bare mailto: link that
 * did nothing on machines without a mail client. The request is emailed to the team
 * inbox, and the contact email is also kept in waitlist_emails so it is never lost.
 */

const WINDOW_MS = 60_000
const MAX_HITS = 3
const hits = new Map<string, number[]>()

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown"
  return request.headers.get("x-real-ip") || "unknown"
}

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  return false
}

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] || c)

const str = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "")

export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) {
    return NextResponse.json({ error: "Too many requests. Try again in a minute." }, { status: 429 })
  }
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const name = str(body?.name, 120)
  const email = str(body?.email, 200).toLowerCase()
  const institution = str(body?.institution, 200)
  const role = str(body?.role, 120)
  const message = str(body?.message, 2000)
  // Honeypot: real people never fill this hidden field.
  if (str(body?.website, 200)) return NextResponse.json({ ok: true })

  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = "Enter your name."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid work email."
  if (institution.length < 2) errors.institution = "Enter your university or college."
  if (Object.keys(errors).length) return NextResponse.json({ error: "Check the highlighted fields.", errors }, { status: 422 })

  try {
    await createAdminClient().from("waitlist_emails").upsert({ email }, { onConflict: "email" })
  } catch (e) {
    console.warn("[api/briefing] waitlist store:", e)
  }

  const inbox = (process.env.BRIEFING_NOTIFY_TO || process.env.WAITLIST_NOTIFY_TO || process.env.SMTP_USER || "").trim()
  if (!smtpConfigured() || !inbox) {
    console.error("[api/briefing] SMTP or inbox not configured; request from", email)
    return NextResponse.json(
      { error: "We couldn’t send this right now. Email hello@swypejobs.app and we’ll reply within two working days." },
      { status: 503 }
    )
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Institution", institution],
    ["Role", role || "—"],
    ["Message", message || "—"],
  ]
  const result = await sendMail({
    to: inbox,
    subject: `Briefing request: ${institution}`,
    html: `<!DOCTYPE html><html lang="en"><body style="font-family:system-ui,sans-serif;line-height:1.5;color:#111;">
<p><strong>New university briefing request</strong></p>
<table cellpadding="4">${rows.map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${k}</td><td>${escape(v).replace(/\n/g, "<br/>")}</td></tr>`).join("")}</table>
</body></html>`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
  })
  if (!result.ok) {
    console.error("[api/briefing] send failed:", result.error)
    return NextResponse.json(
      { error: "We couldn’t send this right now. Email hello@swypejobs.app and we’ll reply within two working days." },
      { status: 502 }
    )
  }
  return NextResponse.json({ ok: true })
}
