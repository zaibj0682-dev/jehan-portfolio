/**
 * The planner at /plan, sent to clients when their website is finished. Answers and a monthly amount go in, a six month plan comes out.
 * `setup` and `monthly` are working estimates used to decide what fits. They are not quotes, and the page says so.
 */
export type Option = { id: string; name: string; say: string };
export type Question = { id: "kind" | "goal" | "channel" | "contact" | "have"; ask: string; hint?: string; many?: boolean; options: Option[] };

export const questions: Question[] = [
  {
    id: "kind", ask: "What kind of business do you run?",
    options: [
      { id: "trades", name: "A trade or home service", say: "a trade or home service" },
      { id: "wellness", name: "A spa, salon or clinic", say: "a spa, salon or clinic" },
      { id: "advice", name: "Law, finance or consulting", say: "a law, finance or consulting practice" },
      { id: "coach", name: "Coaching, writing or speaking", say: "a coaching, writing or speaking business" },
      { id: "property", name: "Property or real estate", say: "a property business" },
      { id: "shop", name: "A shop or products", say: "a shop" },
      { id: "cause", name: "A nonprofit or church", say: "a nonprofit or church" },
      { id: "other", name: "Something else", say: "a small business" },
    ],
  },
  {
    id: "goal", ask: "What would help you most right now?", hint: "Pick the one you'd fix first.",
    options: [
      { id: "found", name: "More people getting in touch", say: "more people getting in touch" },
      { id: "faster", name: "Answering people faster", say: "to answer people faster" },
      { id: "again", name: "Customers coming back", say: "customers to come back" },
      { id: "sell", name: "Selling online", say: "to sell online" },
      { id: "time", name: "Less admin for me", say: "less admin" },
    ],
  },
  {
    id: "channel", ask: "How would you like new people to find you?", hint: "If you already have a favourite, the plan is built around it.",
    options: [
      { id: "seo", name: "On Google, without paying per click", say: "to be found on Google without paying for each click" },
      { id: "ads", name: "Google adverts", say: "to use Google adverts" },
      { id: "meta", name: "Instagram and Facebook adverts", say: "to use Instagram and Facebook adverts" },
      { id: "social", name: "Social media posts and videos", say: "to use social media posts and videos" },
      { id: "outreach", name: "Emailing businesses I'd like to work with", say: "to email businesses I'd like to work with" },
      { id: "unsure", name: "Not sure. You choose", say: "your advice on where to be found" },
    ],
  },
  {
    id: "contact", ask: "What happens when someone contacts you?",
    options: [
      { id: "few", name: "Hardly anyone does yet", say: "Hardly anyone contacts me yet." },
      { id: "fine", name: "I answer the same day", say: "I usually answer people the same day." },
      { id: "late", name: "I answer, but often late", say: "I often answer people late." },
      { id: "miss", name: "I miss some of them", say: "I miss some of the people who contact me." },
    ],
  },
  {
    id: "have", ask: "What do you have already?", hint: "Choose any that are working today, or none.", many: true,
    options: [
      { id: "profile", name: "A Google Business Profile", say: "a Google Business Profile" },
      { id: "tracking", name: "Calls and forms being counted", say: "call and form tracking" },
      { id: "list", name: "A list of past customers", say: "a list of past customers" },
      { id: "replies", name: "Online booking or automatic replies", say: "booking or automatic replies" },
      { id: "store", name: "An online store", say: "an online store" },
      { id: "care", name: "Someone looking after the website", say: "someone looking after the website" },
    ],
  },
];

export const budgets = [0, 100, 250, 500, 1000, 2500];
export const months = 6;

