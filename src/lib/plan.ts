/**
 * The planner at /plan, sent to clients when their website is finished. Most are one person with a new or very small business,
 * so it starts with what they need now and holds back what only helps a busy one. Answers and a monthly amount go in, a six month plan comes out.
 * `setup` and `monthly` are working estimates used to decide what fits. They are not quotes, and the page says so.
 */
export type Option = { id: string; name: string; say: string };
export type Question = { id: "kind" | "stage" | "goal" | "channel" | "have"; ask: string; hint?: string; many?: boolean; options: Option[] };

export const questions: Question[] = [
  {
    id: "stage", ask: "Where are you right now?",
    options: [
      { id: "new", name: "Just launched, no customers yet", say: "It's new, and I have no customers yet." },
      { id: "few", name: "A few customers so far", say: "I have a few customers so far." },
      { id: "solo", name: "Regular customers, and it's just me", say: "I have regular customers, and it's just me." },
      { id: "help", name: "Regular customers, and I have help", say: "I have regular customers and some help." },
    ],
  },
  {
    id: "kind", ask: "What kind of business is it?",
    options: [
      { id: "trades", name: "A trade or home service", say: "a trade or home service" },
      { id: "wellness", name: "A spa, salon or clinic", say: "a spa, salon or clinic" },
      { id: "coach", name: "Coaching or consulting", say: "a coaching or consulting business" },
      { id: "creator", name: "A book, a show or creative work", say: "a creative business" },
      { id: "shop", name: "A shop or products", say: "a shop" },
      { id: "tech", name: "An app or online startup", say: "an online startup" },
      { id: "advice", name: "Law, finance or property", say: "a law, finance or property business" },
      { id: "cause", name: "A nonprofit or community", say: "a nonprofit or community group" },
      { id: "other", name: "Something else", say: "a small business" },
    ],
  },
  {
    id: "goal", ask: "What would help you most?", hint: "Pick one. The rest can wait.",
    options: [
      { id: "found", name: "Getting customers", say: "more customers" },
      { id: "trust", name: "Looking like a real business", say: "to look like a real business" },
      { id: "easy", name: "Making it easy to book or pay me", say: "to make it easy to book or pay me" },
      { id: "sell", name: "Selling products online", say: "to sell products online" },
      { id: "again", name: "Staying in touch with people", say: "to stay in touch with people who showed interest" },
      { id: "time", name: "Doing less by hand", say: "to do less by hand" },
      { id: "unsure", name: "I'm not sure", say: "advice on where to start" },
    ],
  },
  {
    id: "channel", ask: "How would you like people to find you?", hint: "If you already have a favourite, the plan is built around it.",
    options: [
      { id: "unsure", name: "Not sure. You choose", say: "your advice on where to be found" },
      { id: "seo", name: "On Google, without paying per click", say: "to be found on Google without paying for each click" },
      { id: "social", name: "Social media posts and videos", say: "to use social media posts and videos" },
      { id: "meta", name: "Instagram and Facebook adverts", say: "to use Instagram and Facebook adverts" },
      { id: "ads", name: "Google adverts", say: "to use Google adverts" },
      { id: "outreach", name: "Emailing businesses I'd like to work with", say: "to email businesses I'd like to work with" },
    ],
  },
  {
    id: "have", ask: "What do you have already?", hint: "Tap any you have. Having none is normal.", many: true,
    options: [
      { id: "mail", name: "Email like you@yourbusiness.com", say: "a business email address" },
      { id: "profile", name: "A listing on Google Maps", say: "a Google Maps listing" },
      { id: "pages", name: "A Facebook or Instagram page", say: "social media pages" },
      { id: "replies", name: "A way to book me online", say: "online booking" },
      { id: "store", name: "An online store", say: "an online store" },
      { id: "list", name: "A list of people's email addresses", say: "a list of interested people" },
      { id: "tracking", name: "A way to see my visitor numbers", say: "visitor numbers" },
      { id: "care", name: "Someone looking after my website", say: "someone looking after the website" },
    ],
  },
];

