import { business, profileLabel } from "@/config/business";

/**
 * Where customers can read and leave reviews. Built from business.links, so it
 * only lists profiles that are configured. No ratings or review text are copied
 * here — visitors read them on each platform.
 */
export type ReviewPlatform = {
  name: string;
  /** Opens the public profile with its reviews. */
  readUrl: string;
  /** Best link for writing a review (a direct review link when one is set). */
  writeUrl: string;
  /** Short instruction shown on /review. */
  how: string;
};

const howTo: Record<string, string> = {
  Google: "Tap “Write a review” and pick your stars.",
  Nextdoor: "Tap “Recommend” to tell your neighbors.",
  Yelp: "Tap “Write a review” on our Yelp page.",
};

export const reviewPlatforms: ReviewPlatform[] = [
  ...(business.links.googleBusinessUrl
    ? [
        {
          name: "Google",
          readUrl: business.links.googleBusinessUrl,
          writeUrl: business.links.googleReviewUrl ?? business.links.googleBusinessUrl,
          how: business.links.googleReviewUrl ? "Pick your stars and write a few words." : howTo.Google,
        },
      ]
    : []),
  ...business.links.profileUrls
    .map((url) => ({ url, name: profileLabel(url) }))
    .filter(({ name }) => name in howTo)
    .map(({ url, name }) => ({ name, readUrl: url, writeUrl: url, how: howTo[name] })),
];

export const reviewPath = "/review";
