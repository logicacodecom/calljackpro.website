/**
 * Christmas campaign configuration — edit this file to change the campaign.
 *
 * Everything the Christmas banner, the /christmas landing page, the twelve
 * decorating-idea pages and the estimate form show comes from here. Reuse it
 * next season by updating the dates, copy and ideas.
 *
 * Dates are calendar days in `timeZone` (inclusive). A phase is live from
 * 00:00 on `start` until the end of `end`. The homepage banner shows the
 * current phase and disappears automatically after the last phase ends; the
 * landing page and idea pages stay up as evergreen content.
 *
 * No prices: everything is "free estimate". Don't add qualifications,
 * electrical work or high-risk (steep / two-story roof) installs here.
 *
 * This file must stay free of "@/…" imports (scripts/christmas-art reads it).
 */

export type CampaignCta = { label: string; href: string };

export type CampaignPhase = {
  id: string;
  /** Inclusive calendar dates (YYYY-MM-DD) in the campaign time zone. */
  start: string;
  end: string;
  banner: { eyebrow: string; headline: string; highlight: string; description: string; cta: CampaignCta };
  /** Short status line on the landing page while this phase is live. */
  status: string;
};

export type ChristmasServiceId = "roofline" | "palms" | "porch" | "yard" | "lanai" | "indoor" | "removal";

export type ChristmasService = { id: ChristmasServiceId; title: string; text: string };

/**
 * Store products used in the ideas' shopping lists. Prices are the ranges we
 * found on each store's site in December 2026 (sale and regular). They change
 * often — update `pricesChecked` when you re-check them. `price: null` means
 * no price was published; the page shows "Check price".
 * These are retail prices for customers who buy their own decorations, not
 * Call Jack Pro prices.
 */
export type Store = "Home Depot" | "Lowe's" | "Ace Hardware";
export type Product = { name: string; store: Store; url: string; price: [number, number] | null };

export const products = {
  c9: {
    name: "Warm-white LED C9 string, 100 bulbs",
    store: "Home Depot",
    url: "https://www.homedepot.com/b/Holiday-Decorations-Christmas-Decorations-Christmas-Lights/C9/LED/N-5yc1vZc3tbZ1z0z798Z1z11erc",
    price: [29.98, 69.98],
  },
  mini: {
    name: "Warm-white LED mini lights, 100 bulbs (about 29 ft)",
    store: "Home Depot",
    url: "https://www.homedepot.com/p/Home-Accents-Holiday-100L-Warm-White-Christmas-Mini-LED-String-Lights-TY622-1715WW/301684891",
    price: [4.98, 19.98],
  },
  miniMulti: {
    name: "Multicolor LED mini lights, 100 bulbs (about 29 ft)",
    store: "Home Depot",
    url: "https://www.homedepot.com/p/Home-Accents-Holiday-29-5-ft-100-Light-LED-Mini-Multi-Color-String-Light-with-White-Wire-L9100209MU01/311558368",
    price: null,
  },
  clips: {
    name: "Gutter & shingle light clips, 100-pack",
    store: "Lowe's",
    url: "https://www.lowes.com/pd/100-Pack-Resin-Composite-Gutter-Shingle-Clips/5001696865",
    price: [6.98, 8.98],
  },
  netLights: {
    name: "Warm-white LED net lights, 4 × 6 ft",
    store: "Ace Hardware",
    url: "https://www.acehardware.com/p/9096719",
    price: [22.99, 22.99],
  },
  wreath: {
    name: "24 in. pre-lit LED wreath",
    store: "Home Depot",
    url: "https://homedepot.com/p/Northlight-24-in-Pre-Lit-LED-Canadian-Pine-Artificial-Christmas-Wreath-with-Multi-Color-Lights-32913208/312040839",
    price: [31.97, 69.98],
  },
  garland: {
    name: "9 ft pre-lit garland (battery LED)",
    store: "Home Depot",
    url: "https://homedepot.com/p/Home-Accents-Holiday-9-ft-Prelit-Holiday-Boxwood-Garland-22GR50026/320185829",
    price: [49.98, 59.98],
  },
  candyCanes: {
    name: "20 in. lighted candy cane stakes, set of 3",
    store: "Home Depot",
    url: "https://homedepot.com/p/Northlight-20-in-Lighted-Candy-Cane-Christmas-Pathway-Lights-Lawn-Stakes-Set-of-3-35764487/331503426",
    price: [36.99, 54.98],
  },
  patioLights: {
    name: "48 ft outdoor LED patio string lights",
    store: "Home Depot",
    url: "https://www.homedepot.com/p/Hampton-Bay-24-Light-48-ft-Indoor-Outdoor-Plug-In-Filament-LED-S14-Edison-Bulb-String-Light-SL48-182-FILG2-HD-24/334462061",
    price: [36.97, 69.99],
  },
  windowCandles: {
    name: "Battery LED window candles with timer, set of 4",
    store: "Home Depot",
    url: "https://www.homedepot.com/p/Northlight-Set-of-4-Battery-Operated-LED-Flickering-Window-Christmas-Candle-Lamp-with-Timer-8-5-32912616/311403306",
    price: [29.98, 29.98],
  },
  timer: {
    name: "Outdoor 7-day plug-in timer",
    store: "Home Depot",
    url: "https://www.homedepot.com/p/Woods-15-Amp-7-Day-Outdoor-Plug-In-Dual-Outlet-Digital-Timer-Black-50014WD/301133241",
    price: [11.92, 13.77],
  },
  cord: {
    name: "25 ft outdoor extension cord, triple-tap (16/3)",
    store: "Home Depot",
    url: "https://homedepot.com/p/HDX-25-ft-16-3-Light-Duty-Indoor-Outdoor-Landscape-Extension-Cord-with-Multiple-Outlet-Triple-Tap-End-Green-SJTW16325GNPB/204279526",
    price: [14.97, 15.39],
  },
  plantTies: {
    name: "Soft reusable plant ties, 65 ft roll",
    store: "Home Depot",
    url: "https://homedepot.com/p/Garden-Twisty-Plant-Tie-65-ft-GA520/313269754",
    price: [4.99, 4.99],
  },
  storage: {
    name: "Light storage box with 4 reels",
    store: "Lowe's",
    url: "https://www.lowes.com/pd/Homz-Products-4-Reel-100-Light-String-Light-Storage-Container/3120653",
    price: null,
  },
  tree: {
    name: "6.5 ft pre-lit artificial Christmas tree",
    store: "Lowe's",
    url: "https://www.lowes.com/pd/Holiday-Living-6-5-ft-Pre-Lit-Traditional-Artificial-Christmas-Tree-with-300-Color-Changing-Color-Changing-LED-Lights/1003313484",
    price: null,
  },
} satisfies Record<string, Product>;