export type JobId = "strategy" | "meta" | "social" | "outreach" | "auto" | "cro" | "profile" | "tracking" | "email" | "replies" | "agent" | "seo" | "ads" | "store" | "app" | "care";
export type Job = { id: JobId; name: string; setup: number; monthly: number; what: string; get: string[]; href?: string; price: string };
export const jobs: Record<JobId, Job> = {
  strategy: { id: "strategy", name: "Marketing plan and advice call", setup: 80, monthly: 0, price: "From $80 once", what: "We look at your business together and decide where your customers really are, before you pay for anything bigger.", get: ["A call about your customers and your numbers", "One or two channels chosen, with reasons"] },
  meta: { id: "meta", name: "Instagram and Facebook adverts", setup: 0, monthly: 900, price: "From about $900 a month, including what Meta charges", what: "Your photos and videos in front of people nearby who match your customers, even before they start searching.", get: ["Pictures and video adverts made for you", "Adverts watched and adjusted, with regular reports"], href: "/services/instagram-and-facebook-ads" },
  social: { id: "social", name: "Social media posts and videos", setup: 0, monthly: 350, price: "From about $350 a month", what: "Regular posts and short videos in your own look, so people who check you out see a business that's alive.", get: ["A month of posts planned with you", "Posts and short videos made and published"], href: "/services/social-media" },
  outreach: { id: "outreach", name: "Lead list and email campaign", setup: 250, monthly: 200, price: "About $250 once, then from about $200 a month", what: "I build a list of businesses that fit what you sell, then send short, personal emails that start conversations. For selling to other businesses, not to private people.", get: ["A checked list of businesses that match", "Emails written, sent and followed up, with a way to opt out"], href: "/services/email-and-leads" },
  auto: { id: "auto", name: "Email and marketing automation", setup: 450, monthly: 0, price: "From $450 once, plus the tool's monthly fee", what: "New enquiries, quotes and past customers get the right follow-up without you remembering to send it.", get: ["Follow-ups for new enquiries and unanswered quotes", "One list showing where each person is up to"], href: "/services/booking-and-follow-up" },
  cro: { id: "cro", name: "Turn more visitors into enquiries", setup: 250, monthly: 0, price: "From about $250 once", what: "I look at where people leave your website and change those pages. The same visitors, more messages.", get: ["A look at what visitors really do", "Changes to the pages that lose people, then checked again"] },
  profile: { id: "profile", name: "Google Business Profile", setup: 80, monthly: 0, price: "$80 once", what: "You can appear on Google Maps, and people can call you or read your reviews there.", get: ["Profile filled in, with services, hours and photos", "A link to send happy customers for a review"], href: "/services/google-visibility" },
  tracking: { id: "tracking", name: "Website analytics", setup: 150, monthly: 0, price: "About $150 once", what: "Calls, forms and button clicks are counted, so we can see what's working before you spend more.", get: ["Google Analytics and Search Console in your own account", "Calls, forms and clicks counted and tested"], href: "/services/google-visibility" },
  email: { id: "email", name: "Email marketing", setup: 0, monthly: 100, price: "From about $100 a month", what: "People who already know you hear from you regularly, so they come back and send friends.", get: ["Your list set up properly, with a way to join and leave", "Emails written, designed and sent for you"], href: "/services/email-and-leads" },
  replies: { id: "replies", name: "Booking and automatic replies", setup: 250, monthly: 0, price: "From $250 once", what: "People book a time or hear back straight away, even while you're working.", get: ["A booking link and your calendar connected", "Replies and reminders that send themselves"], href: "/services/booking-and-follow-up" },
  agent: { id: "agent", name: "An AI agent or chatbot", setup: 300, monthly: 50, price: "About $300 once, plus the tool's monthly fee", what: "It answers the questions you get every day and hands over to you when a person is needed.", get: ["One job, chosen with you and tested first", "Clear rules for what it must never say"], href: "/services/ai-agents" },
  seo: { id: "seo", name: "Google and AI search (SEO)", setup: 0, monthly: 400, price: "From about $400 a month", what: "SEO, AEO and GEO. New and better pages each month, so more people find you without paying for each click. It usually takes six months or more.", get: ["Pages and articles written around what people search", "A monthly report in plain English"], href: "/services/google-visibility" },
  ads: { id: "ads", name: "Google Ads", setup: 0, monthly: 900, price: "From about $900 a month, including what Google charges", what: "You appear when someone nearby is searching for what you do. It's the quickest way to be seen, and it stops when you stop paying.", get: ["A plan you approve before anything is spent", "Adverts watched and adjusted, with regular reports"], href: "/services/google-ads" },
  store: { id: "store", name: "A Shopify or WooCommerce store", setup: 650, monthly: 0, price: "From $650 once", what: "People can buy without calling you, at any hour.", get: ["Products, payments and delivery set up", "A test order from start to finish"], href: "/services/online-store" },
  app: { id: "app", name: "A web app or client portal", setup: 2000, monthly: 0, price: "From $2,000 once", what: "The job you do by hand in spreadsheets and messages gets its own simple tool.", get: ["Screens agreed with you before I build", "Logins and data tested before launch"], href: "/services/web-app" },
  care: { id: "care", name: "Monthly care", setup: 0, monthly: 100, price: "From $100 a month", what: "Updates, backups, checks and small edits stay off your list.", get: ["Forms tested, so no message goes missing", "A monthly report"], href: "/care-plans" },
};

