/**
 * Unique, local content for each service-area page (/areas/<slug>).
 *
 * Only public, verifiable facts about each place (county, well-known
 * neighborhoods, landmarks) plus practical lock and home-repair notes.
 * Nothing here makes claims about the business itself (no response times,
 * licenses, ratings or prices). A configured city without an entry here
 * still gets a page built from the shared template.
 */
export type AreaDetail = {
  /** County (or "Village in …" style description) shown in the page intro. */
  county: string;
  /** One or two sentences about the place, written for someone who lives there. */
  intro: string;
  /** Neighborhoods, communities and landmarks people search with. */
  places: string[];
  /** Practical, locally relevant notes (lock care, common jobs). */
  tips: { title: string; text: string }[];
};

const coastalFL = {
  title: "Salt air and humidity are hard on locks",
  text: "Near the Gulf and the bay, moisture and salt can make locks stiff or corroded. If a key is getting hard to turn, get it cleaned, lubricated or replaced before it fails and locks you out.",
};
const stormFL = {
  title: "Hurricane-season prep",
  text: "Before storm season, check that exterior doors latch and lock firmly, and that sliding-door and gate locks still work. Loose hinges and strike plates are quick fixes.",
};
const winterMI = {
  title: "Frozen and sticking locks in winter",
  text: "Michigan winters can freeze car door locks and stiffen exterior deadbolts. Don't force a frozen key, because it can snap in the lock. Call instead and we'll help you get in.",
};
const rekeyMove = {
  title: "Just moved in?",
  text: "You don't know how many copies of your old keys are out there. Rekeying your existing locks is a simple way to make sure only you have access.",
};
const rentals = {
  title: "Rentals and turnovers",
  text: "Landlords and property managers can bundle rekeying with a punch list of small repairs between tenants, so the unit is ready for the next move-in.",
};