export const budgets = [0, 100, 250, 500, 1000, 2500];
export const months = 6;

export type JobId = "mail" | "pages" | "strategy" | "meta" | "social" | "outreach" | "auto" | "cro" | "profile" | "tracking" | "email" | "replies" | "agent" | "seo" | "ads" | "store" | "app" | "care";
export type Job = { id: JobId; name: string; setup: number; monthly: number; /** One short line for the list. */ gain: string; what: string; get: string[]; href?: string; price: string; alone?: string; review?: string; /** What the client has to do for it. */ you: string };
export const jobs: Record<JobId, Job> = {
  strategy: { id: "strategy", name: "Marketing plan and advice call", gain: "We decide together where your customers really are.", setup: 80, monthly: 0, price: "From $80 once", what: "We look at your business together and decide where your customers really are, before you pay for anything bigger.", get: ["A call about your customers and your numbers", "One or two channels chosen, with reasons"], you: "An hour for the call, and what you already know about your customers." },
  mail: { id: "mail", name: "Your own business email", gain: "Write from you@yourbusiness.com.", setup: 50, monthly: 0, price: "From $50 once", what: "you@yourbusiness.com instead of a free address. It's a small thing that makes a new business look real.", get: ["Set up on your phone and computer", "Tested, so your emails arrive"], href: "/services/business-email", alone: "Choose an email company, change your domain settings and set up each device.", review: "johnny", you: "The address you'd like, and a login or two to approve." },
  pages: { id: "pages", name: "Facebook and Instagram pages", gain: "Pages that match your website, with first posts.", setup: 80, monthly: 0, price: "About $80 once", what: "Pages that match your website, ready for the people who look you up before they message.", get: ["Your logo, words, hours and link in place", "A few first posts, so it isn't empty"], alone: "They're free to open. You make the pictures, write the details and the first posts.", you: "Your logo, hours and a few photos. You approve the posts first." },
  meta: { id: "meta", name: "Instagram and Facebook adverts", gain: "Your photos and videos shown to people nearby.", setup: 0, monthly: 900, price: "From about $900 a month, including what Meta charges", what: "Your photos and videos in front of people nearby who match your customers, even before they start searching.", get: ["Pictures and video adverts made for you", "Adverts watched and adjusted, with regular reports"], href: "/services/instagram-and-facebook-ads", you: "Photos or short clips from your phone. You approve each advert first." },
  social: { id: "social", name: "Social media posts and videos", gain: "Regular posts, made and published for you.", setup: 0, monthly: 350, price: "From about $350 a month", what: "Regular posts and short videos in your own look, so people who check you out see a business that's alive.", get: ["A month of posts planned with you", "Posts and short videos made and published"], href: "/services/social-media", you: "Photos from your week. You approve the posts first." },
  outreach: { id: "outreach", name: "Lead list and email campaign", gain: "Short, personal emails to businesses that fit.", setup: 250, monthly: 200, price: "About $250 once, then from about $200 a month", what: "I build a list of businesses that fit what you sell, then send short, personal emails that start conversations. For selling to other businesses, not to private people.", get: ["A checked list of businesses that match", "Emails written, sent and followed up, with a way to opt out"], href: "/services/email-and-leads", you: "Who you'd most like to work with. You approve the emails and answer the replies." },
  auto: { id: "auto", name: "Follow-ups that send themselves", gain: "Every new enquiry gets a follow-up.", setup: 450, monthly: 0, price: "From $450 once, plus the tool's monthly fee", what: "Each new enquiry gets the right follow-up without you remembering to send it.", get: ["Follow-ups for new enquiries and unanswered quotes", "One list showing where each person is up to"], href: "/services/booking-and-follow-up", you: "What you usually say to a new enquiry. You approve the wording." },
  cro: { id: "cro", name: "Turn more visitors into enquiries", gain: "I fix the pages where people leave.", setup: 250, monthly: 0, price: "From about $250 once", what: "I look at where people leave your website and change those pages. The same visitors, more messages.", get: ["A look at what visitors really do", "Changes to the pages that lose people, then checked again"], you: "A yes before I change each page." },
  profile: { id: "profile", name: "Your listing on Google Maps", gain: "Show up on the map, with a button to call you.", setup: 80, monthly: 0, price: "$80 once", what: "People nearby can find you on Google Maps, call you and read your reviews. Google calls it a Business Profile.", get: ["Profile filled in, with services, hours and photos", "A link to send happy customers for a review"], href: "/services/google-maps", alone: "It's free from Google. You choose the category, write the details and add photos.", review: "unit", you: "Your hours, services and a few photos. Google may ask you to prove the business is yours." },
  tracking: { id: "tracking", name: "See your visitor numbers", gain: "See who visits and who contacts you.", setup: 150, monthly: 0, price: "About $150 once", what: "See how many people visit, where they come from and whether they contact you. It can't count the past, so early is best.", get: ["Google Analytics and Search Console in your own account", "Calls, forms and clicks counted and tested"], alone: "Google Analytics is free. You connect it to your website and test that it counts calls and forms.", you: "Access to your website. I'll show you how." },
  email: { id: "email", name: "Regular emails to your list", gain: "People who showed interest hear from you.", setup: 0, monthly: 100, price: "From about $100 a month", what: "People who showed interest hear from you regularly, so you're the one they remember when they're ready.", get: ["Your list set up properly, with a way to join and leave", "Emails written, designed and sent for you"], href: "/services/email-and-leads", alone: "Many tools start free. You write, design and send each email.", you: "News, offers or advice to share. You approve each email first." },
  replies: { id: "replies", name: "Booking and automatic replies", gain: "People pick a time and hear back straight away.", setup: 250, monthly: 0, price: "From $250 once", what: "People choose a time and hear back straight away, even while you're at your day job or with a customer.", get: ["A booking link and your calendar connected", "Replies and reminders that send themselves"], href: "/services/booking-and-follow-up", alone: "Some booking tools are free to start. You connect your calendar, write the messages and test it.", you: "The times you're free, and the questions people ask most." },
  agent: { id: "agent", name: "An AI agent or chatbot", gain: "Answers the questions you get every day.", setup: 300, monthly: 50, price: "About $300 once, plus the tool's monthly fee", what: "It answers the questions you get every day and hands over to you when a person is needed.", get: ["One job, chosen with you and tested first", "Clear rules for what it must never say"], href: "/services/ai-agents", you: "The questions you get every day, and your answers." },
  seo: { id: "seo", name: "Google and AI search (SEO)", gain: "Better pages every month, so more people can find you.", setup: 0, monthly: 400, price: "From about $400 a month", what: "SEO, AEO and GEO. New and better pages each month, so more people find you without paying for each click. It usually takes six months or more.", get: ["Pages and articles written around what people search", "A monthly report in plain English"], href: "/services/google-visibility", you: "The services and places you most want to be found for." },
  ads: { id: "ads", name: "Google Ads", gain: "Be seen when someone nearby is searching.", setup: 0, monthly: 900, price: "From about $900 a month, including what Google charges", what: "You appear when someone nearby is searching for what you do. It's the quickest way to be seen, and it stops when you stop paying.", get: ["A plan you approve before anything is spent", "Adverts watched and adjusted, with regular reports"], href: "/services/google-ads", you: "The jobs you most want. You approve the adverts and the daily limit first." },
  store: { id: "store", name: "A Shopify or WooCommerce store", gain: "People can buy from you at any hour.", setup: 650, monthly: 0, price: "From $650 once", what: "People can buy without calling you, at any hour.", get: ["Products, payments and delivery set up", "A test order from start to finish"], href: "/services/online-store", alone: "Shopify has its own setup steps. You add the products, payments and delivery, then test an order.", you: "Your products, prices, photos and delivery costs." },
  app: { id: "app", name: "A web app or client portal", gain: "One simple tool for the job you do by hand.", setup: 2000, monthly: 0, price: "From $2,000 once", what: "The job you do by hand in spreadsheets and messages gets its own simple tool.", get: ["Screens agreed with you before I build", "Logins and data tested before launch"], href: "/services/web-app", you: "A walk through how you do the job today." },
  care: { id: "care", name: "Monthly care", gain: "Updates, backups and small edits, done for you.", setup: 0, monthly: 100, price: "From $100 a month", what: "Updates, backups, checks and small edits stay off your list.", get: ["Forms tested, so no message goes missing", "A monthly report"], href: "/care-plans", alone: "You run the updates, keep backups and check that nothing broke, every month.", review: "jenn", you: "Access to your website, and a message when you want something changed." },
};

