export const site = {
  name: "Zoo Group Holdings",
  shortName: "Zoo Group",
  tagline: "Diversified Investment & Business Group",
  statement: "Building Enterprises. Creating Value. Shaping the Future.",
  supporting:
    "We build businesses, invest in innovation, develop technology and create sustainable opportunities that contribute to economic and social progress.",
  heroIntro:
    "Zoo Group Holdings is a diversified business group focused on developing enterprises, advancing innovation and creating opportunities through strategic business development.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://zoogroupholdings.co.ke",
  email: "zoogroupholdings@gmail.com",
  phoneDisplay: "0117 101 821",
  phoneTel: "+254117101821",
  whatsapp: "https://wa.me/254117101821",
  /** Only populate when an official address is supplied. */
  address: null as string | null,
  /** Only populate verified social profile URLs. */
  socials: [] as { label: string; href: string }[],
  vision:
    "To become a leading diversified business group creating lasting economic and social value through innovative enterprises.",
  mission:
    "To build and develop sustainable enterprises through strategic investment, innovation, entrepreneurship and responsible business practices.",
  values: [
    ["Integrity", "We act honestly and keep our word with partners, teams and communities."],
    ["Innovation", "We apply technology and fresh thinking to build enterprises that last."],
    ["Excellence", "We hold every business in the group to a high standard of craft."],
    ["Accountability", "We take ownership of outcomes and report on them plainly."],
    ["Entrepreneurship", "We back builders and treat enterprise as a force for opportunity."],
    ["Sustainability", "We build for the long term, not the next quarter."],
    ["Collaboration", "We grow through partnerships that benefit every party."],
  ] as [string, string][],
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Businesses", href: "/businesses", mega: true },
  { label: "Investment", href: "/investment" },
  { label: "Our Impact", href: "/impact" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const industries = [
  { name: "Technology & Software", text: "Products and platforms built for real operational needs." },
  { name: "Digital Commerce", text: "Marketplace and online retail solutions." },
  { name: "Education & Youth Development", text: "Learning, mentorship and skills for the next generation." },
  { name: "Business Development", text: "Opportunities, enterprise support and commercial growth." },
  { name: "Enterprise Solutions", text: "Digital services and transformation for organisations." },
];
