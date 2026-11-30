/** Topics the journal index filters by, in the order its chips show them. */
export const TOPICS = [
  "Screens",
  "Work & school",
  "Home & body",
  "Getting around",
  "Waiting",
  "People & culture",
  "Big picture",
] as const;

export type Topic = (typeof TOPICS)[number];
