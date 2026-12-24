export interface TextSegment {
  text: string
  href?: string
}

export interface Social {
  name: string
  url: string
}

export interface WorkEntry {
  company: string
  companyUrl?: string
  title: string
  years: string
  location?: TextSegment[]
  description: TextSegment[]
}

export interface EducationEntry {
  school: string
  schoolUrl?: string
  degree: string
  graduated: string
  description: string
}

export interface Project {
  title: string
  about: string
  url: string
  paperUrl?: string
}

export interface Writing {
  title: string
  url: string
  date: string
  about?: string
}

export const profile = {
  name: "Vid Kersic",
  occupation: "human",
  image: "/profile_picture.jpeg",
  email: "vid.kersic@yahoo.com",
  website: "https://kersic.xyz",
  location: "Maribor, Slovenia, EU, Earth",
  address: {
    city: "Maribor",
    state: "Slovenia",
  },
  bioRows: [
    [
      { text: "CEO & Founder @ " },
      { text: "Lutra Labs", href: "https://lutralabs.io" },
    ],
    [
      { text: "PhD Candidate @ " },
      { text: "University of Maribor", href: "https://www.um.si/en/home-page/" },
    ],
    [{ text: "Interested in verifiable AI, decentralized systems, and digital identity." }],
    [{ text: "Bringing transparency & sovereignty to the digital sphere." }],
  ] as TextSegment[][],
  socials: [
    { name: "github", url: "https://github.com/Vid201" },
    { name: "x", url: "https://x.com/vidkersic" },
    { name: "linkedin", url: "https://www.linkedin.com/in/vid-kersic" },
    { name: "scholar", url: "https://scholar.google.com/citations?user=dsqlvNYAAAAJ&hl=en" },
    { name: "bluesky", url: "https://bsky.app/profile/kersic.bsky.social" },
    { name: "email", url: "mailto:vid.kersic@yahoo.com" },
  ] as Social[],
}

export const work: WorkEntry[] = [
  {
    company: "Lutra Labs",
    companyUrl: "https://lutralabs.io/",
    title: "CEO & Founder",
    years: "oct 2024 —",
    location: [{ text: "Maribor, Slovenia" }],
    description: [
      { text: "Deep tech R&D studio — blockchain, Web3, cryptography, and machine learning. Currently main focus is " },
      { text: "LutraID", href: "https://id.lutralabs.io" },
      { text: "." },
    ],
  },
  {
    company: "University of Maribor",
    companyUrl: "https://www.um.si/en/home-page/",
    title: "Teaching Assistant",
    years: "jan 2023 —",
    location: [{ text: "Maribor, Slovenia" }],
    description: [
      { text: "Teaching lab sessions in the courses Development of Information Solutions and Services and Databases & Decentralized Systems." },
    ],
  },
  {
    company: "Blockchain Lab:UM",
    companyUrl: "https://blockchain-lab.um.si/",
    title: "Researcher & Project Lead",
    years: "nov 2018 —",
    location: [
      { text: "University of Maribor", href: "https://www.um.si/en/home-page/" },
      { text: " · Maribor, Slovenia" },
    ],
    description: [
      { text: "Blockchain research — infrastructure, smart contracts, and decentralized identity. AI/ML research — verifiable inference, decentralized AI, and AI agents. Participated in and managed several internal, national, and EU-funded projects." },
    ],
  },
]

export const pastWork: WorkEntry[] = [
  {
    company: "Ethereum Foundation",
    companyUrl: "https://ethereum.foundation/",
    title: "Ethereum Protocol Fellow",
    years: "oct 2022 — feb 2023",
    location: [{ text: "Remote" }],
    description: [
      { text: "Developed an " },
      { text: "ERC-4337 account abstraction bundler in Rust", href: "https://github.com/silius-rs" },
      { text: " and contributed to several other core Ethereum projects." },
    ],
  },
  {
    company: "EBSI",
    companyUrl: "https://ec.europa.eu/digital-building-blocks/sites/spaces/EBSI/overview",
    title: "Blockchain Architect",
    years: "feb 2022 — dec 2022",
    location: [{ text: "Remote, Belgium" }],
    description: [
      { text: "Technical architect for the European Blockchain Services Infrastructure (EBSI). Worked on designing the blockchain network, smart contracts, decentralized identity protocols, and other blockchain-based services." },
    ],
  },
  {
    company: "Stanford University",
    companyUrl: "https://www.stanford.edu/",
    title: "Summer Research Intern",
    years: "jun — sep 2021",
    location: [{ text: "Remote" }],
    description: [
      { text: "Random neighborhood sampling in heterogeneous graphs for graph neural networks, in the " },
      { text: "SNAP laboratory", href: "https://snap.stanford.edu" },
      { text: " run by Prof. Jure Leskovec." },
    ],
  },
]

export const skills: string[] = [
  "rust",
  "python",
  "solidity",
  "linux & bash",
  "ethereum",
  "blockchain",
  "artificial intelligence",
  "cryptography",
  "digital identity",
  "research & development",
  "project management",
]

export const projects: Project[] = [
  {
    title: "LutraID",
    about: "Platform and gateway for companies to use European digital identity infrastructure. Compliant with eIDAS 2.0 — issuer and verifier for EUDIW, and EBW.",
    url: "https://id.lutralabs.io",
  },
  {
    title: "zk-OPML",
    about: "Hybrid approach for validating ML inference, combining optimistic (OPML) and zero-knowledge (ZKML) paradigms.",
    url: "https://github.com/Vid201/zkopML",
    paperUrl: "https://link.springer.com/article/10.1007/s44443-026-00573-1",
  },
  {
    title: "Masca",
    about: "MetaMask Snap that turns your crypto wallet into a self-sovereign identity wallet for Decentralized Identifiers (DIDs) and Verifiable Credentials (VCs).",
    url: "https://masca.io/",
  },
]

export const pastProjects: Project[] = [
  {
    title: "Silius",
    about: "Efficient and modular ERC-4337 account abstraction bundler in Rust.",
    url: "https://github.com/silius-rs",
  },
  {
    title: "Awesome Ethereum Rust",
    about: "Curated list of awesome open-source projects in the Rust Ethereum ecosystem.",
    url: "https://github.com/Vid201/awesome-ethereum-rust",
  },
]

export const writings: Writing[] = []

export const education: EducationEntry[] = [
  {
    school: "University of Maribor",
    schoolUrl: "https://www.um.si/en/home-page/",
    degree: "PhD, Computer Science",
    graduated: "exp. feb 2027",
    description: "Verifiable AI and ML inference",
  },
  {
    school: "University of Maribor",
    schoolUrl: "https://www.um.si/en/home-page/",
    degree: "MSc, Computer Science",
    graduated: "sep 2023",
    description: "Graph neural networks",
  },
  {
    school: "University of Maribor",
    schoolUrl: "https://www.um.si/en/home-page/",
    degree: "BSc, Computer Science",
    graduated: "sep 2020",
    description: "Graph node embeddings",
  },
]
