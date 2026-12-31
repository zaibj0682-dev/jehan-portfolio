// The guide for clients whose website has just gone live. Sales figures are markers, never promises.

export type KindId = "trades" | "wellness" | "advice" | "coach" | "property" | "shop";
export type WayId = "profile" | "people" | "seo" | "ads" | "social" | "email";

export type Kind = {
  id: KindId;
  name: string; // follows "I run"
  short: string;
  one: string; // what one sale is called
  many: string;
  sale: number; // example only; the reader changes it
  customers: number;
  times: number;
  lines: [string, string, string, string, string, string]; // one per stage
  ways: WayId[]; // best first
  why: string;
};

export const kinds: Kind[] = [
  {
    id: "trades", name: "a trade or home service", short: "Trades", one: "job", many: "jobs", sale: 500, customers: 180, times: 1,
    lines: [
      "Tap your own phone number on your own website. If it doesn't start a call, fix that first.",
      "Before you leave a finished job, take the photo and ask for the review. That moment won't come back.",
      "Give each main job its own page, with the towns you cover. People search \"leaking roof\" and a place name.",
      "You can't answer the phone on a ladder. An instant text saying when you'll call back can.",
      "Your first hire is often the person who answers and books, not another pair of hands on site.",
      "Yearly check-ups and service plans fill the quiet months, and you already know the customer.",
    ],
    ways: ["profile", "ads", "people", "seo", "email", "social"],
    why: "When something breaks, people search and call. Be there, with reviews, when they do.",
  },
  {
    id: "wellness", name: "a spa, salon or clinic", short: "Spas and clinics", one: "visit", many: "visits", sale: 90, customers: 250, times: 4,
    lines: [
      "Book a visit through your own website, start to finish, on your phone. Then cancel it.",
      "Ask your first clients to book the next visit before they leave. A full diary starts with the same people coming back.",
      "Show the room, the people and the prices. A nervous new client is looking for all three.",
      "Reminders the day before mean fewer empty chairs, and nobody has to make the calls.",
      "Your own hours are the limit now. The next step is another chair, room or therapist.",
      "Memberships and gift cards bring money in before the visit happens.",
    ],
    ways: ["profile", "social", "email", "people", "seo", "ads"],
    why: "People choose somewhere close that feels right. Your Google profile shows you're close, and your photos show how it feels.",
  },
  {
    id: "advice", name: "a law, finance or consulting practice", short: "Law and finance", one: "client", many: "clients", sale: 1500, customers: 65, times: 1,
    lines: [
      "Read your homepage as a worried stranger. Can you tell who you help, and what happens after you call?",
      "Take ten people who already trust your work for coffee, and tell them exactly who you want to meet.",
      "Answer the questions clients always ask, one page each. Those pages bring in people who have that problem today.",
      "A short form before the first call saves you from meetings that were never going to work.",
      "Turn what you do every time into a fixed package. It's easier to buy, and easier to hand to someone else.",
      "Monthly retainers mean you don't start every January at zero.",
    ],
    ways: ["people", "seo", "profile", "ads", "email", "social"],
    why: "Trust comes first, so introductions do the most. Then your website answers the questions people ask before they call.",
  },
  {
    id: "coach", name: "a coaching, writing or speaking business", short: "Coaches and authors", one: "sale", many: "sales", sale: 600, customers: 140, times: 1,
    lines: [
      "Your homepage should ask for one thing. Book a call, buy the book or join the list.",
      "Help a few people closely, then ask if you can share what changed for them, in their own words.",
      "Give away one useful thing in return for an email address. Followers can vanish with an app. A list is yours.",
      "Let people pick a time themselves, and send a kind reminder to the ones who nearly booked.",
      "One to one runs out of hours. A group or a course teaches many people at once.",
      "A book, a talk and a programme can each lead to the next. Build them in that order of ease.",
    ],
    ways: ["email", "social", "people", "seo", "ads", "profile"],
    why: "People buy from someone they've got to know. An email list lets you be known without starting again every day.",
  },
  {
    id: "property", name: "a property or home design business", short: "Property", one: "deal", many: "deals", sale: 2500, customers: 40, times: 1,
    lines: [
      "Ask for a tour through your own website and see how long the reply takes to reach you.",
      "Your past clients know who is moving next. Call them before you spend anything on adverts.",
      "Make one good page for each building, area or type of project, with large honest photos.",
      "The first person to answer often gets the viewing. Make sure an answer goes out straight away.",
      "Hand over the photos, listings and paperwork. Keep the conversations.",
      "Become the name for one area or one kind of home, then repeat it in the next.",
    ],
    ways: ["people", "profile", "ads", "seo", "social", "email"],
    why: "Each deal is worth a lot, and most start with a name someone was given. Your website confirms it was good advice.",
  },
  {
    id: "shop", name: "an online shop", short: "Online shops", one: "order", many: "orders", sale: 60, customers: 1000, times: 1.5,
    lines: [
      "Buy something from yourself with a real card. Check the emails, then refund it.",
      "Your first orders come from people you tell. Ask each one what nearly stopped them buying.",
      "Better photos and clearer delivery costs usually help more than more visitors.",
      "Someone who fills a basket and leaves is worth one friendly reminder.",
      "Packing boxes at midnight isn't growth. Price up a helper or a fulfilment company.",
      "The second order costs far less to win than the first. Give people a reason to return.",
    ],
    ways: ["email", "social", "ads", "seo", "people", "profile"],
    why: "Nobody walks past an online shop. You go to where people already look, then bring them back by email.",
  },
];