export type Answers = { kind: string; goal: string; channel: string; contact: string; have: string[]; budget: number };
export type Later = { job: Job; why: string };
export type Plan = { title: string; months: { n: number; start: Job[]; running: number }[]; later: Later[]; self: string[]; because: Partial<Record<JobId, string>> };

const titles: Record<string, string> = {
  found: "Get seen, then keep everyone who calls.",
  faster: "Answer first. Then invite more people in.",
  again: "Start with the people who already like you.",
  sell: "Open the shop, then send people to it.",
  time: "Take the repeated jobs off your hands.",
};

const channels: JobId[] = ["seo", "ads", "meta", "social", "outreach"];

/** What to do, best first, and the job worth saving for: nothing below it starts until it has. */
function order({ kind, goal, channel, contact, have, budget }: Answers): { list: JobId[]; main: JobId; asked?: JobId } {
  const fits = (id: JobId) => budget >= jobs[id].monthly;
  const visual = kind === "wellness" || kind === "shop" || kind === "coach";
  const asked = channels.find((x) => x === channel);
  // Their own choice leads when the money covers it. Otherwise the best one that fits.
  const paid: JobId = visual ? "meta" : "ads";
  const free: JobId = asked === "meta" || (visual && !fits("seo")) ? "social" : "seo";
  const push = asked && fits(asked) ? asked : fits(paid) && !asked ? paid : free;
  // Whatever else could follow, without suggesting a second kind of advert or cold emails nobody asked for.
  const more = [asked, "seo", visual ? "social" : undefined, asked === "ads" || asked === "meta" ? undefined : paid].filter((x): x is JobId => !!x && x !== push);
  const lists: Record<string, [JobId[], JobId]> = {
    found: [["profile", "tracking", push, "replies", "email", ...more, "cro", "auto", "care", "agent"], push],
    faster: [["replies", "agent", "tracking", "profile", "auto", "email", push, "care", ...more, "cro"], "replies"],
    again: [["email", "replies", "profile", "auto", "tracking", push, "care", ...more, "cro", "agent"], "email"],
    sell: [["store", "tracking", "email", push, "cro", "auto", ...more, "care", "agent"], "store"],
    time: [["replies", "agent", "auto", "app", "care", "email", "tracking", push], "replies"],
  };
  let list = lists[goal][0];
  const main = lists[goal][1];
  // Someone who misses messages should fix that before paying for more of them.
  if (goal === "found" && (contact === "late" || contact === "miss")) list = ["profile", "replies", ...list];
  if (channel === "unsure") list = ["strategy", ...list];
  // Google only lists businesses that meet their customers.
  if (kind === "shop" || kind === "coach") list = list.filter((x) => x !== "profile");
  const has = new Set<string>(have);
  return { list: [...new Set(list)].filter((x) => !has.has(x)), main, asked };
}

