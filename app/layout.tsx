import type { Metadata, Viewport } from "next"
import { Outfit } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { SITE_ORIGIN } from "@/lib/site"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: "SwypeJobs — Swipe right on your career",
  description:
    "Swipe on jobs, match with employers and chat directly. SwypeJobs connects students, employers and university career offices.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "SwypeJobs — Swipe right on your career",
    description: "Swipe on jobs. Match with employers. Chat directly. No cold emails. No ghosting.",
    type: "website",
    siteName: "SwypeJobs",
    url: SITE_ORIGIN,
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#1e3a5f",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${outfit.variable} antialiased bg-background text-foreground font-sans selection:bg-primary/15`}
      >
        <Providers>{children}</Providers>
        <SpeedInsights />
      </body>
    </html>
  )
}
