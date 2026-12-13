export interface Publication {
  title: string;
  summary: string;
  link: string;
}

/**
 * Pending: Claude cannot fetch LinkedIn. Paste real article titles,
 * links and summaries here before this section goes live — do not
 * fabricate entries.
 */
export const publications: Publication[] = [];

export const publicationsPending = true;