export type Answers = { kind: string; goal: string; channel: string; stage: string; have: string[]; budget: number };
export type Later = { job: Job; why: string };
export type Plan = { months: { n: number; start: Job[]; running: number }[]; later: Later[]; self: string[]; because: Partial<Record<JobId, string>> };

const channels: JobId[] = ["seo", "ads", "meta", "social", "outreach"];

const local = (kind: string) => !["shop", "coach", "creator", "tech"].includes(kind);

/**
 * Where this client should start: it depends on how far along they are, what they want, how they'd like to be found, the kind of business and the money, so two different people rarely get the same answer.
 * The first one they don't have already leads the plan.
 */
function lead({ kind, goal, channel, stage, have, budget }: Answers, paid: JobId): JobId[] {
  const online = ["shop", "coach", "creator"].includes(kind);
  // Where people look this kind of business up before they trust it.
  const seen: JobId[] = online || kind === "cause" ? ["pages", "mail"] : kind === "tech" ? ["mail", "pages"] : ["profile", "pages"];
  const store = budget * months >= jobs.store.setup;
  const busy = stage === "solo" || stage === "help"; // they have regular customers
  switch (goal) {
    case "found": {
      if (stage === "new") return seen; // the basics first, then whatever they asked for
      const asked = channels.find((x) => x === channel);
      if (asked && budget >= jobs[asked].monthly && jobs[asked].setup <= budget * months) return asked === "ads" || asked === "meta" ? ["tracking", asked] : [asked];
      if (budget >= jobs[paid].monthly) return ["tracking", paid]; // count first, then advertise
      if (budget >= jobs.seo.monthly) return ["seo"];
      return have.includes("list") || busy ? ["email", ...seen] : kind === "tech" ? ["tracking", ...seen] : seen;
    }
    case "trust": return kind === "wellness" ? ["profile", "mail"] : ["mail", ...seen];
    case "easy": return kind === "shop" && store ? ["store", "replies"] : ["replies"];
    case "sell": return store ? ["store"] : ["pages"];
    case "again": return ["email"];
    case "time": return budget >= jobs.auto.setup ? ["auto", "replies"] : ["replies"];
    default: // not sure
      if (stage === "help") return ["tracking", ...seen];
      if (stage === "solo") return ["email", ...seen];
      return kind === "advice" ? ["mail", "profile"] : seen;
  }
}