export type Stage = {
  id: string;
  sales: number;
  name: string;
  title: string;
  body: string;
  checks: string[];
  trap: string;
  add: [name: string, why: string][]; // small things worth adding at this stage
  help: [slug: string, why: string][];
};

export const stages: Stage[] = [
  {
    id: "open", sales: 0, name: "Open the doors",
    title: "First, check the door is unlocked.",
    body: "A new website is a shop on a quiet street. It's ready, and nobody knows it's there yet. Before you invite people in, spend an hour making sure everything works.",
    checks: [
      "Send yourself a message through your contact form, and see it arrive",
      "Open every page on your phone and tap every button",
      "Keep your domain, hosting and website logins in one safe place, in your name",
      "Use an email address at your own domain",
      "Sort out the paperwork: registration, tax number, a separate bank account",
    ],
    trap: "Redesigning it again before a single customer has seen it.",
    add: [
      ["Visitor numbers", "Google Analytics and Search Console, free from Google. Start now, because they can't count the past."],
      ["Privacy page and cookie notice", "Needed in many places once you count visitors or collect names."],
    ],
    help: [["moves-and-email", "Your own email address, set up on your phone and computer"]],
  },
  {
    id: "first", sales: 10_000, name: "First customers",
    title: "Your first customers come from people, not from Google.",
    body: "This part feels small and a bit awkward. It's also where you find out what people really want, what they'll pay and which words they use. No advert can tell you that.",
    checks: [
      "Message people you know one at a time, with your link and who you're looking for",
      "Create your Google Business Profile. It's free",
      "Ask every happy customer for a review. Never offer a reward, because Google doesn't allow it",
      "Take real photos of your work, your place or yourself",
      "Write down how each customer found you",
    ],
    trap: "Adverts, five social accounts and a new logo, all in the same month.",
    add: [
      ["Google reviews on your website", "So people see them without leaving the page."],
      ["A WhatsApp or call button", "For people who'd rather talk than fill in a form."],
    ],
    help: [["google-visibility", "Your Google profile set up properly. Once is $80"], ["landing-page", "One page for one offer, if that's all you need to test"]],
  },
  {
    id: "found", sales: 100_000, name: "Get found",
    title: "Now strangers need to find you.",
    body: "Friends run out. This is where a website without marketing goes quiet, and where most people start doing a little of everything. Pick one or two ways to be found and give them a fair chance.",
    checks: [
      "Choose one or two ways to be found, and stay with them for three months",
      "Give each main thing you sell its own page",
      "Look at your visitor numbers once a month, and write down what you see",
      "Answer your customers' most common questions on your website",
      "Set a monthly amount you can afford while you're still learning",
    ],
    trap: "Changing the plan every two weeks because nothing has happened yet.",
    add: [
      ["Ready for AI answers", "SEO, AEO and GEO. Your services, area and hours made clear, so Google and tools like ChatGPT can understand them."],
      ["Advanced analytics", "Counts calls, forms and clicks, and shows which page or advert each one came from."],
      ["Newsletter sign-up", "Keeps the people who aren't ready yet. Connected to Mailchimp or the tool you use."],
      ["Advert tracking", "The Google or Facebook tag that tells you which adverts led to a customer."],
    ],
    help: [["google-visibility", "Steady monthly work that builds up over time"], ["google-ads", "Quicker to start, and it stops when you stop paying"]],
  },
  {
    id: "keep", sales: 250_000, name: "Stop the leaks",
    title: "You don't need more enquiries. You need to stop losing them.",
    body: "Messages arrive while you're working. Quotes go out and nobody follows up. It doesn't feel like losing money, because you never see it leave. This is the moment for automation, and not before.",
    checks: [
      "Send an automatic reply the moment someone gets in touch",
      "Let people book or pay without waiting for you",
      "Follow up every quote at least once",
      "Keep every customer in one list, not in your head",
      "Send past customers something useful a few times a year",
    ],
    trap: "Buying a big system with forty features to fix one missed phone call.",
    add: [
      ["A customer list (CRM)", "Everyone in one place, with what was said and what happens next."],
      ["A quote form that does the sums", "People answer a few questions and get a rough price straight away."],
      ["A chat assistant", "Answers the ten questions you're tired of answering. It's the simplest kind of AI agent."],
    ],
    help: [["booking-and-follow-up", "Replies, booking and reminders that work while you do"]],
  },
  {
    id: "team", sales: 500_000, name: "Let go",
    title: "The business is full. So are you.",
    body: "Everything still goes through you, so the business can't grow past your own hours. The work now is handing things over without letting the quality slip.",
    checks: [
      "Write down how you do the three jobs you repeat most",
      "Hand one of them to someone else",
      "If you're always fully booked, raise your prices",
      "Get the website, updates and backups off your list",
      "Look at the same five numbers every month",
    ],
    trap: "Hiring someone before you can explain what the job is.",
    add: [
      ["An AI agent for one repeated job", "Answering calls, booking or chasing quotes. Start with one."],
      ["A monthly report", "The same few numbers on one page, so you don't have to go looking."],
      ["A client portal", "People find their own files, invoices and progress."],
    ],
    help: [["ai-agents", "One repeated job, handed to an AI agent you stay in charge of"], ["care", "Updates, backups and small changes done for you"], ["web-app", "A portal or dashboard, when a spreadsheet can't cope"]],
  },
  {
    id: "million", sales: 1_000_000, name: "Repeat what works",
    title: "One million is the same thing, done well, many more times.",
    body: "Nothing magic happens here. You know who buys, where they come from and what it costs to win them. So you do more of that and drop the rest. Remember that this is sales, not what you take home.",
    checks: [
      "Know which service or product really makes the profit",
      "Know what it costs you to win one customer",
      "Give people a reason to come back, or to pay monthly",
      "Take a week off and see what breaks",
      "Add one new place, service or team at a time",
    ],
    trap: "Adding something new because the thing that works has become boring.",
    add: [
      ["One dashboard", "Sales, enquiries and adverts together, for you and your team."],
      ["Agents that work together", "One answers, one books and one follows up, with a person checking."],
      ["A second language", "Often the quickest way to a new group of customers in the same town."],
    ],
    help: [["redesign", "When the business has outgrown the website it started with"], ["google-ads", "More of what already works, in the next town"]],
  },
];