export const areaDetails: Record<string, AreaDetail> = {
  // ── Tampa Bay Area, FL ───────────────────────────────────────────
  tampa: {
    county: "Hillsborough County",
    intro:
      "From downtown high-rises and Ybor City storefronts to family homes in South Tampa, Seminole Heights and New Tampa, we come to you anywhere in Tampa for lockouts, lock work and home repairs.",
    places: ["Downtown Tampa", "Ybor City", "South Tampa", "Hyde Park", "Seminole Heights", "Westchase", "Carrollwood", "New Tampa"],
    tips: [rekeyMove, rentals, stormFL],
  },
  "st-petersburg": {
    county: "Pinellas County",
    intro:
      "Whether you're in a downtown St. Pete condo, a bungalow in the Old Northeast or Historic Kenwood, or a home near the water, we'll come to your door for lockouts, rekeying and the small repairs on your list.",
    places: ["Downtown St. Petersburg", "Old Northeast", "Historic Kenwood", "Snell Isle", "Shore Acres", "Crescent Lake", "Pinellas Point"],
    tips: [coastalFL, rekeyMove, stormFL],
  },
  clearwater: {
    county: "Pinellas County",
    intro:
      "Locked out of a vacation rental on Clearwater Beach, a home in Countryside or a business downtown? We come to you across Clearwater for lock help and everyday home repairs.",
    places: ["Clearwater Beach", "Downtown Clearwater", "Countryside", "Island Estates", "Sand Key"],
    tips: [coastalFL, rentals, stormFL],
  },
  brandon: {
    county: "Hillsborough County",
    intro:
      "We serve Brandon and the surrounding communities east of Tampa, from established neighborhoods to newer subdivisions, for home, car and business lockouts, rekeying and handyperson jobs.",
    places: ["Brandon", "Valrico", "Seffner", "Bloomingdale"],
    tips: [rekeyMove, rentals, stormFL],
  },
  largo: {
    county: "Pinellas County",
    intro:
      "Largo sits between Clearwater and St. Petersburg, with plenty of single-family homes, condos and mobile-home communities. We come to you there for lockouts, lock repair and small home repairs.",
    places: ["Largo", "Belleair Bluffs", "Seminole", "Indian Rocks Beach"],
    tips: [coastalFL, rekeyMove, stormFL],
  },
  riverview: {
    county: "Hillsborough County",
    intro:
      "Riverview and its newer neighborhoods along the Alafia River have grown fast. If you've just bought a home there, or you're locked out, we'll come to your door.",
    places: ["Riverview", "Boyette", "Gibsonton", "Apollo Beach"],
    tips: [rekeyMove, rentals, stormFL],
  },
  "wesley-chapel": {
    county: "Pasco County",
    intro:
      "From Wiregrass and Seven Oaks to Meadow Pointe and Epperson, many Wesley Chapel homes are new builds. If you've just moved into one, rekeying or a smart lock install is worth doing before you unpack.",
    places: ["Seven Oaks", "Meadow Pointe", "Wiregrass Ranch", "Epperson", "Saddlebrook"],
    tips: [rekeyMove, rentals, stormFL],
  },
  "palm-harbor": {
    county: "Pinellas County",
    intro:
      "We serve Palm Harbor and North Pinellas, including Ozona, Crystal Beach and the areas toward Dunedin and Tarpon Springs, for lockouts, lock changes and repairs around the house.",
    places: ["Palm Harbor", "Ozona", "Crystal Beach", "East Lake", "Dunedin", "Tarpon Springs"],
    tips: [coastalFL, rekeyMove, stormFL],
  },

  lakeland: {
    county: "Polk County",
    intro:
      "Lakeland sits along I-4 between Tampa and Orlando, with homes around its many lakes, from Lake Morton and Lake Hollingsworth to the neighborhoods near Florida Southern College. We come to you there for lockouts, rekeying and small home repairs.",
    places: ["Downtown Lakeland", "Lake Morton", "Lake Hollingsworth", "Dixieland", "South Lakeland", "Lakeland Highlands"],
    tips: [rekeyMove, rentals, stormFL],
  },
  "plant-city": {
    county: "Hillsborough County",
    intro:
      "Plant City, in eastern Hillsborough County and home of the Florida Strawberry Festival, mixes historic downtown homes, farms and newer subdivisions. We come to you there for home, car and business lockouts, lock work and handyperson jobs.",
    places: ["Historic Downtown Plant City", "Walden Lake", "Dover", "Turkey Creek"],
    tips: [rekeyMove, rentals, stormFL],
  },

  // ── Clarkston, MI area (Oakland County) ──────────────────────────
  clarkston: {
    county: "Oakland County",
    intro:
      "We serve the Village of Clarkston and the lake neighborhoods around it. We come to you for home and car lockouts, rekeying, lock repair and the odd jobs that pile up.",
    places: ["Village of Clarkston", "Independence Township", "Deer Lake", "Pine Knob area"],
    tips: [winterMI, rekeyMove, rentals],
  },
  waterford: {
    county: "Oakland County",
    intro:
      "Waterford Township is known for its many lakes, along with plenty of homes, cottages and rentals. We come to you there for lockouts, rekeying and small repairs.",
    places: ["Waterford Township", "Williams Lake", "Elizabeth Lake", "Cass Lake", "Drayton Plains"],
    tips: [winterMI, rentals, rekeyMove],
  },
  "independence-township": {
    county: "Oakland County",
    intro:
      "Independence Township surrounds the Village of Clarkston, with neighborhoods along Sashabaw Road, M-15 and the area's many lakes. We come to you for lock help and handyperson work.",
    places: ["Sashabaw Road area", "M-15 area", "Deer Lake", "Lake Oakland"],
    tips: [winterMI, rekeyMove, rentals],
  },
  "lake-orion": {
    county: "Oakland County",
    intro:
      "We serve the Village of Lake Orion and Orion Township, from homes around Lake Orion itself to newer subdivisions, for lockouts, lock changes and repairs around the house.",
    places: ["Village of Lake Orion", "Orion Township", "Lake Orion (the lake)", "Keatington"],
    tips: [winterMI, rekeyMove, rentals],
  },
  "auburn-hills": {
    county: "Oakland County",
    intro:
      "Auburn Hills mixes homes, apartments and student rentals near Oakland University with offices and businesses. We come to you for home, business and car lockouts and lock work.",
    places: ["Downtown Auburn Hills", "Oakland University area", "Great Lakes Crossing area"],
    tips: [winterMI, rentals, rekeyMove],
  },
  pontiac: {
    county: "Oakland County (county seat)",
    intro:
      "Pontiac, the Oakland County seat, has historic homes, apartments and downtown businesses. We come to you there for lockouts, rekeying, lock repair and small home repairs.",
    places: ["Downtown Pontiac", "Seminole Hills", "Pontiac lakes area"],
    tips: [winterMI, rentals, rekeyMove],
  },
};
