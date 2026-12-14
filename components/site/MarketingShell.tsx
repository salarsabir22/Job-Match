import { CookieBanner } from "@/components/site/CookieBanner"
import { SiteFooter } from "@/components/site/SiteFooter"
import { SiteHeader, type SiteSection } from "@/components/site/SiteHeader"

/** Header, footer and cookie banner around every marketing page. */
export function MarketingShell({ active = "", children }: { active?: SiteSection; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-sj-sand font-sans text-sj-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-sj-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <SiteHeader active={active} />
      <main id="main">{children}</main>
      <div className="h-3" />
      <SiteFooter />
      <CookieBanner />
    </div>
  )
}