/** What to do, best first, and the job worth saving for: nothing below it starts until it has. */
function order(a: Answers): { list: JobId[]; main: JobId; asked?: JobId } {
  const { kind, goal, channel, stage, have, budget } = a;
  const fits = (id: JobId) => budget >= jobs[id].monthly;
  const visual = ["wellness", "shop", "coach", "creator"].includes(kind);
  const asked = channels.find((x) => x === channel);
  // Their own choice leads when the money covers it. Otherwise the best one that fits. A brand new business starts without adverts.
  const paid: JobId = visual ? "meta" : "ads";
  const free: JobId = asked === "meta" || (visual && !fits("seo")) ? "social" : "seo";
  const push = asked && fits(asked) ? asked : fits(paid) && !asked && stage !== "new" ? paid : free;
  const more = [asked, "seo", visual ? "social" : undefined, asked === "ads" || asked === "meta" ? undefined : paid].filter((x): x is JobId => !!x && x !== push);
  const base: JobId[] = ["mail", "profile", "pages", "tracking"];
  // A plan is agreed before the larger monthly work. It never comes first: advice on where to start is free.
  const agreed: JobId[] = fits(push) && !asked ? ["strategy", push] : [push];
  const found: JobId[] = [...base, ...agreed, "replies", "email", ...more, "cro", "auto", "care", "agent"];
  const lists: Record<string, [JobId[], JobId]> = {
    found: [found, push],
    unsure: [found, push],
    trust: [[...base, "care", ...agreed, "replies", "email", ...more, "cro"], "mail"],
    easy: [["replies", "mail", "profile", "tracking", ...agreed, "email", "pages", "auto", "care", ...more, "agent"], "replies"],
    again: [["email", "mail", "pages", "replies", "tracking", ...agreed, "auto", "profile", "care", ...more, "agent"], "email"],
    sell: [["store", "mail", "tracking", "pages", ...agreed, "email", "cro", "auto", ...more, "care", "agent"], "store"],
    time: [["replies", "auto", "agent", "care", "email", "mail", "app", "tracking", ...agreed], "replies"],
  };
  const [rest, usual] = lists[goal];
  const starts = lead(a, paid);
  const list = [...starts, ...rest];
  const main = starts[0] === "store" ? "store" : usual;
  // Nothing to automate or improve until people are coming.
  const early: JobId[] = stage === "new" ? ["cro", "app", "auto"] : stage === "few" ? ["cro", "app"] : [];
  // Google only lists businesses that meet their customers.
  if (!local(kind)) early.push("profile");
  const left = [...new Set(list)].filter((x) => !have.includes(x) && !early.includes(x));
  // No paid advice before the first job, or after the big monthly one has already started.
  return { list: left[0] === "strategy" || left[0] === push ? left.filter((x) => x !== "strategy") : left, main, asked };
}

