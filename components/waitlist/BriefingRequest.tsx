"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

type Errors = Partial<Record<"name" | "email" | "institution", string>>

/**
 * "Request a briefing" for career offices (QA WEB-1). Opens a short form instead of
 * a mailto: link, which did nothing on machines without a mail client.
 * `children` is the trigger (a button or link styled by the caller).
 */
export function BriefingRequest({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [errors, setErrors] = useState<Errors>({})

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const payload = Object.fromEntries(form.entries())
    const local: Errors = {}
    if (String(payload.name || "").trim().length < 2) local.name = "Enter your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(payload.email || "").trim())) local.email = "Enter a valid work email."
    if (String(payload.institution || "").trim().length < 2) local.institution = "Enter your university or college."
    setErrors(local)
    if (Object.keys(local).length) {
      setError(null)
      const first = Object.keys(local)[0]
      document.getElementById(`briefing-${first}`)?.focus()
      return
    }
    setBusy(true)
    setError(null)
    const res = await fetch("/api/briefing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => null)
    const body = (await res?.json().catch(() => null)) as { error?: string; errors?: Errors } | null
    setBusy(false)
    if (!res?.ok) {
      setErrors(body?.errors || {})
      setError(body?.error || "We couldn’t send this right now. Email hello@swypejobs.app instead.")
      return
    }
    setDone(true)
  }

  const fieldError = (id: keyof Errors) =>
    errors[id] ? (
      <p id={`briefing-${id}-error`} className="text-[13px] font-medium text-[var(--lp-coral-ink)]">
        {errors[id]}
      </p>
    ) : null

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (busy) return
        setOpen(next)
        if (!next) {
          setDone(false)
          setError(null)
          setErrors({})
        }
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        {done ? (
          <>
            <DialogHeader>
              <DialogTitle>Thanks, we’ve got it</DialogTitle>
              <DialogDescription>
                We’ll reply within two working days to set up a short call. No deck spam, one conversation.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button type="button" onClick={() => setOpen(false)}>
                Done
              </Button>
            </DialogFooter>
          </>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-4">
            <DialogHeader>
              <DialogTitle>Request a briefing</DialogTitle>
              <DialogDescription>
                Tell us who you are and we’ll set up a 20-minute call for your career office.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="briefing-name">Your name</Label>
                <Input
                  id="briefing-name"
                  name="name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name) || undefined}
                  aria-describedby={errors.name ? "briefing-name-error" : undefined}
                />
                {fieldError("name")}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="briefing-email">Work email</Label>
                <Input
                  id="briefing-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email) || undefined}
                  aria-describedby={errors.email ? "briefing-email-error" : undefined}
                />
                {fieldError("email")}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="briefing-institution">University or college</Label>
                <Input
                  id="briefing-institution"
                  name="institution"
                  autoComplete="organization"
                  aria-invalid={Boolean(errors.institution) || undefined}
                  aria-describedby={errors.institution ? "briefing-institution-error" : undefined}
                />
                {fieldError("institution")}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="briefing-role">Your role (optional)</Label>
                <Input id="briefing-role" name="role" autoComplete="organization-title" placeholder="Career services lead" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="briefing-message">Anything we should know? (optional)</Label>
              <Textarea id="briefing-message" name="message" rows={3} maxLength={2000} />
            </div>
            {/* Honeypot for bots; hidden from people and assistive tech. */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            {error ? (
              <p role="alert" className="text-[14px] font-medium text-[var(--lp-coral-ink)]">
                {error}
              </p>
            ) : null}
            <DialogFooter>
              <Button type="button" variant="outline" disabled={busy} onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={busy} className="bg-primary text-white">
                {busy ? "Sending…" : "Send request"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
