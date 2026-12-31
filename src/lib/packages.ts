/** What a website costs, by size. Used by the package builder and the cost calculator. The Prices list in ui.tsx repeats the figures, so change both. */
export const bases: { name: string; low: number; high: number; say: string }[] = [
  { name: "One page", low: 250, high: 400, say: "a one page website" },
  { name: "Up to five pages", low: 500, high: 800, say: "a website with up to five pages" },
  { name: "Six to eight pages", low: 650, high: 900, say: "a website with six to eight pages" },
  { name: "Nine to twelve pages", low: 900, high: 1800, say: "a website with nine to twelve pages" },
  { name: "Small online store", low: 650, high: 850, say: "a small online store" },
];

/** Things that can start with the website. Give one a `once` price and it joins the total; without one it says "Quoted for you". */
export type Add = { id: string; name: string; why: string; say: string; once?: number; monthly?: number };
export const adds: { name: string; items: Add[] }[] = [
  {
    name: "Get found",
    items: [
      { id: "tracking", name: "Advanced analytics", why: "Counts the calls, forms and button clicks, so you know what's bringing people in.", say: "advanced analytics" },
      { id: "ai-search", name: "Ready for Google and AI answers", why: "SEO, AEO and GEO: clear pages and business details that Google and tools like ChatGPT can understand.", say: "Google and AI search setup" },
      { id: "profile", name: "Google Business Profile", why: "So you can appear on Google Maps and collect reviews.", say: "a Google Business Profile", once: 80 },
    ],
  },
  {
    name: "Answer faster",
    items: [
      { id: "replies", name: "Booking and automatic replies", why: "People book a time or hear back straight away, even when you're busy.", say: "booking and automatic replies" },
      { id: "agent", name: "One AI agent", why: "Answers common questions from your own information, and hands over to you. Worth it if people already call or message you.", say: "an AI agent" },
    ],
  },
  {
    name: "Look the part, and stay that way",
    items: [
      { id: "logo", name: "A simple logo", why: "In files you can use anywhere.", say: "a logo", once: 100 },
      { id: "email", name: "Business email", why: "Your name at your own web address, set up on your phone and computer.", say: "business email", once: 100 },
      { id: "care", name: "Monthly care", why: "Updates, backups, checks and small edits. Starts after your 14 days of free support.", say: "monthly care", monthly: 100 },
    ],
  },
];

export const starts: { name: string; why: string; ids: string[] }[] = [
  { name: "Just the website", why: "A good start if you're testing an idea or watching the budget.", ids: [] },
  { name: "Website and get found", why: "For a business that needs strangers to find it, and wants to know what's working.", ids: ["tracking", "ai-search", "profile"] },
  { name: "Everything from day one", why: "For a business that's already busy, already gets calls or messages, and wants it all handled together.", ids: ["tracking", "ai-search", "profile", "replies", "agent", "care"] },
];