export type ProductId = keyof typeof products;
export type ShoppingItem = { product: ProductId; qty: number; note?: string };

/** Optional real stock photo for an idea (shown above the illustration, credited). */
export type IdeaPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: string;
  creditUrl: string;
  source: "Unsplash" | "Pexels";
};

export type DecoratingIdea = {
  day: number;
  slug: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  steps: string[];
  materials: string[];
  budget: string[];
  safety: string[];
  /** Services preselected in the estimate form by "Get This Look". */
  services: ChristmasServiceId[];
  /** The idea told as a short story: the starting point, the plan, the finished result. */
  story: { scene: string; plan: string; result: string };
  /** Cost sheet for an example Florida single-story home. */
  shopping: ShoppingItem[];
  photo?: IdeaPhoto;
};

const img = (slug: string) => `/images/christmas/${slug}.webp`;
const unsplash = (slug: string, height: number, alt: string, credit: string, handle: string): IdeaPhoto => ({
  src: `/images/christmas/photos/${slug}.webp`,
  width: 1600,
  height,
  alt,
  credit,
  creditUrl: `https://unsplash.com/@${handle}`,
  source: "Unsplash",
});
const pexels = (slug: string, height: number, alt: string, credit: string, handle: string): IdeaPhoto => ({
  src: `/images/christmas/photos/${slug}.webp`,
  width: 1600,
  height,
  alt,
  credit,
  creditUrl: `https://www.pexels.com/@${handle}/`,
  source: "Pexels",
});

