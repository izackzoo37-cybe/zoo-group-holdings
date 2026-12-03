export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: "Announcements" | "Business" | "Ventures" | "Products" | "Partnerships" | "Events" | "Industry Insights";
  date: string; // ISO
  author: string;
  status: "draft" | "published";
  featured?: boolean;
  body: string[];
  related?: string[];
}

/** Editorial pieces only — no factual claims about transactions, partners or performance. */
export const articles: Article[] = [
  {
    slug: "why-we-build-enterprises",
    title: "Why we build enterprises, not just products",
    excerpt: "A group structure lets each business focus on its customers while sharing discipline and long-term thinking.",
    category: "Industry Insights",
    date: "2026-12-01",
    author: "Zoo Group Holdings",
    status: "published",
    featured: true,
    body: [
      "A product solves a problem. An enterprise keeps solving it, year after year, through changing conditions.",
      "Zoo Group Holdings is organised as a parent group so that each business can stay close to its own customers while drawing on shared standards for governance, technology and partnerships.",
      "This approach asks for patience. We would rather build slowly and well than announce quickly and revisit later.",
    ],
    related: ["technology-for-opportunity"],
  },
  {
    slug: "technology-for-opportunity",
    title: "Technology as a tool for opportunity",
    excerpt: "Education, commerce and enterprise support share a common thread: access.",
    category: "Industry Insights",
    date: "2026-11-24",
    author: "Zoo Group Holdings",
    status: "published",
    body: [
      "Across education, commerce and business development, the limiting factor is often access to tools, information and networks.",
      "Our businesses are being shaped around widening that access, one practical solution at a time.",
    ],
    related: ["why-we-build-enterprises"],
  },
];

export const publishedArticles = () =>
  articles.filter((a) => a.status === "published").sort((a, b) => +new Date(b.date) - +new Date(a.date));
export const getArticle = (slug: string) => publishedArticles().find((a) => a.slug === slug);
