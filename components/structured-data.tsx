interface StructuredDataProps {
  data: {
    name: string
    occupation: string
    email: string
    website: string
    image: string
    address: {
      city: string
      state: string
    }
    social: Array<{
      name: string
      url: string
    }>
  }
}

export default function StructuredData({ data }: StructuredDataProps) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: data.name,
    jobTitle: data.occupation,
    email: data.email,
    url: data.website,
    image: `${data.website}/${data.image}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: data.address.city,
      addressRegion: data.address.state,
    },
    sameAs: data.social.map((s) => s.url),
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