export const christmasCampaign = {
  id: "christmas-2026",
  title: "Christmas 2026",
  timeZone: "America/New_York",
  path: "/christmas",

  phases: [
    {
      id: "decorating",
      start: "2026-12-05",
      end: "2026-12-24",
      banner: {
        eyebrow: "Christmas 2026 · Tampa Bay",
        headline: "Christmas Made Easier",
        highlight: "with Jack!",
        description: "Christmas lights, decorations and holiday home preparation.",
        cta: { label: "Explore Christmas Services", href: "/christmas" },
      },
      status: "Now booking Christmas light & decoration installs through December 24.",
    },
    {
      id: "removal",
      start: "2026-12-25",
      end: "2027-01-10",
      banner: {
        eyebrow: "After the holidays",
        headline: "Holiday Cleanup Made Easier",
        highlight: "with Jack!",
        description: "Christmas light and decoration removal, packed and labeled for next year.",
        cta: { label: "Book Decoration Removal", href: "/christmas#removal" },
      },
      status: "Now booking decoration removal and holiday cleanup through January 10.",
    },
  ] satisfies CampaignPhase[],

  /** Shown on the landing page when no phase is live (before or after the season). */
  offSeasonStatus: "Planning next Christmas? Call Jack or send a photo for a free estimate.",

  hero: {
    eyebrow: "Christmas decorating · Brandon, Riverview & Tampa",
    headline: "You Bring the Lights.",
    highlight: "Jack Makes Christmas Shine.",
    text: "Professional help with Christmas lights, outdoor decorations, palm trees, porches and holiday decorating.",
    valueProp: "Your decorations. Our tools. Your Christmas.",
    primaryCta: { label: "Get My Free Christmas Estimate", href: "#estimate" },
    secondaryCta: { label: "Explore Decorating Ideas", href: "#ideas" },
    image: {
      src: "/images/christmas/christmas-hero.webp",
      width: 1400,
      height: 900,
      alt: "Illustration of Jack from Call Jack Pro in a Santa hat, giving a thumbs-up in front of a Florida home at night with warm-white roofline lights, light-wrapped palm trees, lit shrubs and candy canes",
    },
    jackImage: {
      src: "/images/christmas/jack-christmas.webp",
      width: 640,
      height: 600,
      alt: "Jack from Call Jack Pro wearing a red Santa hat with holly, holding a phone and giving a thumbs-up",
    },
  },

  positioning: {
    headline: "You provide the decorations. Jack does the work.",
    text: "Skip the ladder, the tangled strings and the lost weekend. Jack brings the tools and know-how to hang the decorations you already own — neatly, safely and at a fair price.",
    steps: [
      { title: "Send a photo", text: "Snap your home and tell us what you have in mind." },
      { title: "Get a free estimate", text: "Jack calls you with a personalized quote. No surprises." },
      { title: "Jack does the work", text: "Your lights and decorations go up — and come down after the holidays." },
    ],
    helpChoosing:
      "Don't have decorations yet, or not sure what will look good? Jack can help you choose practical, affordable lights and decorations that suit your home.",
  },

  offers: [
    { title: "Free Estimate", text: "Send us a picture of your home for a personalized quote." },
    { title: "Up and down", text: "Book the install now and the after-holiday removal at the same time." },
  ],

  services: [
    {
      id: "roofline",
      title: "Christmas lights & roofline",
      text: "Classic lights along accessible single-story rooflines, eaves and gutters.",
    },
    {
      id: "palms",
      title: "Palm trees, shrubs & gardens",
      text: "Wrapped palm trunks, lit fronds, net lights on shrubs and garden beds.",
    },
    {
      id: "porch",
      title: "Front porch, entrance & windows",
      text: "Wreaths, garland, door and window decorations that welcome guests.",
    },
    { id: "yard", title: "Yard & pathway decorations", text: "Candy canes, stake lights, pathway markers and yard decorations." },
    {
      id: "lanai",
      title: "Backyard, patio & lanai lighting",
      text: "String lights for the lanai, pool cage, patio and outdoor living area.",
    },
    { id: "indoor", title: "Indoor Christmas decorating", text: "Tree setup and lights, garland, mantels, shelves and windows." },
    {
      id: "removal",
      title: "Post-holiday decoration removal",
      text: "Everything taken down carefully, coiled, packed and labeled for next year.",
    },
  ] satisfies ChristmasService[],

  /** What we do and don't do — keeps expectations clear and work low-risk. */
  safetyPromise: [
    "We decorate single-story rooflines and areas we can reach safely from the ground or a ladder. We don't climb steep or two-story roofs.",
    "We plug decorations into your existing outdoor outlets. We don't do electrical wiring or install new outlets.",
    "We use outdoor-rated lights and weather-safe clips — no nails or staples in your roof, trim or palm trunks.",
  ],

  /** Florida target area for this campaign (Tampa Bay). Michigan coverage is unchanged. */
  areas: ["Brandon", "Riverview", "Valrico", "Bloomingdale", "FishHawk", "Seffner", "Tampa"],

  seo: {
    title: "Christmas Light Installation in Brandon, Riverview & Tampa FL",
    description:
      "Affordable Christmas light installation and holiday decorating in Brandon, Riverview, Valrico, FishHawk and Tampa Bay. You provide the decorations, Jack does the work. Removal too. Free estimate.",
    ogImage: "/images/christmas/og/christmas.jpg",
    ideasTitle: "12 Days of Christmas Decorating Ideas",
    ideasTagline: "Get inspired. Get festive. Call Jack.",
  },

  /** When the store prices in `products` were last checked. */
  pricesChecked: "December 2026",

  ideas: [
    {
      day: 1,
      slug: "classic-roofline",
      title: "Classic warm-white roofline",
      summary: "The timeless look: one clean line of warm-white bulbs tracing your roof and eaves.",
      image: img("classic-roofline"),
      photo: unsplash(
        "classic-roofline",
        1067,
        "A two-story home at night with warm white C9 bulbs along every roofline, garland on the fence and lit hedges in front",
        "Gautam Krishnan",
        "gautamkrishnan",
      ),
      alt: "Illustration of a single-story Florida home at night with warm-white lights along the roofline and eaves, a wreath on the door and palm trees on both sides",
      steps: [
        "Measure the roofline and eaves you want lit (front-facing edges first) so you buy the right length.",
        "Test every strand on the ground before it goes up and replace dead bulbs.",
        "Attach lights with plastic all-in-one gutter or shingle clips every 12 inches for straight, even lines.",
        "Start at the outlet end, keep the plug-in point hidden, and use a single outdoor timer for dusk-to-11 pm.",
      ],
      materials: [
        "Warm-white LED C9 or mini lights",
        "All-in-one gutter/shingle clips",
        "Outdoor-rated extension cord",
        "Outdoor plug-in timer",
      ],
      budget: [
        "Light only the front-facing roofline — it's what neighbors and visitors see.",
        "LED mini lights cost less than C9 bulbs and use a fraction of the power.",
      ],
      safety: [
        "Only use lights marked for outdoor use and plug into a GFCI-protected outdoor outlet.",
        "Never staple or nail through light wires; use clips.",
        "Steep or two-story roofs need a specialist — Jack decorates accessible single-story rooflines.",
      ],
      services: ["roofline"],
      story: {
        scene:
          "A single-story Brandon home with about 100 feet of front roofline, sitting dark while the rest of the street lights up.",
        plan: "One clean line of warm-white C9 bulbs along the front gutters and eaves, clipped every foot and switched on by a timer at dusk.",
        result: "From the street the whole house is outlined in a warm glow — simple, classic and easy to take down in January.",
      },
      shopping: [
        { product: "c9", qty: 2, note: "covers about 100–130 ft" },
        { product: "clips", qty: 1 },
        { product: "timer", qty: 1 },
        { product: "cord", qty: 1 },
      ],
    },
    {
      day: 2,
      slug: "florida-palm-trees",
      title: "Florida Christmas palm trees",
      summary: "Nothing says Florida Christmas like palms wrapped in light from trunk to fronds.",
      image: img("florida-palm-trees"),
      photo: pexels(
        "florida-palm-trees",
        1068,
        "Looking up a palm tree trunk wrapped in warm white string lights at night",
        "Mohannad Sadek",
        "mohannad-sadek-476185750",
      ),
      alt: "Illustration of a Florida home at night with three palm trees: two wrapped in warm-white lights from trunk to fronds and one wrapped in red, green and gold lights",
      steps: [
        "Count the palms you want to light and measure trunk height — you'll need roughly 1.5× the height in lights for a spiral wrap.",
        "Start at the base near your outlet and spiral upward with even spacing (about a hand's width).",
        "Secure the strand with soft zip ties or plant ties — loosely, so you don't damage the trunk.",
        "For extra wow, add a short strand along a few lower fronds, or use a single color per palm.",
      ],
      materials: [
        "LED mini or wide-angle lights (warm white or color)",
        "Soft plant ties or reusable zip ties",
        "Outdoor-rated extension cord",
        "Outdoor timer",
      ],
      budget: [
        "Wrap trunks only — it gives most of the effect for about half the lights.",
        "Light the one palm closest to the street instead of every tree.",
      ],
      safety: [
        "Never nail or staple into a palm trunk.",
        "Keep connections off the ground and away from sprinkler heads.",
        "Tall palms need to be reachable from a ladder — we don't climb trees.",
      ],
      services: ["palms"],
      story: {
        scene:
          "Two palms with 15-foot trunks frame the driveway — the most Florida thing about the house, and invisible after dark.",
        plan: "Spiral warm-white mini lights up each trunk, hand-width apart, held with soft plant ties. Rule of thumb: one 100-light strand per 5 ft of trunk.",
        result: "Two glowing palms that say “Florida Christmas” from a block away — no ladder work on the roof at all.",
      },
      shopping: [
        { product: "mini", qty: 6, note: "3 strands per 15 ft trunk" },
        { product: "plantTies", qty: 1 },
        { product: "cord", qty: 1 },
        { product: "timer", qty: 1 },
      ],
    },
    {
      day: 3,
      slug: "festive-front-porch",
      title: "Festive front porch",
      summary: "A lit garland around the door, a wreath and a couple of poinsettias make a warm welcome.",
      image: img("festive-front-porch"),
      photo: pexels(
        "festive-front-porch",
        1067,
        "Stone steps and a front entry at night, wrapped in warm white string lights, with potted plants, poinsettias and garland",
        "Frederick Adegoke Snr.",
        "thelionics",
      ),
      alt: "Illustration of a red front door framed by lit green garland, with a large wreath, two potted poinsettias, glowing lanterns and lit windows on each side",
      steps: [
        "Frame the door with pre-lit garland using adhesive hooks or garland clips on the trim.",
        "Hang a wreath at eye level with an over-the-door hanger or a removable hook.",
        "Add symmetry: matching planters, poinsettias or lanterns on each side of the door.",
        "Finish with a festive doormat and battery candles or lanterns for a soft glow.",
      ],
      materials: [
        "Pre-lit garland (battery or plug-in)",
        "Wreath and hanger",
        "Removable adhesive hooks",
        "Poinsettias or planters",
        "LED lanterns",
      ],
      budget: [
        "Dress up the wreath you already have with a new bow.",
        "Battery-operated garland with a timer means no cords to run.",
      ],
      safety: [
        "Keep the doorway and steps clear so nobody trips.",
        "Use battery LED candles instead of real flames.",
        "Poinsettias can irritate pets — place them out of reach.",
      ],
      services: ["porch"],
      story: {
        scene: "A plain front door and an empty porch — the first thing guests see, and the easiest place to make an impression.",
        plan: "A lit wreath on the door, pre-lit garland around the door frame and a strand of mini lights wound through the porch railing or planters.",
        result:
          "A warm, welcoming entrance that looks great in photos and needs only one outlet — or none, with battery garland.",
      },
      shopping: [
        { product: "wreath", qty: 1 },
        { product: "garland", qty: 2, note: "frames a standard door" },
        { product: "mini", qty: 1 },
        { product: "plantTies", qty: 1 },
      ],
    },
    {
      day: 4,
      slug: "affordable-decorating",
      title: "Affordable Christmas decorating",
      summary: "Big impact on a small budget: a wreath, lit shrubs, stake lights and a pair of candy canes.",
      image: img("affordable-decorating"),
      photo: unsplash(
        "affordable-decorating",
        1065,
        "A single strand of colorful C9 bulbs clipped along a roof edge at dusk",
        "Bob Ricca",
        "bobricca",
      ),
      alt: "Illustration of a modest Florida home at night decorated simply with a door wreath, net lights on two shrubs, a row of stake lights and two candy canes",
      steps: [
        "Pick one focal point — usually the front door — and decorate it first.",
        "Throw net lights over the two shrubs closest to the entrance.",
        "Line the walkway with solar or plug-in stake lights.",
        "Add one or two inexpensive accents, like candy canes or a lit bow.",
      ],
      materials: ["Wreath", "Net lights", "Solar or LED stake lights", "Candy canes or lit bows", "Outdoor timer"],
      budget: [
        "Use what you already own first — Jack can hang it all.",
        "Solar stake lights need no cords or outlets.",
        "After-Christmas sales are the best time to stock up for next year.",
      ],
      safety: ["Run cords along edges, not across walkways.", "Use outdoor-rated products only."],
      services: ["porch", "yard"],
      story: {
        scene: "A family that wants the house to look festive this year without spending a lot.",
        plan: "Put the money where people look: mini lights along the front, net lights on two shrubs and a short row of candy canes by the door.",
        result: "A cheerful, complete look for a fraction of a full roofline display — and everything is reusable next year.",
      },
      shopping: [
        { product: "mini", qty: 2 },
        { product: "netLights", qty: 2 },
        { product: "candyCanes", qty: 1 },
        { product: "timer", qty: 1 },
        { product: "cord", qty: 1 },
      ],
    },
    {
      day: 5,
      slug: "candy-cane-pathways",
      title: "Candy cane pathways",
      summary: "Guide guests to the door with a cheerful row of candy canes on each side of the walk.",
      image: img("candy-cane-pathways"),
      photo: unsplash(
        "candy-cane-pathways",
        1067,
        "Glowing candy cane lights and white icicle lights decorating a tree and roofline at night",
        "Christina Abken",
        "christinaabken",
      ),
      alt: "Illustration of a front walkway at night lined on both sides with red-and-white candy canes leading to a home with lit palm trees",
      steps: [
        "Measure your walkway and space markers about 3–4 feet apart on each side.",
        "Push stakes into the ground at a slight angle away from the path.",
        "Connect lit markers in one run and hide the cable under mulch or along the edge.",
        "Plug into an outdoor timer so they switch on at dusk.",
      ],
      materials: [
        "Lit candy cane pathway markers",
        "Extra ground stakes for sandy soil",
        "Outdoor-rated extension cord",
        "Outdoor timer",
      ],
      budget: ["Unlit candy canes plus a strand of mini lights along the edge cost less than lit sets."],
      safety: [
        "Keep markers far enough from the path that they won't trip anyone.",
        "Mark sprinkler heads and irrigation lines before pushing stakes in.",
      ],
      services: ["yard"],
      story: {
        scene: "A dark walkway from the driveway to the front door — guests can't see where they're going.",
        plan: "Two rows of six lighted candy canes, evenly spaced along both sides of the path, on one timer.",
        result: "A cheerful lit path the kids love, and a safer walk to the door after dark.",
      },
      shopping: [
        { product: "candyCanes", qty: 4, note: "12 canes, 2 rows of 6" },
        { product: "cord", qty: 1 },
        { product: "timer", qty: 1 },
      ],
    },
    {
      day: 6,
      slug: "christmas-window-decorations",
      title: "Christmas window decorations",
      summary: "Wreaths, window lights and a candle glow look great from the street and from inside.",
      image: img("christmas-window-decorations"),
      photo: pexels(
        "christmas-window-decorations",
        1095,
        "Two windows on a wooden cabin outlined in warm white mini lights at night, with string lights along the eave",
        "Bruno Kraler",
        "brunorock",
      ),
      alt: "Illustration of two glowing front windows, each outlined in warm-white lights with a green wreath and red bow in the center, garland on the sills and lit shrubs below",
      steps: [
        "Outline window frames with mini lights using adhesive light clips.",
        "Hang a wreath in each window from the top of the frame with a suction or hook hanger.",
        "Add battery window candles with timers for a soft, classic glow.",
        "Tie it together with garland on the sills or lit shrubs below the windows.",
      ],
      materials: ["Mini lights", "Adhesive light clips", "Window wreaths and hangers", "Battery window candles", "Garland"],
      budget: ["Decorate the street-facing windows only.", "Battery candles with built-in timers need no outlets."],
      safety: [
        "Don't trap cords in window frames or sliding doors.",
        "Use LED lights — they stay cool against glass and curtains.",
      ],
      services: ["porch"],
      story: {
        scene: "Big front windows that look dark and empty from the street at night.",
        plan: "Battery candles in each front window, a wreath centered in the main window and mini lights around the frames.",
        result: "A cozy glow from inside and out — and battery candles need no cords or outlets.",
      },
      shopping: [
        { product: "windowCandles", qty: 1 },
        { product: "wreath", qty: 1 },
        { product: "mini", qty: 2 },
      ],
    },
    {
      day: 7,
      slug: "backyard-lanai-lighting",
      title: "Magical backyard & lanai lighting",
      summary: "Café string lights across the lanai turn your pool and patio into a holiday hangout.",
      image: img("backyard-lanai-lighting"),
      photo: pexels(
        "backyard-lanai-lighting",
        1067,
        "A pool deck and covered patio surrounded by palm trees at dusk, ready for string lights",
        "Jonathan Borba",
        "jonathanborba",
      ),
      alt: "Illustration of a Florida screened lanai at night with warm café string lights draped across the ceiling, a pool, patio furniture and a lit palm tree outside",
      steps: [
        "Plan the layout: zig-zag across the lanai or run lines along the frame.",
        "Hang lights from the aluminum frame with clips or zip ties — never through the screen.",
        "Keep a gentle, even drape and keep the plug end near an outdoor outlet.",
        "Add lanterns or a small lit palm by the pool for depth.",
      ],
      materials: [
        "Outdoor café/Edison string lights (LED)",
        "Screen-safe clips or zip ties",
        "Outdoor-rated extension cord",
        "Smart plug or timer",
      ],
      budget: ["Outdoor string lights can stay up year-round — one purchase, every holiday."],
      safety: [
        "Keep lights and cords well away from the pool and pool equipment.",
        "Use GFCI-protected outdoor outlets only.",
        "Don't puncture or overload the screen enclosure.",
      ],
      services: ["lanai"],
      story: {
        scene: "A lanai and pool area where the family spends evenings — but it's lit by a single porch light.",
        plan: "Two runs of outdoor patio string lights across the lanai or pool cage, tied off with soft ties, on a timer.",
        result: "A backyard that feels like a holiday party every night of the season — and the lights can stay up year-round.",
      },
      shopping: [
        { product: "patioLights", qty: 2 },
        { product: "plantTies", qty: 1 },
        { product: "timer", qty: 1 },
        { product: "cord", qty: 1 },
      ],
    },
    {
      day: 8,
      slug: "warm-white-vs-multicolored",
      title: "Warm white vs. multicolored lights",
      summary: "Elegant and classic, or fun and nostalgic? How to pick the right lights for your home.",
      image: img("warm-white-vs-multicolored"),
      photo: unsplash(
        "warm-white-vs-multicolored",
        1067,
        "A cottage patio mixing multicolored bulbs on the shrubs with warm white garland on a picket fence",
        "Gautam Krishnan",
        "gautamkrishnan",
      ),
      alt: "Side-by-side illustration of the same Florida home lit two ways: warm-white roofline lights on the left and red, green, gold and white multicolored lights on the right",
      steps: [
        "Warm white suits light-colored stucco, classic and coastal homes, and pairs with any decoration.",
        "Multicolor feels playful and nostalgic — great for families and kid-friendly displays.",
        "Can't decide? Use warm white on the roofline and color on palms or shrubs.",
        "Stick to one color temperature per area so the display looks intentional.",
      ],
      materials: ["Warm-white LED lights (2700–3000K)", "Multicolor LED lights", "Clips and timer"],
      budget: ["Color-changing LED strands give you both looks in one purchase."],
      safety: [
        "Don't mix old incandescent and LED strands on the same run.",
        "Follow the maximum strands-per-outlet on the box.",
      ],
      services: ["roofline", "palms"],
      story: {
        scene: "A homeowner standing in the store aisle, unsure whether to go classic warm white or fun multicolor.",
        plan: "Buy one strand of each, hang them side by side for a night and look from the street before buying the rest.",
        result:
          "A confident choice for the price of two strands — warm white for an elegant look, multicolor for nostalgia, or warm white roofline with colorful palms.",
      },
      shopping: [
        { product: "mini", qty: 1 },
        { product: "miniMulti", qty: 1 },
      ],
    },
    {
      day: 9,
      slug: "illuminated-shrubs-and-gardens",
      title: "Illuminated shrubs & gardens",
      summary: "Net lights on shrubs, a lit sago palm and garden stake lights make the whole yard glow.",
      image: img("illuminated-shrubs-and-gardens"),
      photo: unsplash(
        "illuminated-shrubs-and-gardens",
        1067,
        "Small trees wrapped in warm white lights and a lit reindeer and sleigh on a front lawn at night",
        "Gautam Krishnan",
        "gautamkrishnan",
      ),
      alt: "Illustration of a Florida front yard at night with round shrubs covered in net lights, a small light-wrapped palm and glowing garden stake lights",
      steps: [
        "Drape net lights evenly over shrubs, starting from the side nearest the outlet.",
        "Wrap small palms or sagos with mini lights in a spiral.",
        "Add stake lights along garden beds to connect the scene.",
        "Put the whole yard on one timer for an even, tidy look.",
      ],
      materials: ["Net lights", "Mini lights", "Garden stake lights", "Ground stakes for sandy soil", "Outdoor timer"],
      budget: ["Net lights go up in minutes and cost less than wrapping by hand.", "Light the shrubs near the entrance first."],
      safety: [
        "Keep connections off wet ground — use stakes or plastic connector covers.",
        "Avoid irrigation heads and run sprinklers away from plugs.",
      ],
      services: ["palms"],
      story: {
        scene: "Four shrubs and a small sago palm in the front bed, invisible once the sun goes down.",
        plan: "Drape net lights over each shrub for even coverage, and wind mini lights through the sago palm.",
        result: "The whole garden bed glows evenly — one of the fastest, most affordable ways to light a yard.",
      },
      shopping: [
        { product: "netLights", qty: 4 },
        { product: "mini", qty: 2, note: "for the sago palm" },
        { product: "cord", qty: 1 },
        { product: "timer", qty: 1 },
      ],
    },
    {
      day: 10,
      slug: "indoor-christmas-decorations",
      title: "Indoor Christmas decorations",
      summary: "Tree, lights, ornaments and garland — set up for you so you can enjoy the season.",
      image: img("indoor-christmas-decorations"),
      photo: pexels(
        "indoor-christmas-decorations",
        1067,
        "A living room with a tall decorated Christmas tree, wrapped gifts, garland on the mantel and lamps",
        "Douglas Mendes",
        "doouglasma",
      ),
      alt: "Illustration of a cozy living room with a decorated Christmas tree with warm lights and red ornaments, wrapped gifts, a poinsettia and a window showing a palm tree at night",
      steps: [
        "Pick the tree spot first: near an outlet, away from vents and foot traffic.",
        "Assemble or set up the tree and fluff the branches.",
        "Add lights first (inside to out), then garland, then ornaments from large to small.",
        "Finish with garland on shelves or the mantel and a few accents around the room.",
      ],
      materials: ["Tree and stand", "Indoor LED lights", "Ornaments and hooks", "Garland", "Tree skirt"],
      budget: ["Reuse ornaments and add a single new color theme.", "Fresh garland trimmings from the tree lot are often free."],
      safety: [
        "Keep live trees watered and away from heat sources.",
        "Don't overload power strips — use one rated for the load.",
      ],
      services: ["indoor"],
      story: {
        scene: "A living room with the tree box still in the garage and a bare mantel.",
        plan: "Set up the tree, add extra warm-white lights for a fuller glow, garland on the mantel and candles in the windows.",
        result: "A finished, cozy living room in an afternoon — ready for family photos.",
      },
      shopping: [
        { product: "tree", qty: 1, note: "skip if you have one" },
        { product: "mini", qty: 4, note: "extra lights for a fuller tree" },
        { product: "garland", qty: 1 },
        { product: "windowCandles", qty: 1 },
      ],
    },
    {
      day: 11,
      slug: "last-minute-christmas-makeover",
      title: "Last-minute Christmas makeover",
      summary: "Guests on the way? A quick roofline line, a wreath and lit shrubs make a big difference fast.",
      image: img("last-minute-christmas-makeover"),
      photo: unsplash(
        "last-minute-christmas-makeover",
        1067,
        "A two-story home at night with a tree in the front window, a lit star, lit trees by the door and candy canes along the hedge",
        "Gautam Krishnan",
        "gautamkrishnan",
      ),
      alt: "Illustration of Jack from Call Jack Pro in a Santa hat next to a clock, in front of a Florida home quickly decorated with warm roofline lights, a wreath, lit shrubs and a lit palm",
      steps: [
        "Focus on the three highest-impact spots: front roofline, front door and entrance shrubs.",
        "Use pre-lit garland, net lights and stake lights — they go up fastest.",
        "Put everything on one timer so it's done and forgotten.",
        "Call early in the week — the days before Christmas fill up fast.",
      ],
      materials: ["Lights for the front roofline", "Wreath", "Net lights", "Stake lights", "Outdoor timer"],
      budget: ["Do the front only — the back can wait for next year."],
      safety: ["Don't rush ladder work — let Jack handle it.", "Test strands before hanging to avoid redoing work."],
      services: ["roofline", "porch", "yard"],
      story: {
        scene: "Family arrives in two days and the house isn't decorated yet.",
        plan: "Focus on the front: a roofline strand, a wreath on the door and net lights on the two shrubs by the entrance.",
        result: "A finished-looking house in one visit — just in time for the guests.",
      },
      shopping: [
        { product: "c9", qty: 1 },
        { product: "clips", qty: 1 },
        { product: "wreath", qty: 1 },
        { product: "netLights", qty: 2 },
        { product: "timer", qty: 1 },
        { product: "cord", qty: 1 },
      ],
    },
    {
      day: 12,
      slug: "post-holiday-decoration-removal",
      title: "Post-holiday decoration removal",
      summary: "Jack takes everything down, coils the lights and packs it all, labeled for next Christmas.",
      image: img("post-holiday-decoration-removal"),
      photo: pexels(
        "post-holiday-decoration-removal",
        985,
        "A box of red ornaments and tangled warm string lights, packed away after the holidays",
        "Peter Fazekas",
        "peterfazekas",
      ),
      alt: "Illustration of a Florida home in daylight with labeled storage bins for lights, decor and wreaths, a neatly coiled light reel and a wreath ready to pack",
      steps: [
        "Unplug everything and take down lights in the reverse order they went up.",
        "Coil each strand around a reel or cardboard and note where it was used.",
        "Pack decorations in labeled bins — fragile items wrapped.",
        "Check clips, hooks and outlets, and remove any leftover adhesive hooks.",
      ],
      materials: ["Storage bins with lids", "Light reels or cardboard", "Labels and marker", "Tissue or bubble wrap"],
      budget: ["Book removal together with installation and plan it once."],
      safety: [
        "Don't pull strands down by the wire — unclip them.",
        "Store lights dry to prevent corrosion in Florida humidity.",
      ],
      services: ["removal"],
      story: {
        scene: "January: the lights are still up, and nobody wants to climb the ladder again.",
        plan: "Unclip everything, test and coil each strand onto reels, and pack decorations in labeled boxes for next year.",
        result: "Clean rooflines, no damaged gutters, and lights that work on the first try next December.",
      },
      shopping: [{ product: "storage", qty: 2 }],
    },
  ] satisfies DecoratingIdea[] as DecoratingIdea[],
};

export type ChristmasCampaign = typeof christmasCampaign;
