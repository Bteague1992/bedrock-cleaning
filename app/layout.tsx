import type { Metadata } from "next"
import { Barlow, Barlow_Condensed } from "next/font/google"
import { GoogleTagManager } from "@next/third-parties/google"
import "./globals.css"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { BUSINESS } from "@/lib/constants"

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.website),
  title: {
    default:
      "Commercial Cleaning Services in Hickory & Morganton NC | Bedrock Commercial Cleaning",
    template: "%s | Bedrock Commercial Cleaning",
  },
  description:
    "Professional commercial cleaning for dental offices, medical practices, law firms, and businesses across Hickory, Morganton, Lenoir, and Western NC. Licensed, bonded, insured. Call 828-261-6906.",
  openGraph: {
    siteName: BUSINESS.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/bedrock-commercial-cleaning-logo-2.png",
        width: 1200,
        height: 630,
        alt: "Bedrock Commercial Cleaning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-P26Z6TJD" />
      <body
        className={`${barlow.variable} ${barlowCondensed.variable} antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
