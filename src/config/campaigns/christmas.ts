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
};

const img = (slug: string) => `/images/christmas/${slug}.webp`;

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
    { id: "roofline", title: "Christmas lights & roofline", text: "Classic lights along accessible single-story rooflines, eaves and gutters." },
    { id: "palms", title: "Palm trees, shrubs & gardens", text: "Wrapped palm trunks, lit fronds, net lights on shrubs and garden beds." },
    { id: "porch", title: "Front porch, entrance & windows", text: "Wreaths, garland, door and window decorations that welcome guests." },
    { id: "yard", title: "Yard & pathway decorations", text: "Candy canes, stake lights, pathway markers and yard decorations." },
    { id: "lanai", title: "Backyard, patio & lanai lighting", text: "String lights for the lanai, pool cage, patio and outdoor living area." },
    { id: "indoor", title: "Indoor Christmas decorating", text: "Tree setup and lights, garland, mantels, shelves and windows." },
    { id: "removal", title: "Post-holiday decoration removal", text: "Everything taken down carefully, coiled, packed and labeled for next year." },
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

  ideas: [
    {
      day: 1,
      slug: "classic-roofline",
      title: "Classic warm-white roofline",
      summary: "The timeless look: one clean line of warm-white bulbs tracing your roof and eaves.",
      image: img("classic-roofline"),
      alt: "Illustration of a single-story Florida home at night with warm-white lights along the roofline and eaves, a wreath on the door and palm trees on both sides",
      steps: [
        "Measure the roofline and eaves you want lit (front-facing edges first) so you buy the right length.",
        "Test every strand on the ground before it goes up and replace dead bulbs.",
        "Attach lights with plastic all-in-one gutter or shingle clips every 12 inches for straight, even lines.",
        "Start at the outlet end, keep the plug-in point hidden, and use a single outdoor timer for dusk-to-11 pm.",
      ],
      materials: ["Warm-white LED C9 or mini lights", "All-in-one gutter/shingle clips", "Outdoor-rated extension cord", "Outdoor plug-in timer"],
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
    },
    {
      day: 2,
      slug: "florida-palm-trees",
      title: "Florida Christmas palm trees",
      summary: "Nothing says Florida Christmas like palms wrapped in light from trunk to fronds.",
      image: img("florida-palm-trees"),
      alt: "Illustration of a Florida home at night with three palm trees: two wrapped in warm-white lights from trunk to fronds and one wrapped in red, green and gold lights",
      steps: [
        "Count the palms you want to light and measure trunk height — you'll need roughly 1.5× the height in lights for a spiral wrap.",
        "Start at the base near your outlet and spiral upward with even spacing (about a hand's width).",
        "Secure the strand with soft zip ties or plant ties — loosely, so you don't damage the trunk.",
        "For extra wow, add a short strand along a few lower fronds, or use a single color per palm.",
      ],
      materials: ["LED mini or wide-angle lights (warm white or color)", "Soft plant ties or reusable zip ties", "Outdoor-rated extension cord", "Outdoor timer"],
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
    },
    {
      day: 3,
      slug: "festive-front-porch",
      title: "Festive front porch",
      summary: "A lit garland around the door, a wreath and a couple of poinsettias make a warm welcome.",
      image: img("festive-front-porch"),
      alt: "Illustration of a red front door framed by lit green garland, with a large wreath, two potted poinsettias, glowing lanterns and lit windows on each side",
      steps: [
        "Frame the door with pre-lit garland using adhesive hooks or garland clips on the trim.",
        "Hang a wreath at eye level with an over-the-door hanger or a removable hook.",
        "Add symmetry: matching planters, poinsettias or lanterns on each side of the door.",
        "Finish with a festive doormat and battery candles or lanterns for a soft glow.",
      ],
      materials: ["Pre-lit garland (battery or plug-in)", "Wreath and hanger", "Removable adhesive hooks", "Poinsettias or planters", "LED lanterns"],
      budget: ["Dress up the wreath you already have with a new bow.", "Battery-operated garland with a timer means no cords to run."],
      safety: [
        "Keep the doorway and steps clear so nobody trips.",
        "Use battery LED candles instead of real flames.",
        "Poinsettias can irritate pets — place them out of reach.",
      ],
      services: ["porch"],
    },
    {
      day: 4,
      slug: "affordable-decorating",
      title: "Affordable Christmas decorating",
      summary: "Big impact on a small budget: a wreath, lit shrubs, stake lights and a pair of candy canes.",
      image: img("affordable-decorating"),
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
    },
    {
      day: 5,
      slug: "candy-cane-pathways",
      title: "Candy cane pathways",
      summary: "Guide guests to the door with a cheerful row of candy canes on each side of the walk.",
      image: img("candy-cane-pathways"),
      alt: "Illustration of a front walkway at night lined on both sides with red-and-white candy canes leading to a home with lit palm trees",
      steps: [
        "Measure your walkway and space markers about 3–4 feet apart on each side.",
        "Push stakes into the ground at a slight angle away from the path.",
        "Connect lit markers in one run and hide the cable under mulch or along the edge.",
        "Plug into an outdoor timer so they switch on at dusk.",
      ],
      materials: ["Lit candy cane pathway markers", "Extra ground stakes for sandy soil", "Outdoor-rated extension cord", "Outdoor timer"],
      budget: ["Unlit candy canes plus a strand of mini lights along the edge cost less than lit sets."],
      safety: [
        "Keep markers far enough from the path that they won't trip anyone.",
        "Mark sprinkler heads and irrigation lines before pushing stakes in.",
      ],
      services: ["yard"],
    },
    {
      day: 6,
      slug: "christmas-window-decorations",
      title: "Christmas window decorations",
      summary: "Wreaths, window lights and a candle glow look great from the street and from inside.",
      image: img("christmas-window-decorations"),
      alt: "Illustration of two glowing front windows, each outlined in warm-white lights with a green wreath and red bow in the center, garland on the sills and lit shrubs below",
      steps: [
        "Outline window frames with mini lights using adhesive light clips.",
        "Hang a wreath in each window from the top of the frame with a suction or hook hanger.",
        "Add battery window candles with timers for a soft, classic glow.",
        "Tie it together with garland on the sills or lit shrubs below the windows.",
      ],
      materials: ["Mini lights", "Adhesive light clips", "Window wreaths and hangers", "Battery window candles", "Garland"],
      budget: ["Decorate the street-facing windows only.", "Battery candles with built-in timers need no outlets."],
      safety: ["Don't trap cords in window frames or sliding doors.", "Use LED lights — they stay cool against glass and curtains."],
      services: ["porch"],
    },
    {
      day: 7,
      slug: "backyard-lanai-lighting",
      title: "Magical backyard & lanai lighting",
      summary: "Café string lights across the lanai turn your pool and patio into a holiday hangout.",
      image: img("backyard-lanai-lighting"),
      alt: "Illustration of a Florida screened lanai at night with warm café string lights draped across the ceiling, a pool, patio furniture and a lit palm tree outside",
      steps: [
        "Plan the layout: zig-zag across the lanai or run lines along the frame.",
        "Hang lights from the aluminum frame with clips or zip ties — never through the screen.",
        "Keep a gentle, even drape and keep the plug end near an outdoor outlet.",
        "Add lanterns or a small lit palm by the pool for depth.",
      ],
      materials: ["Outdoor café/Edison string lights (LED)", "Screen-safe clips or zip ties", "Outdoor-rated extension cord", "Smart plug or timer"],
      budget: ["Outdoor string lights can stay up year-round — one purchase, every holiday."],
      safety: [
        "Keep lights and cords well away from the pool and pool equipment.",
        "Use GFCI-protected outdoor outlets only.",
        "Don't puncture or overload the screen enclosure.",
      ],
      services: ["lanai"],
    },
    {
      day: 8,
      slug: "warm-white-vs-multicolored",
      title: "Warm white vs. multicolored lights",
      summary: "Elegant and classic, or fun and nostalgic? How to pick the right lights for your home.",
      image: img("warm-white-vs-multicolored"),
      alt: "Side-by-side illustration of the same Florida home lit two ways: warm-white roofline lights on the left and red, green, gold and white multicolored lights on the right",
      steps: [
        "Warm white suits light-colored stucco, classic and coastal homes, and pairs with any decoration.",
        "Multicolor feels playful and nostalgic — great for families and kid-friendly displays.",
        "Can't decide? Use warm white on the roofline and color on palms or shrubs.",
        "Stick to one color temperature per area so the display looks intentional.",
      ],
      materials: ["Warm-white LED lights (2700–3000K)", "Multicolor LED lights", "Clips and timer"],
      budget: ["Color-changing LED strands give you both looks in one purchase."],
      safety: ["Don't mix old incandescent and LED strands on the same run.", "Follow the maximum strands-per-outlet on the box."],
      services: ["roofline", "palms"],
    },
    {
      day: 9,
      slug: "illuminated-shrubs-and-gardens",
      title: "Illuminated shrubs & gardens",
      summary: "Net lights on shrubs, a lit sago palm and garden stake lights make the whole yard glow.",
      image: img("illuminated-shrubs-and-gardens"),
      alt: "Illustration of a Florida front yard at night with round shrubs covered in net lights, a small light-wrapped palm and glowing garden stake lights",
      steps: [
        "Drape net lights evenly over shrubs, starting from the side nearest the outlet.",
        "Wrap small palms or sagos with mini lights in a spiral.",
        "Add stake lights along garden beds to connect the scene.",
        "Put the whole yard on one timer for an even, tidy look.",
      ],
      materials: ["Net lights", "Mini lights", "Garden stake lights", "Ground stakes for sandy soil", "Outdoor timer"],
      budget: ["Net lights go up in minutes and cost less than wrapping by hand.", "Light the shrubs near the entrance first."],
      safety: ["Keep connections off wet ground — use stakes or plastic connector covers.", "Avoid irrigation heads and run sprinklers away from plugs."],
      services: ["palms"],
    },
    {
      day: 10,
      slug: "indoor-christmas-decorations",
      title: "Indoor Christmas decorations",
      summary: "Tree, lights, ornaments and garland — set up for you so you can enjoy the season.",
      image: img("indoor-christmas-decorations"),
      alt: "Illustration of a cozy living room with a decorated Christmas tree with warm lights and red ornaments, wrapped gifts, a poinsettia and a window showing a palm tree at night",
      steps: [
        "Pick the tree spot first: near an outlet, away from vents and foot traffic.",
        "Assemble or set up the tree and fluff the branches.",
        "Add lights first (inside to out), then garland, then ornaments from large to small.",
        "Finish with garland on shelves or the mantel and a few accents around the room.",
      ],
      materials: ["Tree and stand", "Indoor LED lights", "Ornaments and hooks", "Garland", "Tree skirt"],
      budget: ["Reuse ornaments and add a single new color theme.", "Fresh garland trimmings from the tree lot are often free."],
      safety: ["Keep live trees watered and away from heat sources.", "Don't overload power strips — use one rated for the load."],
      services: ["indoor"],
    },
    {
      day: 11,
      slug: "last-minute-christmas-makeover",
      title: "Last-minute Christmas makeover",
      summary: "Guests on the way? A quick roofline line, a wreath and lit shrubs make a big difference fast.",
      image: img("last-minute-christmas-makeover"),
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
    },
    {
      day: 12,
      slug: "post-holiday-decoration-removal",
      title: "Post-holiday decoration removal",
      summary: "Jack takes everything down, coils the lights and packs it all, labeled for next Christmas.",
      image: img("post-holiday-decoration-removal"),
      alt: "Illustration of a Florida home in daylight with labeled storage bins for lights, decor and wreaths, a neatly coiled light reel and a wreath ready to pack",
      steps: [
        "Unplug everything and take down lights in the reverse order they went up.",
        "Coil each strand around a reel or cardboard and note where it was used.",
        "Pack decorations in labeled bins — fragile items wrapped.",
        "Check clips, hooks and outlets, and remove any leftover adhesive hooks.",
      ],
      materials: ["Storage bins with lids", "Light reels or cardboard", "Labels and marker", "Tissue or bubble wrap"],
      budget: ["Book removal together with installation and plan it once."],
      safety: ["Don't pull strands down by the wire — unclip them.", "Store lights dry to prevent corrosion in Florida humidity."],
      services: ["removal"],
    },
  ] satisfies DecoratingIdea[],
};

export type ChristmasCampaign = typeof christmasCampaign;
