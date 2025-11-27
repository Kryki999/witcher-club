import type React from "react"
import type { Metadata } from "next"
import { Cinzel, Cinzel_Decorative } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700", "800", "900"],
})

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  variable: "--font-cinzel-decorative",
  weight: ["400", "700", "900"],
})

export const metadata: Metadata = {
  title: "Tawerna Wilczy Dół | Wiedźmińska Restauracja",
  description:
    "Wkrocz do świata magii, potworów i wiedźmińskich przysmaków. Średniowieczna kuchnia w nowoczesnym wydaniu.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl" className="dark scroll-smooth">
      <body className={`${cinzel.variable} ${cinzelDecorative.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
