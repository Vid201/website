import { profile } from "@/lib/data"

export default function StructuredData() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "CEO & Founder at Lutra Labs, PhD Candidate at University of Maribor",
    email: profile.email,
    url: profile.website,
    image: `${profile.website}${profile.image}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.address.city,
      addressRegion: profile.address.state,
    },
    sameAs: profile.socials.filter((s) => !s.url.startsWith("mailto:")).map((s) => s.url),
    knowsAbout: [
      "Blockchain",
      "Ethereum",
      "Web3",
      "Cryptography",
      "Machine Learning",
      "Zero-Knowledge Machine Learning",
      "Account Abstraction",
      "ERC-4337",
      "Decentralized Identity",
      "Self-Sovereign Identity",
      "Rust Programming",
      "Smart Contracts",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "University of Maribor",
    },
    worksFor: {
      "@type": "Organization",
      name: "Lutra Labs",
      url: "https://lutralabs.io",
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
    />
  )
}
