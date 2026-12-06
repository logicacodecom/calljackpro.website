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
  /** False where the platform forbids businesses from asking for reviews (Yelp): read link only, not on /review. */
  ask: boolean;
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
          ask: true,
        },
      ]
    : []),
  ...business.links.profileUrls
    .map((url) => ({ url, name: profileLabel(url) }))
    .filter(({ name }) => name in howTo)
    .map(({ url, name }) => ({ name, readUrl: url, writeUrl: url, how: howTo[name], ask: name !== "Yelp" })),
];

/** Platforms shown on /review (Yelp's rules don't allow asking customers for reviews). */
export const askPlatforms = reviewPlatforms.filter((p) => p.ask);

/** Profiles with no reviews yet: kept in the footer, left out of the homepage reviews section. */
const noReviewsYet = ["Yelp"];
export const readPlatforms = reviewPlatforms.filter((p) => !noReviewsYet.includes(p.name));

export const reviewPath = "/review";

/** Google rating summary. Update by hand when new reviews come in; shown with its date. */
export const googleRating = { stars: 5, count: 2, asOf: "December 2026" } as const;

/**
 * Real customer quotes, copied exactly (excerpts only). Each stays hidden until
 * the reviewer has approved the excerpt and the "first name + last initial"
 * attribution — then set approved: true.
 */
export type Testimonial = {
  name: string;
  quote: string;
  source: "Google" | "Nextdoor";
  url: string;
  approved: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: "Steven S.",
    quote:
      "Jack was very prompt and professional. His forward thinking allowed for the job to be completed with no damage to wall.",
    source: "Google",
    url: business.links.googleBusinessUrl ?? "",
    approved: false,
  },
  {
    name: "Tykeem C.",
    quote: "He did amazing job hanging my TVs I will be using him again!",
    source: "Nextdoor",
    url: "https://nextdoor.com/p/GMKFyLmrkGZ4",
    approved: false,
  },
  {
    name: "Thomas L.",
    quote: "This guy is a superstar. He replaced an old ceiling fan with a new ceiling fan.",
    source: "Nextdoor",
    url: "https://nextdoor.com/p/H6PsY2Xqm8zj",
    approved: false,
  },
  {
    name: "Shileen A.",
    quote: "I would hire again no doubt, great guy and service.",
    source: "Nextdoor",
    url: "https://nextdoor.com/p/HmHLjJSPR52r",
    approved: false,
  },
];

export const approvedTestimonials = testimonials.filter((t) => t.approved);
