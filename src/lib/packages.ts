/** What a website costs, by size, and what's handed over. Used by the package builder and the cost calculator. The Prices list in ui.tsx repeats the figures, so change both. */
export const bases: { name: string; low: number; high: number; say: string; get: string[] }[] = [
  { name: "One page", low: 250, high: 400, say: "a one page website", get: ["One page with up to five sections, on your own domain", "A form, booking link or payment button that's been tested"] },
  { name: "Up to five pages", low: 500, high: 800, say: "a website with up to five pages", get: ["Up to five pages, designed for your business", "A contact form that's been tested"] },
  { name: "Six to eight pages", low: 650, high: 900, say: "a website with six to eight pages", get: ["Six to eight pages, with one for each service", "A contact form that's been tested"] },
  { name: "Nine to twelve pages", low: 900, high: 1800, say: "a website with nine to twelve pages", get: ["Nine to twelve pages, with your old content moved across", "A contact form that's been tested"] },
  { name: "Small online store", low: 650, high: 850, say: "a small online store", get: ["Your products online, with payments and delivery set up", "A test order, checked from start to finish"] },
];
/** Handed over with every website. */
export const always = ["A layout that works properly on phones", "Full access, in your name", "14 days of support for small changes"];

/** A small made-up picture of the finished thing. It's always labelled as an example. */
export type Sample =
  | { kind: "bars"; title: string; rows: [string, number][]; note: string }
  | { kind: "facts"; title: string; rows: [string, string][] }
  | { kind: "chat"; title: string; lines: [who: "them" | "you", text: string][]; note?: string }
  | { kind: "place"; title: string; about: string; actions: string[] }
  | { kind: "logo"; title: string };

/**
 * Things that can start with the website. Give one a `once` price and it joins the total; without one it says "Quoted for you".
 * `have` is its line in the running list. `get`, `matters` and `wait` appear when someone opens it. Promise only what is really handed over.
 */
