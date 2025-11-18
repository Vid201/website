import type React from "react"
import type { Metadata } from "next"
import { JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://kersic.xyz"),
  title: {
    default: "Vid Kersic - website",
    template: "%s | Vid Kersic",
  },
  description:
    "Technology-driven builder specializing in blockchain, Web3, cryptography, and machine learning. PhD researcher at University of Maribor, CEO & Founder of Lutra Labs, and Ethereum Protocol Fellow. Working on decentralized technologies, ZKML, and digital identity.",
  keywords: [
    "Vid Kersic",
    "blockchain developer",
    "Ethereum",
    "Web3",
    "cryptography",
    "machine learning",
    "ZKML",
    "zero-knowledge machine learning",
    "account abstraction",
    "ERC-4337",
    "Lutra Labs",
    "University of Maribor",
    "PhD researcher",
    "blockchain infrastructure",
    "decentralized identity",
    "self-sovereign identity",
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
    title: "Vid Kersic - website",
    description:
      "Technology-driven builder specializing in blockchain, Web3, cryptography, and machine learning. PhD researcher, CEO of Lutra Labs, and Ethereum Protocol Fellow.",
    images: [
      {
        url: "/profile_picture.jpeg",
        width: 1200,
        height: 630,
        alt: "Vid Kersic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vid Kersic - website",
    description:
      "Technology-driven builder specializing in blockchain, Web3, cryptography, and machine learning.",
    images: ["/profile_picture.jpeg"],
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
  icons: {
    icon: "/favicon-32x32.png",
    apple: "/apple-icon.png",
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
    <html lang="en">
      <body className={`${jetbrainsMono.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