export const ways: Record<WayId, { name: string; body: string; soon: string; cost: string; href?: string; link?: string }> = {
  profile: { name: "Google Business Profile", body: "The box with your reviews, hours and map. It's for businesses that meet customers in person.", soon: "Days to set up, then it grows with each review", cost: "Free from Google", href: "/services/google-visibility", link: "Get it set up" },
  people: { name: "Asking people", body: "Past customers, friends and businesses who serve the same people as you. Ask for one introduction.", soon: "This week", cost: "Your time" },
  seo: { name: "Google search", body: "Pages that answer what people type in, so you appear without paying for each click.", soon: "Usually months", cost: "Monthly work, by you or someone else", href: "/services/google-visibility", link: "How I do it" },
  ads: { name: "Google Ads", body: "You pay to appear when someone searches. Only start when your page, form and phone number have been tested.", soon: "Can start within days", cost: "A daily limit you set, plus the work", href: "/services/google-ads", link: "How I do it" },
  social: { name: "Social media", body: "Good for anything people like to look at, and for anyone who is the business. Choose one place and turn up often.", soon: "Months of regular posting", cost: "Mostly your time" },
  email: { name: "Email list", body: "People who already know you. It's the quietest way to sell, and nobody can take the list away.", soon: "Slow to build, quick to use", cost: "Low, and many tools start free" },
};

