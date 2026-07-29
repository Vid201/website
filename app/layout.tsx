import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://kersic.xyz"),
  title: {
    default: "Vid Kersic — CEO & Founder at Lutra Labs",
    template: "%s | Vid Kersic",
  },
  description:
    "Researcher and builder working on verifiable AI, decentralized systems, and digital identity. CEO & Founder of Lutra Labs, PhD candidate at University of Maribor, Ethereum Protocol Fellow alumnus.",
  keywords: [
    "Vid Kersic",
    "Lutra Labs",
    "LutraID",
    "verifiable AI",
    "decentralized systems",
    "digital identity",
    "decentralized identity",
    "self-sovereign identity",
    "eIDAS 2.0",
    "EUDIW",
    "Ethereum",
    "blockchain developer",
    "Web3",
    "cryptography",
    "machine learning",
    "ZKML",
    "zero-knowledge machine learning",
    "account abstraction",
    "ERC-4337",
    "University of Maribor",
    "PhD researcher",
    "Ethereum Protocol Fellow",
    "blockchain infrastructure",
    "Rust developer",
    "Silius",
    "Masca",
  ],
  authors: [{ name: "Vid Kersic" }],
  creator: "Vid Kersic",
  publisher: "Vid Kersic",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kersic.xyz",
    siteName: "Vid Kersic",
    title: "Vid Kersic — CEO & Founder at Lutra Labs, PhD Candidate",
    description:
      "Researcher and builder working on verifiable AI, decentralized systems, and digital identity. CEO & Founder of Lutra Labs, PhD candidate at University of Maribor.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vid Kersic — CEO & Founder at Lutra Labs, PhD Candidate",
    description:
      "Researcher and builder working on verifiable AI, decentralized systems, and digital identity.",
    creator: "@vidkersic",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://kersic.xyz",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
