export interface Job {
  slug: string;
  title: string;
  type: "Job" | "Internship";
  location: string;
  summary: string;
  open: boolean;
}

/** Add real openings here. */
export const jobs: Job[] = [];