/** What to check before paying anybody for this work, Jehan included. */
export const hiring: [ask: string, good: string, bad: string][] = [
  ["Who will own it?", "You. The domain, hosting, adverts and accounts are in your name, with your card.", "\"It's easier if we keep it in ours.\""],
  ["Can I see something you've made that's live?", "Links you can open on your own phone, for businesses a bit like yours.", "Only pictures, or a reason you can't see any."],
  ["What will it cost after you finish?", "A clear list: hosting, domain, tools and anything monthly, before you pay.", "\"We'll sort that out later.\""],
  ["What result can you promise?", "The work, the date and an honest report. Nobody controls Google.", "First place on Google, or a fixed number of customers."],
  ["What do you need from me?", "A short, specific list, and what happens if you're late with it.", "\"Nothing at all.\" Then it won't sound like you."],
  ["What if I don't like it?", "How changes work and how many you get, in writing.", "Asking to be paid outside the platform that protects you."],
];

export const times: [job: string, time: string][] = [
  ["A small website", "A first draft in about five days, once your logo, words and photos are in. Then your changes."],
  ["A Google Business Profile", "Quick to fill in. Then Google checks that you're real, which can take several days."],
  ["Google Ads", "Days to start. Give it weeks of real numbers before you judge it."],
  ["Google search", "Usually months, and it builds on itself. Be careful with anyone who says next week."],
  ["Booking and follow-up", "The tool is the quick part. Deciding what each message should say takes longer."],
  ["An AI agent", "A simple one is quick to set up. Then someone has to read its conversations for a few weeks and correct it."],
  ["A web app", "Weeks or months, built in stages. Start with the few screens that prove the idea."],
];

