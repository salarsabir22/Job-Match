import { Archivo } from "next/font/google"

/**
 * Marketing typeface (Dec 2026 redesign v2): Archivo, one family at two widths.
 * Headlines use the expanded width (`mk-wide`); body text stays at normal width.
 * Loaded here, not in the root layout, so the signed-in app keeps its own fonts.
 */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
})
