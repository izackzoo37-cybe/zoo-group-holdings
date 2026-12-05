export type BusinessType = "Subsidiary" | "Owned brand" | "Business division" | "Product" | "Strategic venture";
export type BusinessStatus = "Operating" | "In development" | "Proposed";

export interface Business {
  slug: string;
  name: string;
  industry: string;
  /** Classification is left "Owned brand" until legal structure is confirmed. */
  type: BusinessType;
  status: BusinessStatus;
  short: string;
  overview: string;
  purpose: string;
  offerings: string[];
  developments: string[];
  /** Official external site. Leave undefined until supplied — never invent URLs. */
  website?: string;
  logo?: string;
  /** Screenshot of the live website, shown on the business page. Only add for sites that are actually live. */
  preview?: { src: string; width: number; height: number; alt: string };
  order: number;
  archived?: boolean;
}

export const businesses: Business[] = [
  {
    slug: "zoo-analytics",
    name: "Zoo Analytics",
    industry: "Education Technology",
    type: "Owned brand",
    status: "In development",
    short: "Education technology and school management solutions.",
    overview:
      "Zoo Analytics develops education technology and school management solutions that help institutions organise information and make better decisions.",
    purpose: "To give schools practical digital tools for managing learning and administration.",
    offerings: ["School management solutions", "Education technology products"],
    developments: [],
    order: 1,
  },
  {
    slug: "zoo-shop",
    name: "Zoo Shop",
    industry: "Digital Commerce",
    type: "Owned brand",
    status: "In development",
    short: "Digital commerce and marketplace solutions.",
    overview: "Zoo Shop focuses on digital commerce and marketplace solutions connecting buyers and sellers online.",
    purpose: "To expand access to trade through accessible digital commerce.",
    offerings: ["Online marketplace", "Digital commerce solutions"],
    developments: [],
    order: 2,
  },
  {
    slug: "zoo-mentorship-hub",
    name: "Zoo Mentorship Hub",
    industry: "Education & Youth Development",
    type: "Owned brand",
    status: "In development",
    short: "Youth mentorship, education, skills development and entrepreneurship.",
    overview:
      "Zoo Mentorship Hub supports young people through mentorship, education, skills development and entrepreneurship.",
    purpose: "To equip young people with the guidance and skills to build their futures.",
    offerings: ["Youth mentorship", "Skills development", "Entrepreneurship support"],
    developments: [],
    order: 3,
  },
  {
    slug: "zoo-business-hub",
    name: "Zoo Business Hub",
    industry: "Business Development",
    type: "Owned brand",
    status: "Operating",
    short: "A membership platform helping businesses build, connect and grow.",
    overview:
      "Zoo Business Hub is a membership platform for businesses. Members get business support services, practical resources, access to opportunities and a community of other member businesses.",
    purpose: "To connect enterprises and entrepreneurs with opportunities to grow.",
    offerings: [
      "Business services: registration support, branding, marketing and consultation",
      "Resources: templates, guides, courses and checklists",
      "Opportunities: funding, tenders and partnerships",
      "Member business directory and events",
    ],
    developments: ["Zoo Business Hub is live and accepting members."],
    website: "https://invest.zoogroupholdings.co.ke/",
    preview: {
      src: "/brand/businesses/zoo-business-hub-preview.webp",
      width: 766,
      height: 672,
      alt: "Zoo Business Hub homepage, headed Build. Connect. Grow., with buttons to become a member or compare packages.",
    },
    order: 4,
  },
  {
    slug: "zoo-digital-solutions",
    name: "Zoo Digital Solutions",
    industry: "Enterprise Solutions",
    type: "Business division",
    status: "Proposed",
    short: "A proposed digital services division for software, websites and digital transformation.",
    overview:
      "Zoo Digital Solutions is a proposed digital services division covering software development, websites and digital transformation. It is not yet an established subsidiary.",
    purpose: "To deliver digital services to organisations once the division is formally confirmed.",
    offerings: ["Software development", "Websites", "Digital transformation"],
    developments: [],
    order: 5,
  },
];

export const activeBusinesses = () =>
  businesses.filter((b) => !b.archived).sort((a, b) => a.order - b.order);
export const getBusiness = (slug: string) => businesses.find((b) => b.slug === slug && !b.archived);