export function makePlan(a: Answers): Plan {
  const { list, main, asked } = order(a);
  const B = a.budget;
  const tooFew = a.contact === "few";
  const later: Later[] = [];
  const start = new Map<JobId, number>();
  const queue = list.filter((id) => !(id === "agent" && tooFew));
  const out: Plan["months"] = [];
  let bank = 0;
  let running = 0;
  for (let n = 1; n <= months; n++) {
    bank += B - running;
    const now: Job[] = [];
    for (const id of queue) {
      if (start.has(id)) continue;
      const j = jobs[id];
      // Adverts and page changes wait until calls and forms are being counted.
      const counted = a.have.includes("tracking") || (start.get("tracking") ?? n) < n;
      const fits = running + j.monthly <= B && bank >= j.setup + j.monthly && !(["ads", "meta", "cro"].includes(id) && !counted) && now.length < 3;
      if (fits && B > 0) {
        start.set(id, n);
        now.push(j);
        bank -= j.setup + j.monthly;
        running += j.monthly;
      } else if (id === main && B > 0 && running + j.monthly <= B && j.setup <= B * months) {
        break; // save for the job that matters most
      }
    }
    out.push({ n, start: now, running });
  }
  for (const id of list) {
    if (start.has(id)) continue;
    const j = jobs[id];
    if (id === "agent" && tooFew) later.push({ job: j, why: "It can't answer people who aren't there yet. Come back to it when messages start piling up." });
    else if (id === asked) later.unshift({ job: j, why: `You asked for this one. It needs from about $${j.monthly} a month, so start with the jobs that fit and move up to it.` });
    else later.push({ job: j, why: j.monthly ? `Worth adding when you have room for it. ${j.price}.` : `Worth saving for. ${j.price}.` });
  }

  const has = (x: string) => a.have.includes(x);
  const local = a.kind !== "shop" && a.kind !== "coach";
  const self = [
    "Send yourself a message through your website's form, and check that it arrives.",
    a.contact === "late" || a.contact === "miss" ? "Set a free automatic text or voicemail that says when you'll call back." : "",
    has("list") ? "Send ten past customers a personal note. Tell them the new website is live." : "Write down the name and email of every customer you've had this year. That's the start of your list.",
    local ? (has("profile") ? "Ask your last five happy customers for a Google review." : "Take five clear photos of your work, your place or yourself.") : "Post the website link everywhere people already follow you.",
    "Ask every new customer how they found you, and write it down.",
  ].filter(Boolean).slice(0, 4);

  const because: Plan["because"] = {};
  if (a.contact === "late" || a.contact === "miss") because.replies = "You said people wait or get missed. Fix that before you pay to bring in more.";
  if (has("list")) because.email = "You already have a list, so this is the cheapest place to start.";
  else because.email = "You don't have a list yet, so it starts with giving people a reason to join one.";
  if (asked) because[asked] = "This is how you said you'd like to be found.";
  else because.ads = because.meta = "You left the choice to me. Your budget has room for adverts, and they're the quickest way to be seen.";
  if (a.channel === "unsure") because.strategy = "You weren't sure where to be found, so we settle that first.";
  if (a.contact === "miss") because.agent = "You're missing people, so it has real work to do from the first day.";
  if ((start.has("ads") || start.has("meta")) && !has("tracking")) because.tracking = "This comes before adverts. Otherwise you'd be paying without knowing what works.";
  return { title: titles[a.goal], months: out, later: later.slice(0, 5), self, because };
}

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const join = (x: string[]) => (x.length < 2 ? x.join("") : `${x.slice(0, -1).join(", ")} and ${x[x.length - 1]}`);
const say = (id: Question["id"], v: string) => questions.find((q) => q.id === id)!.options.find((o) => o.id === v)!.say;

/** The message the client sends back. The parts in brackets become boxes to fill in. */
export function planMessage(a: Answers, plan: Plan) {
  const steps = plan.months.filter((m) => m.start.length).map((m) => `Month ${m.n}: ${m.start.map((j) => j.name).join(", ")}`);
  return [
    `Hi Jehan. My website is [address], and I made a plan with your planner.`,
    `I run ${say("kind", a.kind)} and I want ${say("goal", a.goal)}. For new people, I'd like ${say("channel", a.channel)}. ${say("contact", a.contact)}${a.have.length ? ` I already have ${join(a.have.map((x) => say("have", x)))}.` : ""}`,
    a.budget ? `I can spend about ${money(a.budget)} a month altogether.` : "I'm not ready to spend anything yet.",
    ...(steps.length ? ["", ...steps, ""] : []),
    a.budget ? "Would you change anything, and what would you start with?" : "What should I do first by myself?",
  ].join("\n");
}