export function makePlan(a: Answers): Plan {
  const { list, main, asked } = order(a);
  const B = a.budget;
  const has = (x: string) => a.have.includes(x);
  const nobody = a.stage === "new";
  const tooFew = nobody || a.stage === "few";
  const later: Later[] = [];
  const start = new Map<JobId, number>();
  const wait: Partial<Record<JobId, string>> = {};
  if (tooFew) wait.agent = "It helps when you're answering the same questions every day. Until then, you don't need it.";
  if (nobody) {
    if (!has("list") && a.goal !== "again") wait.email = "You need a few names first. Start collecting them now, and it'll be ready when you are.";
    for (const id of ["ads", "meta"] as const) if (id !== asked) wait[id] = "Wait until a few people have bought. Adverts work better when you know why they did.";
  }
  // More money starts more jobs at once. A small budget still gets a few, so one person can keep up.
  const most = B >= 2500 ? 6 : B >= 1000 ? 5 : B >= 500 ? 4 : 3;
  const queue = list.filter((id) => !wait[id]);
  const out: Plan["months"] = [];
  let bank = 0;
  let running = 0;
  for (let n = 1; n <= months; n++) {
    bank += B - running;
    const now: Job[] = [];
    let held: Job | undefined; // starts next month, once calls and forms are counted: other jobs may only use what it leaves
    for (const id of queue) {
      if (start.has(id)) continue;
      const j = jobs[id];
      // Adverts and page changes wait until calls and forms are being counted.
      const counted = has("tracking") || (start.get("tracking") ?? n) < n;
      const fits = running + j.monthly <= B && bank >= j.setup + j.monthly && !(["ads", "meta", "cro"].includes(id) && !counted) && now.length < most
        && (!held || (running + j.monthly + held.monthly <= B && bank - j.setup - j.monthly + B - running - j.monthly >= held.setup + held.monthly));
      if (fits && B > 0) {
        start.set(id, n);
        now.push(j);
        bank -= j.setup + j.monthly;
        running += j.monthly;
      } else if (id === main && B > 0 && running + j.monthly <= B && j.setup <= B * months) {
        if (counted || bank + B - running < j.setup + j.monthly) break; // save for the job that matters most
        held = j;
      }
    }
    out.push({ n, start: now, running });
  }
  for (const id of list) {
    if (start.has(id)) continue;
    const j = jobs[id];
    if (id === asked && !wait[id]) { later.unshift({ job: j, why: `You asked for this one. ${j.price}. Start with the jobs that fit, and move up to it.` }); continue; }
    later.push({ job: j, why: wait[id] ?? (j.monthly ? `Worth adding when you have room for it. ${j.price}.` : `Worth saving for. ${j.price}.`) });
  }

  const self = [
    "Send yourself a message through your website's form, and check that it arrives.",
    has("list") ? "Send ten of the people on your list a personal note with your new website." : !tooFew ? "Write down the name and email of every customer you've had this year. That's the start of your list." : "Message ten people you know, one at a time. Send the link and say who you're looking for.",
    nobody ? "Show your website to one stranger for ten seconds, then ask them what you sell." : "Ask your last few happy customers for a review.",
  ];

  const because: Plan["because"] = {
    mail: "It's small and cheap, and everyone you write to sees it.",
    profile: "People nearby often check Google Maps before they call. It's only for businesses that meet customers in person, so if you work only online, skip it and tell me.",
    pages: local(a.kind) ? "People look for you there before they get in touch." : "You work online, so this is often the first place people check you're real.",
    seo: "Your budget covers steady work on being found. It builds up over months.",
    auto: a.goal === "time" || a.goal === "easy" ? "You want to do less by hand, and your budget covers the bigger fix." : "Once people are getting in touch, this saves you repeating the same jobs.",
    email: has("list") ? "You already have a list, so you can write to people who already know you." : !tooFew ? "You already have customers. Staying in touch with them usually costs less than finding new ones." : "You don't have a list yet, so it starts with giving people a reason to join one.",
    ads: "Your budget has room for adverts, and they're a quick way to be seen.",
    meta: "Your budget has room for adverts, and they're a quick way to be seen.",
  };
  if (asked) because[asked] = "This is how you said you'd like to be found.";
  if (a.goal === "trust") because.mail = "The quickest way to look like a business and not a hobby.";
  if (a.goal === "easy") because.replies = "You said this would help most, so it goes first.";
  because.store = a.goal === "sell" ? "You said this would help most, so it goes first." : "People can order and pay without messaging you first.";
  if (a.goal === "sell" && B * months < jobs.store.setup && !has("store")) because.pages = "A store costs more than this budget covers for now. Until then, your pages can show what you sell and take orders by message.";
  if (a.goal === "time") because.replies = "Booking and replying is the easiest repeated job to hand over first.";
  if ((start.has("ads") || start.has("meta")) && !has("tracking")) because.tracking = "This comes before adverts. Otherwise you'd be paying without knowing what works.";
  return { months: out, later: later.slice(0, 5), self, because };
}

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const join = (x: string[]) => (x.length < 2 ? x.join("") : `${x.slice(0, -1).join(", ")} and ${x[x.length - 1]}`);
const say = (id: Question["id"], v: string) => questions.find((q) => q.id === id)!.options.find((o) => o.id === v)!.say;

/** The message the client sends back. The parts in brackets become boxes to fill in. */
export function planMessage(a: Answers, plan: Plan) {
  const starts = plan.months.filter((m) => m.start.length);
  const first = starts.length > 0;
  return [
    `Hi Jehan. My website is [address], and I used your planner.`,
    `I run ${say("kind", a.kind)} and I want ${a.goal === "found" && a.stage === "new" ? "my first customers" : say("goal", a.goal)}. ${a.channel === "unsure" ? "I'm not sure how people should find me." : `To be found, I'd like ${say("channel", a.channel)}.`} ${say("stage", a.stage)}${a.have.length ? ` I already have ${join(a.have.map((x) => say("have", x)))}.` : ""}`,
    a.budget ? `I can spend about ${money(a.budget)} a month altogether.` : "I'm not ready to spend anything yet.",
    ...(first ? ["", "My plan:", ...starts.map((m) => `Month ${m.n}: ${m.start.map((j) => j.name).join(", ")}`), ""] : []),
    first ? "Is this what you'd do, and what would it cost exactly?" : "What should I do first by myself?",
  ].join("\n");
}
