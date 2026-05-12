export const siteConfig = {
  name: "Cottaway",
  legalName: "Cottaway",
  startedYear: 2026,
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.cottaway.com",
  email: "cutsoonpvt@gmail.com",
  phone: "+91 70122 71688",
  location: "Aluva, Kuttamassery, near TCS iON building",
  description:
    "Cottaway is a startup launched in 2026. Its current project is Cutsoon, a salon booking app and website available at cutsoon.in.",
  keywords: [
    "Cottaway",
    "Cutsoon",
    "cutsoon.in",
    "salon booking app",
    "salon booking website",
    "startup company",
    "Aluva Kuttamassery",
  ],
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const serviceHighlights = [
  {
    name: "Salon Booking Platform",
    summary:
      "Cutsoon helps customers discover salons, book appointments, and manage visits through a simple digital experience.",
  },
  {
    name: "Customer Booking Experience",
    summary:
      "The website is designed to make appointment booking feel fast, clear, and mobile-friendly for salon customers.",
  },
  {
    name: "Salon Operations",
    summary:
      "Cutsoon supports salons with a smoother booking flow that reduces manual follow-up and scheduling confusion.",
  },
  {
    name: "Digital Growth",
    summary:
      "This first company website creates a cleaner online presence around the product and the startup behind it.",
  },
];

export const serviceDetails = [
  {
    name: "Product Website",
    text: "We present Cottaway as a young startup with a clear identity and a direct connection to its first live product, Cutsoon.",
  },
  {
    name: "Salon Booking App",
    text: "Cutsoon is a salon booking app and website focused on making appointments easier for both customers and salon teams.",
  },
  {
    name: "Mobile-Friendly Booking",
    text: "The experience is built to work cleanly across phone and desktop screens so users can book quickly from anywhere.",
  },
  {
    name: "Brand Foundation",
    text: "The website gives the startup a stronger digital foundation with better messaging, clearer contact details, and improved SEO.",
  },
  {
    name: "Local Presence",
    text: "We now highlight the business location in Aluva, Kuttamassery, near the TCS iON building for a more grounded company profile.",
  },
  {
    name: "Startup Launch Support",
    text: "As a company started in 2026, the site is shaped to support early visibility, trust, and product discovery.",
  },
];

export const principles = [
  {
    title: "Clarity First",
    text: "We turn technical direction into plans that founders, operators, and engineers can all act on.",
  },
  {
    title: "Built for Growth",
    text: "Every recommendation is shaped around what a young company can sustain now and expand later.",
  },
  {
    title: "Practical Excellence",
    text: "We care about strong engineering, but we never confuse complexity with quality.",
  },
];

export const milestones = [
  {
    title: "2026 launch",
    text: "Cottaway began in 2026 as a startup company building its first digital presence and product story.",
  },
  {
    title: "First project",
    text: "Our only current project is Cutsoon, a salon booking app and website available at cutsoon.in.",
  },
  {
    title: "Long-term vision",
    text: "We are building a company with a clear local identity and a focused product direction from Aluva, Kuttamassery.",
  },
];

export const contactPoints = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    label: "Phone",
    value: siteConfig.phone,
    href: "tel:+917012271688",
  },
  {
    label: "Location",
    value: siteConfig.location,
    href: "https://maps.google.com/?q=Aluva,+Kuttamassery,+near+TCS+iON+building",
  },
];

export function buildPageMetadata({
  title,
  description,
  path = "/",
}) {
  const fullTitle = `${title} | ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    keywords: siteConfig.keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: `${siteConfig.url}${path}`,
      siteName: siteConfig.name,
      type: "website",
      images: [
        {
          url: `${siteConfig.url}/og-image.svg`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} website preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${siteConfig.url}/og-image.svg`],
    },
  };
}
