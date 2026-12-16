import { CookieBanner } from "@/components/site/CookieBanner"
import { archivo } from "@/components/site/fonts"
import { SiteFooter } from "@/components/site/SiteFooter"
import { SiteHeader, type SiteSection } from "@/components/site/SiteHeader"

/** Header, footer and cookie banner around every marketing page. */
export function MarketingShell({ active = "", children }: { active?: SiteSection; children: React.ReactNode }) {
  return (
    <div className={`mk ${archivo.variable} min-h-screen [&_[id]]:scroll-mt-[88px]`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-mk-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-mk-ink"
      >
        Skip to content
      </a>
      <SiteHeader active={active} />
      <main id="main">{children}</main>
      <SiteFooter />
      <CookieBanner />
    </div>
  )
}
