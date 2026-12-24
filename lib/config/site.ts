export const site = {
  name: "PartSignals",
  tagline: "Find the right part. Even when you don't know its name.",
  description:
    "Identify spare parts from a photo, equipment description, model number or technical manual. Research compatibility and source suitable replacements.",
  email: "contact@partsignals.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en",
} as const;

export const navItems = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/industries", label: "Industries" },
  { href: "/suppliers", label: "For suppliers" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = {
  product: [
    { href: "/identify", label: "Identify a part" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/industries", label: "Industries" },
    { href: "/pricing", label: "Pricing" },
    { href: "/requests", label: "Your requests" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/suppliers", label: "For suppliers" },
    { href: "/technicians", label: "For technicians" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
} as const;
