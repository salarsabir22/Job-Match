import type { Metadata, Viewport } from "next"
import { Inter, Inter_Tight } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { SITE_ORIGIN } from "@/lib/site"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-inter-tight",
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
  themeColor: "#FFFFFF",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${inter.variable} ${interTight.variable} antialiased bg-background text-foreground font-sans selection:bg-primary/15`}
      >
        <Providers>{children}</Providers>
        <SpeedInsights />
      </body>
    </html>
  )
}
