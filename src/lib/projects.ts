// `cut` is where the picture should end, so it stops at a clean break in the page. `full` pictures fill the whole card.
export type Shot = { src: string; w: number; h: number; alt: string; cut?: number; full?: boolean };
export type Project = {
  slug: string;
  name: string;
  kind: string;
  line: string;
  field: string; // background colour taken from the client's own site
  ink: string;
  shot: Shot;
  live?: string; // only sites that load without a warning
  story?: {
    intro: string;
    facts: [string, string][];
    problem: string[];
    work: { title: string; body: string }[];
    result: string;
    quote?: { text: string; by: string };
    gallery: (Shot & { caption: string })[];
  };
};

const s = (name: string, w: number, h: number, alt: string, more: Partial<Shot> = {}): Shot => ({ src: `/images/sites/${name}.webp`, w, h, alt, ...more });
const c = (name: string, w: number, h: number, caption: string) => ({ src: `/images/sites/${name}.webp`, w, h, alt: caption, caption });
const g = (path: string, w: number, h: number, caption: string) => ({ src: `/images/projects/${path}.webp`, w, h, alt: caption, caption });

export const projects: Project[] = [
  {
    slug: "panelparamedics",
    name: "Panel Paramedics",
    kind: "Solar repair, Massachusetts",
    line: "Every repair explained in plain words, with a free quote never more than a tap away.",
    field: "#e6f32b",
    ink: "#101204",
    shot: s("panel", 1800, 6120, "Panel Paramedics website, from the homepage banner to the quote section", { cut: 1060 }),
    live: "https://panelparamedics.com",
  },
  {
    slug: "blissthaispa",
    name: "Bliss Thai Spa",
    kind: "Massage and wellness, Canada",
    line: "A small booking page became a full website with eight treatments and online booking.",
    field: "#3a2616",
    ink: "#f8ead9",
    shot: s("bliss", 1440, 4896, "Bliss Thai Spa website showing its eight signature treatments", { cut: 908 }),
    live: "https://blissthaispa.ca",
  },
  {
    slug: "fashionablyfab",
    name: "FashionablyFab",
    kind: "Lifestyle writer and author",
    line: "A magazine of her own: the blog, the book and the brand partnerships in one place.",
    field: "#c9c4be",
    ink: "#141312",
    shot: s("fab", 1600, 910, "FashionablyFab homepage with a portrait of Natasha Carroll"),
    live: "https://www.fashionablyfab.com",
    story: {
      intro: "Natasha Carroll had a design, a big personality and no website. Now she has a home for her blog, her book and the brands she works with.",
      facts: [["Client", "Natasha Carroll"], ["Pages", "5"], ["Budget", "$1,500, fixed"], ["Built with", "WordPress and Elementor"]],
      problem: [
        "Natasha came with a finished design file and a video explaining how it should feel. The file had no notes on movement, and its phone version was really a tablet layout.",
        "So the parts that make the site feel alive, and the whole phone version, still had to be designed. All of it had to fit a fixed budget.",
      ],
      work: [
        { title: "Turned a video into movement", body: "I worked through her walkthrough and built the scrolling effects and page transitions she described." },
        { title: "Designed the phone version", body: "There was nothing real to copy, so I designed every page for phones to match the feel of the desktop." },
        { title: "Kept to the budget", body: "We agreed on five core pages and set the shop aside for a second phase, instead of squeezing everything in." },
        { title: "Fixed what broke in the move", body: "Going live disconnected the Instagram feed and upset the blog layout. I worked through each problem until it was right." },
      ],
      result: "The site is live with a blog she can publish to herself, a page collecting interest in her book, an email signup and a live Instagram feed. She booked the second phase straight away.",
      quote: { text: "I really love my site. You were able to execute my vision.", by: "Natasha Carroll" },
      gallery: [
        c("fab-about", 1213, 1320, "The about page"),
        c("fab-contact", 1450, 1336, "The contact page"),
        c("fab-blog", 1437, 1383, "The blog"),
        c("fab-work", 1542, 1584, "Speaking, media and partnerships"),
      ],
    },
  },
  {
    slug: "skinechtstudio",
    name: "Skinecht Studio",
    kind: "Skincare studio",
    line: "A calm site for a premium studio, with a page for each treatment and an easy way to book.",
    field: "#8b9284",
    ink: "#10130e",
    shot: s("skinecht", 1448, 1086, "Skinecht Studio website on a laptop and a phone", { full: true }),
    story: {
      intro: "The treatment room already felt premium. The website had to feel the same before anyone read a word.",
      facts: [["Client", "Skinecht Studio"], ["Pages", "5"], ["Budget", "$1,000 to $2,500"], ["Built with", "WordPress and Elementor"]],
      problem: [
        "Skinecht offers facial rejuvenation, Morpheus8 and wellness treatments. Their website did not show the quality people found when they walked in.",
        "New visitors needed to trust the studio, understand each treatment and book without hunting around.",
      ],
      work: [
        { title: "Set a quiet, careful look", body: "Soft greens, generous space and elegant type, used the same way on every page." },
        { title: "Gave each treatment its own page", body: "What it is, what it helps with and how to book, in that order." },
        { title: "Made booking the easy next step", body: "Every page leads towards an appointment, with fewer clicks to get there." },
        { title: "Chose the photos with care", body: "I worked with the studio's own photography to keep the feeling warm and real." },
      ],
      result: "Five pages that look like the studio feels, work properly on phones and are set up so Google can understand each treatment.",
      gallery: [],
    },
  },
  {
    slug: "neptune",
    name: "21 Neptune Apartments",
    kind: "New apartments, Massachusetts",
    line: "One clear page with the rooms, the features and the location, built around booking a tour.",
    field: "#ecdfce",
    ink: "#1d1712",
    shot: s("neptune", 1329, 592, "21 Neptune Apartments website"),
  },
  {
    slug: "lotusledger",
    name: "Lotus Ledger",
    kind: "Software for nail salons",
    line: "Words, graphics and movement, all made from scratch for a new salon product.",
    field: "#461826",
    ink: "#fbe9ee",
    shot: s("lotus", 1440, 4896, "Lotus Ledger website for nail salon software", { cut: 780 }),
    live: "https://www.lotusledger.io",
    story: {
      intro: "A new product for nail salons, with no words, no pictures and high expectations.",
      facts: [["Client", "Lotus Ledger"], ["Scope", "One long product page"], ["Supplied by the client", "The idea"], ["Built with", "Custom code"]],
      problem: [
        "Lotus Ledger runs bookings, payments and staff for nail salons. The owners wanted a site as polished as the big payment companies, but had no text or images ready.",
        "The first version was built in WordPress. When they asked for much richer movement, it was the wrong tool, so I said so and rebuilt it.",
      ],
      work: [
        { title: "Wrote the words", body: "I turned the product into plain sentences a salon owner would recognise." },
        { title: "Made the pictures", body: "I designed the product screens and device images, because none existed." },
        { title: "Rebuilt it in custom code", body: "That gave the page the scrolling movement they wanted without slowing it down." },
        { title: "Put it in their own accounts", body: "The code and hosting belong to them, so they are never tied to me." },
      ],
      result: "A finished product site, live on the client's own hosting, with original words and graphics throughout.",
      gallery: [
        c("lotus-hero", 1616, 868, "An earlier version of the opening screen"),
        g("lotusledger/shot1", 1920, 1440, "Phone screens"),
        c("lotus-form", 1392, 1236, "The demo form and footer"),
      ],
    },
  },
  {
    slug: "cognitrex",
    name: "Hana Dhanji and Cognitrex",
    kind: "Executive and her company",
    line: "A 26-page company site and a personal site, both finished for a national press launch.",
    field: "#cfccc6",
    ink: "#141414",
    shot: s("hana", 1625, 1126, "Hana Dhanji personal website", { cut: 780 }),
    story: {
      intro: "The press release had a date. The website did not exist yet.",
      facts: [["Client", "Hana Dhanji"], ["Pages", "26, plus 5"], ["Deadline", "January 1, fixed"], ["Built with", "WordPress and Elementor"]],
      problem: [
        "Cognitrex was a brand-new company with news going out nationally. It needed something live within two days, then a full 26-page website.",
        "Halfway through, the hosting changed. Then the founder needed a second website for herself, to an exact brand guide.",
      ],
      work: [
        { title: "Got a page up the same day", body: "A simple holding page went live before the press release, at no extra charge." },
        { title: "Built all 26 pages", body: "Platform, services and eight pages for different kinds of customer." },
        { title: "Moved hosts midway", body: "I moved the whole build to the new hosting without missing a date." },
        { title: "Followed the brand guide exactly", body: "The personal site uses the specified typeface, colours and four approved photos." },
      ],
      result: "Two finished websites, delivered on time through a change of hosting and a change of design.",
      quote: { text: "Excellent work. We couldn't have done it without you.", by: "Cognitrex" },
      gallery: [
        c("cognitrex", 1276, 920, "The Cognitrex homepage"),
        c("cog-portal", 1040, 968, "A product page"),
        g("cognitrex/mobile", 1920, 1440, "On phones"),
      ],
    },
  },
  {
    slug: "landbeagle",
    name: "Land Beagle",
    kind: "Land marketplace",
    line: "Buyers search, sellers apply to list, and the owner runs it all from one screen.",
    field: "#c2602c",
    ink: "#1a0c04",
    shot: s("beagle", 1786, 852, "Land Beagle homepage with a land search"),
    story: {
      intro: "A place to buy and sell land, where every seller is checked first and one person can run the whole thing.",
      facts: [["Client", "Land Beagle"], ["Scope", "Marketplace and control panel"], ["Sellers", "Checked before listing"], ["Built with", "Custom code"]],
      problem: [
        "Land Beagle needed more than a website. Buyers had to search by place and price. Sellers had to apply, be approved, then list and answer messages.",
        "And the owner needed to manage it without being technical.",
      ],
      work: [
        { title: "Built a search that fits land", body: "Buyers filter by state, county, city, price and acreage." },
        { title: "Kept out anonymous sellers", body: "Each seller applies and is approved before a listing can appear." },
        { title: "Tied listings to parcel numbers", body: "Every property carries its official number, so records match the real world." },
        { title: "Made one screen to run it all", body: "Listings, applications, messages, invoices and blog posts live in one control panel." },
      ],
      result: "A working marketplace with search, messaging, seller approval, a rewards scheme and invoicing, all built for this business.",
      gallery: [
        c("beagle-dash", 1714, 932, "The owner's control panel"),
        c("beagle-list", 1724, 892, "Managing listings"),
        c("beagle-about", 1270, 1296, "About page and latest listings"),
      ],
    },
  },
  {
    slug: "penguinkeys",
    name: "Penguin Keys",
    kind: "Online store, game keys and gift cards",
    line: "A bright store that makes a big catalogue easy to shop.",
    field: "#4a21b5",
    ink: "#f3edff",
    shot: s("penguin", 1440, 4479, "Penguin Keys online store", { cut: 806 }),
    live: "https://penguinkeys.com",
  },
];

export const project = (slug: string) => projects.find((p) => p.slug === slug)!;
export const stories = projects.filter((p) => p.story);
