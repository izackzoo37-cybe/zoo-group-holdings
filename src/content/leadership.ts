export interface Leader {
  slug: string;
  name: string;
  role: string;
  tier: "Founder" | "Director" | "Executive" | "Management";
  bio: string;
  responsibilities?: string[];
  photo?: string;
  linkedin?: string;
}

/** Add only verified names, titles, photos and biographies. */
export const leaders: Leader[] = [];

export const governanceNote =
  "Zoo Group Holdings is committed to accountable, transparent management. Governance structures and board details will be published here once confirmed.";