/** One evening, seen twice: once with nobody to answer, once with an agent. */
export type Scene = { time: string; talk: [who: "them" | "agent", text: string][]; end: string; alone: string[] };
export const scenes: Record<KindId, Scene> = {
  trades: {
    time: "9:40 on a Tuesday night",
    talk: [
      ["them", "Hi, there's water coming through my kitchen ceiling. Do you cover Round Rock?"],
      ["agent", "Hi, I'm the AI assistant here. Yes, we cover Round Rock. Is the water still running, and can you turn it off at the main?"],
      ["them", "I've turned it off. Can someone come tomorrow?"],
      ["agent", "Good. I have 8:00 or 11:30 tomorrow. I've marked it urgent, so the owner sees it tonight."],
      ["them", "8 please"],
    ],
    end: "You wake up to a booked job, an address and a photo of the ceiling.",
    alone: ["9:40 pm. The message arrives. You're asleep on the sofa.", "9:52 pm. They message the next name on Google.", "7:15 am. You reply. \"Sorry, already sorted.\""],
  },
  wellness: {
    time: "10:15 on a Sunday night",
    talk: [
      ["them", "Do you do massages for pregnancy? I'm 24 weeks"],
      ["agent", "Hi, I'm the AI assistant here. Yes, we offer one. It lasts 60 minutes. Has your doctor said massage is fine for you?"],
      ["them", "Yes she said it's ok"],
      ["agent", "Lovely. Our therapist has Thursday at 2:00 or Saturday at 10:00. I'll leave her a note, and she'll check everything with you first."],
      ["them", "Saturday!"],
    ],
    end: "Saturday is filled, and the therapist already knows what to ask.",
    alone: ["10:15 pm. The question arrives after closing.", "10:20 pm. They find somewhere with a Book now button.", "Monday, 11 am. You reply between clients. No answer."],
  },
  advice: {
    time: "6:50 on a Friday evening",
    talk: [
      ["them", "I just got a letter from the IRS and I don't understand it. Can you help?"],
      ["agent", "Hi, I'm the AI assistant here. I can't give tax advice, but I can get you to someone who can. Is there a date on the letter to reply by?"],
      ["them", "It says January 28"],
      ["agent", "Thank you. That gives us time. I can book a 20 minute call on Monday at 9:30. Please keep the letter handy, and don't send it here."],
      ["them", "Ok Monday works"],
    ],
    end: "On Monday you open your diary and find a calm client with a deadline you know about.",
    alone: ["6:50 pm. The email arrives. The office is closed.", "Saturday. They worry, and ask a friend for a name.", "Monday, 10 am. You reply. They've signed with the friend's accountant."],
  },
  coach: {
    time: "11:05 on a Wednesday night",
    talk: [
      ["them", "Is the programme ok if I work full time? I'm nervous about falling behind"],
      ["agent", "Hi, I'm the AI assistant here. Most of it is recorded, and the live call is one hour on Tuesdays. People often do it around a job."],
      ["them", "What if I miss a call?"],
      ["agent", "It's recorded the same day. If you'd like to talk it through first, there's a free 15 minutes on Friday at 12:30. No pressure either way."],
      ["them", "Yes book me in"],
    ],
    end: "Someone who was about to close the page is in your diary, with their worry written next to their name.",
    alone: ["11:05 pm. They look for the answer on your page and don't find it.", "11:07 pm. They close the tab and mean to come back.", "They don't. You never knew they were there."],
  },
  property: {
    time: "8:30 on a Saturday night",
    talk: [
      ["them", "Is the two bed still available? Do you allow a dog"],
      ["agent", "Hi, I'm the AI assistant here. Yes, it's available from February 1, and one dog is fine with a deposit. Would you like to see it?"],
      ["them", "Yes, tomorrow if possible"],
      ["agent", "There's a space at 1:00 or 3:30. Which one? I'll send you the address and where to park."],
      ["them", "3:30"],
    ],
    end: "Sunday's viewing is booked, and you haven't answered \"is it still available\" yet again.",
    alone: ["8:30 pm. They message five listings at once.", "8:34 pm. Two others answer.", "Sunday, noon. You reply. They're already at a viewing."],
  },
  shop: {
    time: "1:10 on a Friday morning",
    talk: [
      ["them", "will this arrive before the 20th? it's a birthday present"],
      ["agent", "Hi, I'm the AI assistant here. Orders placed today usually arrive by the 18th with standard delivery. Express is safer, and it's $9."],
      ["them", "and if it doesn't fit"],
      ["agent", "You have 30 days to swap it, and the first swap is free. Would you like me to add a gift note?"],
      ["them", "yes please!"],
    ],
    end: "The order is paid for before you wake up, with a gift note attached.",
    alone: ["1:10 am. They look for the delivery date.", "1:12 am. They can't find it, and leave a full basket.", "Friday, 9 am. You see an abandoned basket and don't know why."],
  },
};

/** The kinds of agent worth paying for, in the order most small businesses need them. */
export const agents: { name: string; does: string; hand: string; stage: string }[] = [
  { name: "The front desk", does: "Answers common questions on your website or WhatsApp, day and night, from information you've approved.", hand: "Anything it hasn't been taught, and anyone who sounds upset.", stage: "keep" },
  { name: "The booker", does: "Finds a free time in your calendar, books it and sends the reminder.", hand: "Unusual requests, and anything that needs your judgement.", stage: "keep" },
  { name: "The follow-up", does: "Notices when a quote or a basket has gone quiet and sends a friendly note, for you to approve at first.", hand: "The moment they reply with a real question.", stage: "keep" },
  { name: "The receptionist", does: "Answers the phone when you can't, takes the details and tells you what matters.", hand: "Emergencies, and anyone who asks for a person.", stage: "team" },
  { name: "The office helper", does: "Reads incoming emails and forms, sorts them, fills in your customer list and drafts a reply.", hand: "Sending. It drafts, you press send, until you trust it.", stage: "team" },
  { name: "The reporter", does: "Collects your visitors, enquiries and sales, and tells you in plain words what changed.", hand: "Every decision. It points at things. You choose.", stage: "million" },
];