export type Add = { id: string; name: string; why: string; say: string; once?: number; from?: boolean; monthly?: number; have: string; get: string[]; matters: string; wait: string; sample: Sample };
export const adds: { name: string; items: Add[] }[] = [
  {
    name: "Get found",
    items: [
      {
        id: "tracking", name: "Advanced analytics", why: "Counts the calls, forms and button clicks, so you know what's bringing people in.", say: "advanced analytics", once: 150,
        have: "Your own numbers page, counting calls, forms and clicks",
        get: ["Google Analytics and Search Console, in your own account", "Calls, forms and button clicks counted and tested", "A short walk through what to look at"],
        matters: "Without it you're guessing. With it, you can see which page or advert brings people in, and stop paying for the ones that don't.",
        wait: "You can wait if nearly all your work comes from people you already know.",
        sample: { kind: "bars", title: "Last month", rows: [["Clicks on Book now", 22], ["Calls from the website", 14], ["Forms sent", 9]], note: "Most came from Google search." },
      },
      {
        id: "ai-search", name: "Ready for Google and AI answers", why: "SEO, AEO and GEO: clear pages and business details that Google and tools like ChatGPT can understand.", say: "Google and AI search setup",
        have: "Pages and business details that Google and AI tools can read",
        get: ["Titles and headings written for the words people search", "Your services, area and hours, clear and the same everywhere", "Answers to your customers' common questions, on the page"],
        matters: "People ask Google and ChatGPT before they ask you. Clear details give both something correct to work with. Nobody can promise a position, but unclear details make it harder.",
        wait: "You can wait if you only need a page to send to people you've already met.",
        sample: { kind: "facts", title: "What Google and AI tools can read", rows: [["What you do", "Deep cleaning, move-out cleaning"], ["Where", "Your town and 15 miles around"], ["When", "Monday to Saturday, 8 to 6"], ["Asked often", "Do you bring your own supplies?"]] },
      },
      {
        id: "profile", name: "Google Business Profile", why: "So you can appear on Google Maps and collect reviews.", say: "a Google Business Profile", once: 80,
        have: "Your business set up for Google Maps and reviews",
        get: ["Your profile filled in, with services, hours and photos", "Your website and phone number connected", "A link you can send to happy customers for a review"],
        matters: "When someone nearby searches, the map is often the first thing they see. They can call you without opening your website.",
        wait: "Skip it if you only work online and never meet customers. Google doesn't list those businesses.",
        sample: { kind: "place", title: "Your business", about: "Cleaning service. Open until 6 pm", actions: ["Call", "Directions", "Website"] },
      },
    ],
  },
  {
    name: "Answer faster",
    items: [
      {
        id: "replies", name: "Booking and automatic replies", why: "People book a time or hear back straight away, even when you're busy.", say: "booking and automatic replies",
        have: "A booking link, and replies that send themselves",
        get: ["Your calendar and booking link on the website", "An automatic reply and reminders, in your words", "A full test with a pretend customer"],
        matters: "People often message more than one business. A quick reply keeps them with you while you finish the job you're on.",
        wait: "You can wait if you get a few messages a week and answer them the same day.",
        sample: { kind: "chat", title: "Tuesday, 8:42 pm", lines: [["them", "Hi, can you do Friday morning?"], ["you", "Thanks for your message. I'm with a customer until 5. You can pick a time here, or I'll reply tonight."]], note: "Sent automatically, in under a minute." },
      },
      {
        id: "agent", name: "One AI agent", why: "Answers common questions from your own information, and hands over to you. Worth it if people already call or message you.", say: "an AI agent", once: 300, from: true,
        have: "An AI agent for one job, tested before anyone meets it",
        get: ["One job, chosen with you", "Answers written from your own information, with rules for what it must never say", "A handover to you by email, text or WhatsApp"],
        matters: "It answers the same ten questions at any hour, so you only step in when someone needs a person.",
        wait: "Wait if you don't have many enquiries yet. It can't answer people who aren't there.",
        sample: { kind: "chat", title: "Sunday, 10:15 pm", lines: [["them", "Do you work on Saturdays? And how much for a three bedroom house?"], ["you", "I'm the AI assistant. Yes, Saturdays 8 to 2. The price depends on the house, so I won't guess. Shall I ask the owner to send you a quote?"]] },
      },
    ],
  },
  {
    name: "Look the part, and stay that way",
    items: [
      {
        id: "logo", name: "A simple logo", why: "In files you can use anywhere.", say: "a logo", once: 100,
        have: "A logo, in files for web and print",
        get: ["A clean logo that matches your website", "Versions for light and dark backgrounds", "Files for your website, print and social media"],
        matters: "Your website, van, invoice and Facebook page look like the same business, so people recognise you.",
        wait: "Skip it if you already have one you like. I'll use that.",
        sample: { kind: "logo", title: "Your name" },
      },
      {
        id: "email", name: "Business email", why: "Your name at your own web address, set up on your phone and computer.", say: "business email", once: 100,
        have: "Email at your own web address, on your phone and computer",
        get: ["An address such as hello@ your own domain", "Set up on your phone and computer", "The settings that help your emails stay out of spam"],
        matters: "A quote from your own address looks like it came from a real business. It also stays yours if you ever change website.",
        wait: "Skip it if you already have one that works.",
        sample: { kind: "facts", title: "New message", rows: [["From", "hello@ your own domain"], ["To", "Your customer"], ["Subject", "Your quote for Friday"]] },
      },
      {
        id: "care", name: "Monthly care", why: "Updates, backups, checks and small edits. Starts after your 14 days of free support.", say: "monthly care", monthly: 100,
        have: "Someone looking after it every month",
        get: ["Updates, backups and checks done for you", "Small edits when you ask for them", "One person to message when something looks wrong"],
        matters: "Websites age quietly. An old plugin or a broken form can cost you customers for weeks before anyone tells you.",
        wait: "You can wait if you're happy to do the updates and backups yourself.",
        sample: { kind: "facts", title: "This month", rows: [["Updates", "Done and checked"], ["Backup", "Saved"], ["Contact form", "Tested, working"], ["Your edit", "New opening hours added"]] },
      },
    ],
  },
];

export const starts: { name: string; why: string; ids: string[] }[] = [
  { name: "Just the website", why: "A good start if you're testing an idea or watching the budget.", ids: [] },
  { name: "Website and get found", why: "For a business that needs strangers to find it, and wants to know what's working.", ids: ["tracking", "ai-search", "profile"] },
  { name: "Everything from day one", why: "For a business that's already busy, already gets calls or messages, and wants it all handled together.", ids: ["tracking", "ai-search", "profile", "replies", "agent", "care"] },
];
