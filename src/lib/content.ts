import type { Sample } from "./packages";
export const FIVERR = "https://www.fiverr.com/jehanzaib_007";

export type Review = { text: string; key: string; by: string; from: string };

// Word-for-word excerpts from public Fiverr reviews, October to December 2026.
export const reviews: Record<string, Review> = {
  kathy: { text: "I am not a technical person, but Jehan explained everything in clear, easy-to-understand terms and truly understood what I wanted for my website.", key: "explained everything in clear, easy-to-understand terms", by: "kathy_carroll", from: "United States" },
  unit: { text: "He was extremely responsive and answered all my questions clearly and went above and beyond what we expected for our project.", key: "answered all my questions clearly", by: "unit_a", from: "United States" },
  jfalcao: { text: "Jehan was able to fix my website and upgrade few functionalities. I appreciated the speed and quality. He reframed the asks to ensure the communication was clear.", key: "speed and quality", by: "jfalcao103", from: "United States" },
  vitalis: { text: "He made sure all my revisions were made and even when I asked for things to be done a second and third time. I am very particular about things and the final outcome was exactly as I imagined.", key: "exactly as I imagined", by: "vitaliscrc", from: "United States" },
  alaric: { text: "Excellent service and patience with all my questions and revisions.", key: "patience with all my questions", by: "Alaric", from: "United States" },
  bowser: { text: "He asked questions and after he prepared the site, worked with us to refine it and add everything we wanted.", key: "worked with us to refine it", by: "jimbowser", from: "United States" },
  jimetling: { text: "My website looks as good as anyone else in the field. Instant credibility.", key: "Instant credibility.", by: "jimetling", from: "United States" },
  johnny: { text: "He took our ideas and turned them into a clean, professional site we're really proud of. He was quick to respond, polite and patient through several rounds of revisions, and he went above and beyond on launch day, helping with the domain, SSL and email setup.", key: "above and beyond on launch day", by: "johnnywall90", from: "Home exteriors company, Canada" },
  ez: { text: "He took the time to understand what I wanted, handled my revisions, and delivered a clean, professional website that represents my business well.", key: "represents my business well", by: "ez_lends", from: "United States" },
  clay: { text: "I did not expect such a well done site. Things got done so quick, to the theme of my company and looks so professional.", key: "looks so professional", by: "claynoah998", from: "United States" },
  unipro: { text: "Jehan designed a really great 1st draft. Only required one slight modification that I requested. Delivery was on time and website was what we asked for.", key: "Only required one slight modification", by: "unipro1", from: "United States" },
  east: { text: "I have no complaints, and the turnaround time was fabulous.", key: "the turnaround time was fabulous", by: "east0157", from: "United States" },
  jessica: { text: "He took the time to investigate the issues, clean up the website, remove thousands of fake accounts, update the necessary components and help restore the website's functionality.", key: "help restore the website's functionality", by: "jessicanguyen25", from: "Canada, after a bot attack" },
  jenn: { text: "Excellent ongoing website support and maintenance! Always responsive, attentive to my needs and makes sure everything is running smoothly. I truly appreciate the peace of mind!", key: "peace of mind", by: "jenn2027", from: "United States" },
  keldan: { text: "This is my 3rd project with Jehan. I keep coming back because I am always amazed at how fast he works and the quality of the workmanship.", key: "I keep coming back", by: "keldan", from: "United States" },
  kutner: { text: "This is the fifth website I have built with Jehan, and he continues to exceed my expectations every single time.", key: "the fifth website I have built with Jehan", by: "jmkutner", from: "United States" },
  koota: { text: "The only reason I would ever give Jehan a one star is so nobody else uses him and I can keep him to myself.", key: "I can keep him to myself", by: "kootabang24", from: "United States" },
};

/** The worry a visitor might have, and the reviews that answer it. */
export const worries: [string, string[]][] = [
  ["Will you still be there next year?", ["koota", "jenn", "keldan", "kutner"]],
  ["I'm not technical", ["kathy", "unit", "bowser"]],
  ["I'm very particular", ["vitalis", "alaric", "unipro", "ez"]],
  ["It has to look professional", ["jimetling", "clay", "johnny"]],
  ["Something has broken", ["jessica", "jfalcao"]],
];

export type Step = { name: string; title: string; body: string; you: string };

export type Service = {
  slug: string;
  name: string;
  hook: string; // what the client would say, in their own voice
  teaser: string;
  title: string;
  lead: string;
  project?: string;
  signsTitle: string;
  signs: [string, string][];
  getTitle: string;
  get: string[];
  price: string;
  priceNote: string;
  review: string;
  message: string; // a first message the visitor can copy
  sample?: Sample; // a small made-up example, always labelled
  ways?: [what: string, alone: string, withMe: string][]; // doing it yourself next to having it done
  faqs: [string, string][];
};

export const services: Service[] = [
  {
    slug: "business-email",
    name: "Business email",
    hook: "I'm still using my personal email for work.",
    teaser: "An address like you@yourbusiness.com, set up on your phone and computer.",
    title: "An email address that looks like a business",
    lead: "you@yourbusiness.com instead of a free address. It's a small change that everyone you write to will see.",
    signsTitle: "This is for you if",
    signs: [
      ["You write to customers from a free address", "It works, but it doesn't tell people which business you are."],
      ["Your emails land in spam", "Often a few settings on your domain are missing. I check them and put them right."],
      ["You tried it and got stuck", "Domain settings are confusing. Send me what you have and I'll finish it."],
    ],
    sample: { kind: "facts", title: "New email", rows: [["From", "anna@yourbusiness.com"], ["Instead of", "annasbusiness27 at a free address"]] },
    ways: [
      ["What you pay", "The email company's own fee, if it has one", "From $50 once, plus that same fee"],
      ["What you do", "Choose a company, change your domain settings and set up each device", "Tell me the address you'd like and approve a login or two"],
      ["If it goes wrong", "You work out which setting is missing", "I find it and fix it before I finish"],
    ],
    getTitle: "What you'll have",
    get: ["An address at your own web address", "Email working on your phone and computer", "The settings that help your emails stay out of spam", "Test emails sent and received with you", "The account in your name"],
    price: "From $50",
    priceNote: "Usually about $100, depending on how many addresses you need and where your domain is. Some email companies charge a monthly fee, which you pay to them. I'll tell you before we start.",
    review: "johnny",
    message: "Hi Jehan. I'd like a business email address. My website is [address] and I'd like the email to be [name you'd like]. What would you need from me, and what would it cost?",
    faqs: [
      ["Can I keep my old address?", "Yes. You can keep using it while people get used to the new one."],
      ["Do I need a website first?", "No. You only need your own web address, such as yourbusiness.com. If you don't have one, I'll help you get it in your name."],
      ["Will I have to learn a new app?", "Usually not. In most cases it works in the email app you already use."],
    ],
  },
  {
    slug: "google-maps",
    name: "Google Maps listing",
    hook: "People can't find my business on Google Maps.",
    teaser: "Your hours, photos, services and reviews on Google. For businesses that meet customers in person.",
    title: "Be on the map when people look nearby",
    lead: "Your name, hours, photos and reviews on Google Maps, with a button to call you. Google calls it a Business Profile.",
    signsTitle: "This is for you if",
    signs: [
      ["Customers come to you, or you go to them", "Google only lists businesses that meet customers in person. If you work only online, you don't need this."],
      ["Someone searches your name and finds nothing", "A listing gives them your hours, your number and your website in one place."],
      ["You have happy customers and no reviews", "You'll get a link to send them, so leaving a review is easy."],
    ],
    sample: { kind: "place", title: "Your business", about: "Open until 6 pm. Services, photos and reviews.", actions: ["Call", "Directions", "Website"] },
    ways: [
      ["What you pay", "Nothing. The listing is free from Google", "$80 once"],
      ["What you do", "Choose the right category, write the details and add photos", "Send me your hours, services and a few photos"],
      ["If it goes wrong", "You deal with Google's forms yourself", "I help you answer what Google asks for"],
    ],
    getTitle: "What you'll have",
    get: ["Your services, hours, area and photos filled in", "The same details as on your website", "A link to send happy customers for a review", "The listing in your own Google account"],
    price: "$80 once",
    priceNote: "Google itself is free. You're paying for the setup. It's a one-time job, so nothing keeps charging you.",
    review: "unit",
    message: "Hi Jehan. I run a [type of business] in [place] and I'd like to be on Google Maps. My website is [address]. What would you need from me?",
    faqs: [
      ["Will I be at the top?", "I can't promise that, and nobody else can either. A complete listing with real reviews gives you a fair chance nearby."],
      ["Does Google check my business?", "Yes. Google may ask you to prove it's yours, often with a short video. Only you can do that part. I'll explain exactly what to show."],
      ["I work from home. Will my address show?", "It doesn't have to. If you go to your customers, you can show the area you cover and hide your address."],
    ],
  },
  {
    slug: "new-website",
    name: "First website",
    hook: "People look me up and find nothing.",
    teaser: "Your first proper website, planned, designed and put online with you.",
    title: "Your first proper website",
    lead: "You don't need a plan, a designer's vocabulary or finished text. Tell me what you do and who you do it for. I'll work out the rest with you.",
    project: "fashionablyfab",
    signsTitle: "Where most people start",
    signs: [
      ["You have a name and a logo", "Plenty. I'll suggest the pages, the order and what each one should say."],
      ["You only have a Facebook page", "We can start from your posts, photos and reviews there."],
      ["You have nothing at all", "That's fine too. I'll ask a few simple questions and you answer in your own words."],
    ],
    getTitle: "What you'll have at the end",
    get: ["Up to five pages, such as Home, About, Services and Contact", "A design made for your business", "Your domain, hosting and security certificate set up with you", "A contact form that has been tested", "A layout that works properly on phones", "Full access, so you can change things yourself"],
    price: "From $500",
    priceNote: "For up to five pages. Most come to between $500 and $800. If one page is enough for now, that starts from $250, and you can add more later.",
    review: "ez",
    message: "Hi Jehan. I run a [type of business] in [place] and I don't have a website yet. I need people to be able to [call, book or ask for a quote]. What would you suggest, and what would it cost?",
    faqs: [
      ["What do I need to buy first?", "Nothing. If you already own a domain or hosting, we'll use it. If not, I'll tell you what to get and help you set it up in your own name."],
      ["I'm bad at writing. Is that a problem?", "No. Send notes, voice-to-text or half-finished sentences. I'll shape them and you check they still sound like you."],
      ["How long does it take?", "You usually see a first draft within five days of sending me what I need. After that it depends on how many changes you'd like."],
    ],
  },
  {
    slug: "redesign",
    name: "Website redesign",
    hook: "I'm embarrassed to share my website.",
    teaser: "A new design that matches how good you are now. Your old site stays up until the new one is ready.",
    title: "You've outgrown your website",
    lead: "It did the job when you started. Now it looks older than the business it belongs to. I redesign it, keep what still works and leave your web address alone.",
    project: "blissthaispa",
    signsTitle: "You probably need this if",
    signs: [
      ["You apologise before sharing the link", "If you say \"ignore the website, it's old\", customers are thinking it too."],
      ["It's awkward on a phone", "Text too small to read, buttons too close together, or a menu that hides behind things."],
      ["It describes the business you used to be", "Old services, old prices, old photos. New customers can't tell what you do now."],
    ],
    getTitle: "What happens to your old site",
    get: ["It stays online while I build the new one", "Your web address stays the same", "Good words and photos are carried across", "Old page links are pointed to the new pages", "You approve the new site before anything switches"],
    price: "From $500",
    priceNote: "For up to five pages. Most come to between $500 and $800. Six to eight pages usually cost $650 to $900. The price is fixed before I start.",
    review: "jimetling",
    message: "Hi Jehan. My website is [address]. I run a [type of business] and the site looks out of date. I'd like a new design. What would you suggest, and what would it cost?",
    faqs: [
      ["Will I lose my place on Google?", "Any redesign can move rankings a little. I keep your address, carry over the pages that matter and redirect old links, which protects most of what you've built up."],
      ["Can you keep my logo and colours?", "Yes. If they still suit you, we build around them. If the logo is only a small blurry file, tell me and we'll work out the best option."],
      ["My site is on Wix or Squarespace. Can you help?", "Yes. Send me the link. I'll tell you honestly whether to improve it where it is or move it."],
    ],
  },
  {
    slug: "landing-page",
    name: "Landing page",
    hook: "I have one thing to sell, and I need a page for it.",
    teaser: "One focused page for an offer, an event, a book or an advert, with one clear next step.",
    title: "One page that does one job",
    lead: "You don't always need a whole website. If you're launching something, running an advert or testing an idea, one good page is quicker, cheaper and easier for people to act on.",
    project: "neptune",
    signsTitle: "When one page is enough",
    signs: [
      ["You're about to pay for adverts", "Sending people to a busy homepage wastes the click. Send them to a page about the thing they clicked on."],
      ["You're launching something", "A course, a book, an event, a new service. One page, one date, one button."],
      ["You need to be online this month", "Start with one page now. It can grow into a full website later without starting again."],
    ],
    getTitle: "What's on the page",
    get: ["Up to five sections, in an order that makes sense", "A headline that says what you offer", "A form, a booking link or a payment button", "A layout that works properly on phones", "Your own domain connected"],
    price: "From $250",
    priceNote: "For one page. Most come to between $250 and $400. Two or three pages usually cost $350 to $500. You'll have the exact price before I start.",
    review: "unipro",
    message: "Hi Jehan. I need one page for [the offer, event or book]. I want people to [sign up, buy or book]. I'd like it online by [date]. What would it cost?",
    faqs: [
      ["Can you write the words?", "I can shape a first version from your notes, and you check that it's right. If you need a professional copywriter, I'll say so."],
      ["Will you run the adverts too?", "Yes, if you'd like. I can set up and look after Google Ads for a monthly fee, or work with whoever already runs yours."],
      ["Can it become a full website later?", "Yes. I build it so that more pages can be added when you're ready."],
    ],
  },
  {
    slug: "online-store",
    name: "Online store",
    hook: "I want to sell online, but it looks complicated.",
    teaser: "A Shopify or WooCommerce store with products, payments and delivery ready to go.",
    title: "A shop that's easy to buy from",
    lead: "Clear products, simple checkout, payments and delivery set up. I build stores with Shopify and WooCommerce, and help you choose the one that suits you.",
    project: "penguinkeys",
    signsTitle: "Which one suits you?",
    signs: [
      ["Shopify, if you want it simple", "You pay a monthly fee and most of the technical side is handled for you."],
      ["WooCommerce, if you want control", "It runs on WordPress, with no monthly platform fee, but it does need looking after."],
      ["Not sure? Tell me what you sell", "How many products, where you deliver and how you take payment today. That's enough for me to suggest one."],
    ],
    getTitle: "What gets set up",
    get: ["Your products, sorted so people can find them", "Payments, connected to your own account", "Delivery areas and prices", "Order emails to you and your customers", "A test order from start to finish", "A short lesson on adding products yourself"],
    price: "From $650",
    priceNote: "For a Shopify or WooCommerce store. Small stores usually come to between $650 and $850. Bigger ones, with nine pages or more, usually cost $900 to $1,500. It's fixed before I start.",
    review: "clay",
    message: "Hi Jehan. I want to sell [products] online. I have about [number] products and I deliver to [places]. Would you suggest Shopify or WooCommerce, and what would it cost?",
    faqs: [
      ["Can you add my products for me?", "Yes. Send a spreadsheet or your current store. The number of products is part of the quote."],
      ["Can you improve the store I already have?", "Yes. I can redesign it, fix checkout problems or add features without starting again."],
      ["Do you take a share of sales?", "No. You pay for the work. Your payment company will charge its own fee on each sale."],
    ],
  },
  {
    slug: "wix-and-squarespace",
    name: "Wix and Squarespace",
    hook: "I made it myself, and it looks like it.",
    teaser: "Your Wix or Squarespace site, redesigned properly and still easy for you to edit.",
    title: "Keep Wix or Squarespace. Lose the homemade look.",
    lead: "You don't have to move to get a better website. I design new sites and redo existing ones on the tool you already pay for and know how to use.",
    signsTitle: "This suits you if",
    signs: [
      ["You like editing it yourself", "You keep the same editor. I leave you a site that's tidy inside, so small changes don't break it."],
      ["The template never quite fitted", "I arrange the pages around your business, not around what the template came with."],
      ["You ran out of evenings", "Send me the half-finished version. I'll take it from there."],
    ],
    getTitle: "What you'll get",
    get: ["A new design on Wix, Wix Studio or Squarespace", "Phone layout checked page by page", "Contact form and newsletter sign-up", "Page titles and descriptions for Google", "Your domain connected", "A short guide to editing it"],
    price: "From $250",
    priceNote: "For one page. Up to five pages starts from $500 and six to eight from $650, the same as my other websites. You pay Wix or Squarespace directly for your plan.",
    review: "ez",
    message: "Hi Jehan. I made my own website on [Wix or Squarespace]. It's [address]. I'd like to keep using it, but it needs to look professional. What would you change, and what would it cost?",
    faqs: [
      ["Should I move to WordPress instead?", "Only if you've hit a limit. If Wix or Squarespace does what you need, staying is simpler. If it doesn't, I'll explain what you'd gain and what it costs."],
      ["Can you work inside my account?", "Yes. You invite me as a contributor, so you never have to share your password, and you can remove me when we finish."],
      ["Do you add bookings or a shop?", "Yes. Both tools have their own, and I set them up with your services, prices and payment account."],
    ],
  },
  {
    slug: "web-app",
    name: "Web apps",
    hook: "I have an app idea and no developer.",
    teaser: "A working first version with logins, payments and a dashboard, ready for real people to try.",
    title: "Get your idea working, then make it bigger",
    lead: "Client portals, members' areas, marketplaces and small software products. I build a first version people can really use, so you find out if the idea works before spending a fortune on it.",
    project: "landbeagle",
    signsTitle: "What people ask me to build",
    signs: [
      ["A first version of a new product", "The few screens that prove the idea, live on your own domain."],
      ["A portal for your clients", "Somewhere to log in, see their files and progress, and stop emailing you for them."],
      ["Something to replace a spreadsheet", "Orders, jobs or stock in one simple dashboard your team can share."],
    ],
    getTitle: "How it's built",
    get: ["We agree the screens and features first", "You see a working preview while I build", "Logins, payments and data access are tested before launch", "It runs on your own domain and accounts", "You get support after it goes live"],
    price: "From $2,000",
    priceNote: "For a first version with logins, payments and a dashboard for you. Bigger platforms, such as a marketplace, cost $4,000 or more. You pay in stages.",
    review: "unit",
    message: "Hi Jehan. I have an idea for an app that helps [who] to [do what]. People would need to [log in, pay or upload things]. What would a first version cost?",
    faqs: [
      ["Is it an app for the App Store?", "It's a web app, so it opens in the browser on any phone or computer. If you really need an App Store app, tell me first, because that's a different job."],
      ["What do you build it with?", "Modern AI-assisted tools such as Lovable, Replit and Cursor, with proven services for data and payments. That keeps the cost down. I still test the important parts by hand."],
      ["Who owns it?", "You do. The accounts are in your name, and another developer can carry on from where I stop."],
    ],
  },
  {
    slug: "google-visibility",
    name: "Get found on Google",
    hook: "My website is live, and nobody can find it.",
    teaser: "Monthly work on your website, your Google Business Profile and your articles, so local customers can find you.",
    title: "Be there when people nearby are looking",
    lead: "A good website still needs to be found. Each month I work on the pages, profile and articles that help Google understand what you do and where you do it.",
    signsTitle: "This is for you if",
    signs: [
      ["You depend on local customers", "People search for what you do and a town name. Your website and your Google profile should both answer that clearly."],
      ["Your website is good but quiet", "It looks right, and hardly anyone sees it. The next job is helping people reach it."],
      ["You'd like to appear in AI answers too", "More people now ask ChatGPT where to go. I make your services, area and hours clear and consistent, which gives these tools better information about you."],
    ],
    getTitle: "What a month can include",
    get: ["Page titles, headings and wording improved for local searches", "Your Google Business Profile kept accurate and active", "Articles prepared and published on a schedule", "A simple way to ask happy customers for a Google review", "Clear business details for Google and AI search tools", "A monthly report in plain English"],
    price: "From $400 a month",
    priceNote: "The exact figure depends on how many places you serve and how much there is to do. Send me your website and I'll look at it before I quote. Setting up a Google Business Profile once is $80.",
    review: "unit",
    message: "Hi Jehan. I run a [type of business] in [place] and my website is [address]. I'd like more people nearby to find me on Google. The services I most want to be found for are [list them]. What would you do each month, and what would it cost?",
    faqs: [
      ["Can you get me to number one?", "Nobody can honestly promise that. I can promise steady work on the things that matter, and a report that shows what changed."],
      ["How long does it take?", "Usually months, not weeks. If you need enquiries sooner, Google Ads can run while this builds up."],
      ["Can you get ChatGPT to recommend me?", "I can't control what it says, and nobody else can either. I can make sure the information it may find about you is clear, correct and the same everywhere."],
      ["Who writes the articles?", "You can send them and I'll prepare and publish them. If you need them written, tell me and I'll include that in the price."],
    ],
  },
  {
    slug: "google-ads",
    name: "Google Ads",
    hook: "I can't wait months for my first customers.",
    teaser: "Adverts set up, looked after and reported on, with your calls and enquiries counted properly.",
    title: "Adverts that lead somewhere useful",
    lead: "I set up your Google Ads, send each advert to the right page and keep an eye on where the money goes. You get a report you can understand.",
    signsTitle: "This is for you if",
    signs: [
      ["You want to be seen now", "Adverts can appear as soon as Google approves them. Climbing the normal results takes much longer."],
      ["You tried it and the money vanished", "Often the searches were too broad, or every advert led to the homepage. Both can be fixed."],
      ["You don't know which adverts work", "I track calls, forms and button clicks, so you can compare what you spent with what came in."],
    ],
    getTitle: "What I look after",
    get: ["A plan you approve before anything is spent", "Your account, campaigns and adverts set up", "Each advert sent to a page that matches it", "Calls, forms and button clicks tracked and tested", "Unrelated searches blocked", "Regular reports in plain English"],
    price: "From $900 a month",
    priceNote: "That covers my work and what Google charges for the adverts, which you pay to Google directly. Tell me your area and a rough budget, and I'll show you how it would be split.",
    review: "bowser",
    message: "Hi Jehan. I run a [type of business] in [place] and my website is [address]. I'd like to try Google Ads for [service]. I could spend about [amount] a month on adverts. I [have or haven't] used Google Ads before. What would you suggest, and what would you charge to look after it?",
    faqs: [
      ["How much should I spend?", "It depends on your area and what a customer is worth to you. We agree a daily limit before starting, and you can change or pause it."],
      ["Can you guarantee customers?", "No, and be careful with anyone who does. I can make sure the adverts, pages and tracking are set up properly, then improve them using real numbers."],
      ["Who owns the account?", "You do. It's in your name with your card, and I'm given access to manage it."],
      ["Do I need a new website first?", "Not always. Sometimes one good page for the advert is enough. I'll tell you after looking at what you have."],
    ],
  },
  {
    slug: "social-media",
    name: "Social media posts and videos",
    hook: "I never know what to post, so I don't.",
    teaser: "Regular posts and short videos for Instagram and Facebook, planned, made and published for you.",
    title: "Look alive when people check you out",
    lead: "Before they call, many people look at your Instagram or Facebook. If the last post is from two years ago, they wonder if you're still open. I plan, make and publish posts that look like your website and sound like you.",
    signsTitle: "This is for you if",
    signs: [
      ["You start, then stop", "Three posts in one week, then nothing for months. A plan made in advance keeps going when you're busy."],
      ["People buy with their eyes", "Spas, food, homes, clothes, coaching. If seeing your work helps someone choose you, it should be easy to see."],
      ["Your pages don't match your website", "Different logo, old phone number, blurry photos. I bring them into line first."],
    ],
    getTitle: "What a month can include",
    get: ["A plan for the month, which you approve first", "Posts designed in your colours", "Short videos made from your clips and photos", "Captions written and posts published for you", "Your profile kept up to date, with a link to your website", "A short report on what people responded to"],
    price: "From $350 a month",
    priceNote: "How many posts and videos you need sets the price. We agree the number before the month starts. Advertising money is separate, and optional.",
    review: "ez",
    message: "Hi Jehan. I run a [type of business] in [place] and my website is [address]. I'd like help with posts and videos on [Instagram, Facebook or both]. I [do or don't] have photos and clips you can use. How many posts would you suggest each month, and what would it cost?",
    sample: { kind: "facts", title: "One week of posts", rows: [["Monday", "Before and after, from Friday's job"], ["Wednesday", "Short video: how long does it take?"], ["Friday", "A customer's words, with their photo"]] },
    faqs: [
      ["Do I need to be on camera?", "No. Clips of your work, your place or your hands are enough. A few seconds from your phone is fine."],
      ["Where do the photos come from?", "Your own are best, because people can tell. I'll send you a short list of what to take. If you have none, we start with designs and words."],
      ["Will it bring me customers?", "It helps people trust you once they've found you. On its own it's a slow way to be found. If you need enquiries soon, adverts are quicker."],
      ["Who answers the comments and messages?", "You do, because they're your customers. If they're too many, we can set up automatic replies."],
    ],
  },
  {
    slug: "instagram-and-facebook-ads",
    name: "Instagram and Facebook ads",
    hook: "People would want this, if only they saw it.",
    teaser: "Pictures and video adverts shown to people nearby who match your customers, looked after every week.",
    title: "Reach people before they start searching",
    lead: "Google shows you to people who are already looking. Instagram and Facebook show you to people who aren't looking yet, but would like what you do. I make the adverts, choose who sees them and watch what comes back.",
    signsTitle: "This is for you if",
    signs: [
      ["Your work looks good in a picture", "Treatments, homes, food, products, events. If a photo makes someone stop, it can sell."],
      ["You have something worth offering", "A first visit, an open day, a new product. A clear offer does better than \"we're great\"."],
      ["You pressed Boost and nothing happened", "Boosting mostly buys likes. A proper campaign is built to bring messages, bookings or sales."],
    ],
    getTitle: "What I look after",
    get: ["A plan and a daily limit you approve first", "Pictures and video adverts made for you", "The right people chosen by place, age and interests", "A page on your website that matches the advert", "Messages, forms and sales counted", "Regular reports in plain English"],
    price: "From $900 a month",
    priceNote: "That covers my work and what Meta charges for showing the adverts, which you pay to Meta directly. Tell me your area and a rough budget, and I'll show you how it would be split.",
    review: "johnny",
    message: "Hi Jehan. I run a [type of business] in [place] and my website is [address]. I'd like to try adverts on Instagram and Facebook for [service, product or offer]. I could spend about [amount] a month altogether. What would you suggest?",
    sample: { kind: "bars", title: "Which advert worked?", rows: [["Video: a first visit", 21], ["Photo: before and after", 13], ["Photo: price offer", 5]], note: "Messages from each one. The video gets more of next month's money." },
    faqs: [
      ["Google or Instagram?", "If people search when they need you, such as a plumber or a lawyer, start with Google. If they buy when they see something they like, start with Instagram. I'll tell you which I'd choose."],
      ["Can you guarantee sales?", "No, and nobody can. I test a few adverts, stop the weak ones and put the money behind what's bringing messages."],
      ["Who owns the account?", "You do. It's in your name with your card, and I'm given access to manage it."],
      ["Do I need to post regularly as well?", "It helps, because people often look at your page before they reply. A tidy profile with a few good posts is enough to start."],
    ],
  },
  {
    slug: "email-and-leads",
    name: "Email and lead campaigns",
    hook: "People show interest, then I never hear from them again.",
    teaser: "Regular emails to people who showed interest, or a checked list of businesses to introduce yourself to.",
    title: "The next customer may already be on a list",
    lead: "Most people aren't ready the first time they see you. A short, useful email keeps you in mind until they are. If you sell to other businesses, I can also help you introduce yourself to new ones. I set up the list, write the emails and send them.",
    signsTitle: "Three ways to use it",
    signs: [
      ["Stay in mind", "A useful email once or twice a month to customers and people who asked but didn't buy. Ten names is enough to start."],
      ["Introduce yourself to new businesses", "I build a list of businesses that fit what you sell, by type, place and size. Then short, personal emails go out a few at a time."],
      ["Let the follow-up send itself", "A welcome when someone joins, a reminder when a quote goes quiet, a thank you after a job."],
    ],
    getTitle: "What gets set up",
    get: ["Your list cleaned, or a new one built and checked", "Your domain set up so emails are less likely to land in spam", "Emails written in your voice, which you approve first", "Sending and follow-ups handled for you", "An easy way for anyone to say no", "A report on who opened, replied or booked"],
    price: "From $100 a month",
    priceNote: "That's for emails to people who already know you. A lead list and campaign for reaching new businesses is about $250 to set up, then from $200 a month. Sending tools may charge a fee of their own, and I'll tell you first.",
    review: "keldan",
    message: "Hi Jehan. I run a [type of business] and my website is [address]. I'd like to email [past customers, new businesses or both]. My list has about [number] people, and my ideal customer is [describe them]. What would you suggest, and what would it cost?",
    sample: { kind: "facts", title: "A first email", rows: [["To", "The manager of a small hotel nearby"], ["Subject", "Your windows before summer"], ["Says", "Who you are, one reason it matters to them, one easy question"], ["Ends with", "Not for you? Tell me and I won't write again."]] },
    faqs: [
      ["Is it allowed to email businesses that don't know me?", "In the United States, yes, if you follow the rules: say who you are, give a real address and let people opt out. Some countries are much stricter and need permission first. Tell me where your customers are and we'll check before sending anything."],
      ["Can you do this for private people, such as homeowners?", "Not with a list I've built. People at home should agree to hear from you first. For them, adverts or your own customer list work better."],
      ["Where does the list come from?", "Public business information, such as company websites and directories. I check the addresses before anything is sent."],
      ["Won't it look like spam?", "It will if it's one long advert sent to thousands. Small numbers, a real reason to write and a polite way out make the difference."],
      ["I don't have a list yet. Can I still start?", "Yes. We add a simple way to join on your website, and you begin with the customers you already have."],
    ],
  },
  {
    slug: "booking-and-follow-up",
    name: "Booking and follow-up",
    hook: "I'm still booking everyone by message.",
    teaser: "Online booking, reminders and automatic replies, so nobody is left waiting while you work.",
    title: "Stop losing people while you're busy",
    lead: "Someone fills in your form at nine at night. By the time you reply, they've booked someone else. I set up your website to answer, book and follow up by itself.",
    project: "blissthaispa",
    signsTitle: "What it can do for you",
    signs: [
      ["Answer straight away", "Every enquiry gets a message back in moments, in your words, even when you're on a job."],
      ["Let people book themselves", "They choose a time that's free in your calendar. Reminders go out before the appointment."],
      ["Follow up when you forget", "If someone goes quiet, they get a friendly message a few days later. You see everyone in one list."],
      ["Reply to common questions", "A chat assistant that answers from your own information and passes the rest to you."],
    ],
    getTitle: "What gets set up",
    get: ["A page or funnel that collects enquiries", "Your calendar and booking link", "Automatic replies and reminders", "One list showing where each customer is up to", "A full test with a pretend customer"],
    price: "From $250",
    priceNote: "For one page with a form and an automatic reply. Connecting a booking tool doesn't usually add to the price of a new website. Automatic reminders and follow-up messages usually take it to $450 or more. Tools such as GoHighLevel charge their own monthly fee, and I'll tell you what it is first.",
    review: "clay",
    message: "Hi Jehan. I run a [type of business] and I'm losing people because I can't reply fast enough. My website is [address]. Can you set up booking and automatic replies? What would it cost?",
    faqs: [
      ["What is GoHighLevel?", "It's one tool that holds your pages, calendar, customer list and automatic messages. It suits some businesses very well. If you only need a booking link, I'll tell you to use something simpler."],
      ["I already use a booking app. Can I keep it?", "Usually, yes. Tell me which one, and I'll check how it can connect to your website."],
      ["Will it sound like a robot?", "Not if we write it properly. You approve every message before it's switched on."],
    ],
  },
  {
    slug: "ai-agents",
    name: "AI agents",
    hook: "I do everything myself, and I can't be online all day.",
    teaser: "An AI assistant that answers, books or follows up for you, using your own information, and hands over to you when it should.",
    title: "An extra pair of hands that knows when to call you",
    lead: "An AI agent is an assistant with one job. It answers a question, books a visit or chases a quote, using what you've taught it. You decide what it may say, and when it has to stop and ask you.",
    signsTitle: "You might be ready for one if",
    signs: [
      ["You answer the same ten things every day", "Prices, areas, opening hours, delivery. If you can write the answers down, an agent can give them."],
      ["People contact you when you're closed", "Evenings and weekends are when many customers have time to look. An agent can answer then."],
      ["Good leads go quiet", "You sent the quote and got busy. An agent remembers to ask."],
    ],
    getTitle: "What gets set up",
    get: ["One job, chosen with you, and nothing more to begin with", "Answers written from your own information", "Clear rules for what it must never say or promise", "A handover to you by email, text or WhatsApp", "A test with awkward questions before anyone sees it", "A look through its real conversations after launch, to correct it"],
    price: "From $300",
    priceNote: "For one simple job. It costs more when it has to connect to other tools. Most agent tools also charge their own monthly fee, and I'll tell you what that is before you decide. If a simple form or booking link would do the job, I'll say so.",
    review: "unit",
    message: "Hi Jehan. I run a [type of business] in [place] and my website is [address, or none yet]. I'd like an AI agent to help with [questions, bookings, calls, follow-up]. People usually contact me by [phone, form, WhatsApp]. Is it worth it for me, and what would it cost?",
    faqs: [
      ["Will it make things up?", "It can, if it's left to guess. So it answers from your information, says when it doesn't know and passes the question to you. We test that before it goes live, and check its conversations afterwards."],
      ["Should I tell people it's AI?", "Yes. It's honest, some places require it, and people are more patient when they know. It introduces itself as an assistant and offers a person."],
      ["Can it answer the phone?", "Yes, with a phone agent service. It suits simple calls such as bookings and opening hours. I'd start with website messages, because they're easier to check and correct."],
      ["Is a chatbot the same thing?", "A simple chatbot follows a script. An agent can understand a question asked in a different way, and do something about it, such as book a time. Sometimes the script is all you need."],
      ["Does my business need one now?", "If you get a handful of messages a week, probably not. Answer them yourself and learn from them. It starts to make sense when you're missing people."],
    ],
  },
  {
    slug: "repair",
    name: "Website repairs",
    hook: "My website is broken and I don't know why.",
    teaser: "Errors, hacks, missing emails and slow pages. If I can't fix it, you don't pay.",
    title: "Something's wrong with your website",
    lead: "Send me the link and tell me what you're seeing. I'll find the cause, explain it in normal words and tell you the cost before I touch anything.",
    signsTitle: "What I'm asked to fix",
    signs: [
      ["\"It just stopped working\"", "White screens, security warnings, error messages, or a site that vanished after an update."],
      ["\"I think I've been hacked\"", "Strange pages, fake accounts or visitors sent somewhere else. I clean it up and close the way in."],
      ["\"It takes forever to load\"", "Usually oversized pictures, too many add-ons or weak hosting. I find out which, then fix that."],
      ["\"My form emails never arrive\"", "The form looks fine, but enquiries go missing. This one can cost you work for months."],
    ],
    getTitle: "How I handle it",
    get: ["I look before I quote", "I take a backup before changing anything", "I tell you what caused it", "I test the fix with you", "I tell you how to stop it happening again"],
    price: "From $50",
    priceNote: "For one small fix. Most repairs come to about $100. Several problems together, or a more serious one, usually cost $150 to $250. If I can't fix it, you don't pay.",
    review: "jessica",
    message: "Hi Jehan. Something is wrong with my website, [address]. What happens is [describe it]. It started [when]. Can you fix it, and what would it cost?",
    faqs: [
      ["I don't have my passwords. Can you still help?", "Often, yes. If the domain or hosting is in your name, the company can usually help you back in. I'll tell you exactly what to ask them for."],
      ["Do you fix sites you didn't build?", "Yes. Send me the link and I'll look at how it was made before I quote."],
      ["Can you stop it happening again?", "Nobody can promise that, but regular updates, backups and checks prevent many of the usual problems. That's what a care plan is for."],
    ],
  },
  {
    slug: "moves-and-email",
    name: "Moves, domains and email",
    hook: "I'm stuck with the wrong host, and I can't get out.",
    teaser: "Your website, domain and business email moved and set up properly, in your own name.",
    title: "Move your website without the panic",
    lead: "Domains, hosting, security certificates, email. It's the part everyone dreads, and it's a normal day for me. I plan the move, do it with you and check that everything works afterwards.",
    signsTitle: "Does this sound familiar?",
    signs: [
      ["Your web person has disappeared", "I'll help you work out what you own and what to ask for, so you can get control back."],
      ["You're paying too much for hosting", "Send me the bill. I'll tell you whether it's fair and what moving would involve."],
      ["You're still using a Gmail address", "An address at your own domain looks more serious. I set it up on your phone and computer with you."],
      ["Your emails land in spam", "Often it's a few missing settings on your domain. I check them and put them right."],
    ],
    getTitle: "How the move goes",
    get: ["A full copy of your site before anything changes", "The new home is set up and tested first", "The switch happens at a quiet time for you", "Email, forms and the security padlock are checked", "Every login ends up in your name"],
    price: "From $50",
    priceNote: "For one small job, such as moving a domain. Business email is usually about $100, and moving a whole website $100 to $175. Send me the link and I'll give you a price.",
    review: "johnny",
    message: "Hi Jehan. I need help moving my [website, domain or email]. My website is [address] and it's with [company, if you know]. What would you need from me, and what would it cost?",
    faqs: [
      ["Will my website go offline?", "I set the new one up first and then switch, so most visitors never notice. Some may see the old version for a few hours while the internet catches up."],
      ["Will I lose old emails?", "Not if we copy them first. Tell me early if your email is with the same company, because it changes the plan."],
      ["I don't have any of the passwords.", "That's common. Start by telling me the web address, and I'll show you how to find out who holds it."],
    ],
  },
];

export const care = {
  slug: "care",
  name: "Monthly care",
  hook: "I don't want to look after a website as well.",
  teaser: "Updates, backups, checks and small changes, done for you every month.",
  price: "From $100 a month",
  project: undefined as string | undefined,
  review: "jenn",
  message: "Hi Jehan. My website is [address] and it runs on [WordPress, if you know]. I'd like someone to look after the updates, backups and small changes. Which plan would suit me?",
};

/** Every service with its address, sorted by what the client is after. Used by the menu, the footer and the services page. */
const every = [...services.map((s) => ({ href: `/services/${s.slug}`, ...s })), { href: "/care-plans", ...care }];
const pick = (...slugs: string[]) => slugs.map((slug) => every.find((n) => n.slug === slug)!);
// What comes after a finished website is first: that is who the site is for.
export const serviceGroups = [
  { id: "after-launch", name: "Right after launch", lead: "Three small things to do once your website is live.", items: pick("business-email", "google-maps", "care") },
  { id: "get-customers", name: "Get customers", lead: "More ways for people to find you.", items: pick("google-visibility", "social-media", "google-ads", "instagram-and-facebook-ads") },
  { id: "save-time", name: "Save time", lead: "Bookings, replies and emails that don't wait for you.", items: pick("booking-and-follow-up", "email-and-leads", "ai-agents") },
  { id: "fix-or-move", name: "Fix or move", lead: "When something breaks, or you want to change company.", items: pick("repair", "moves-and-email") },
  { id: "get-a-website", name: "Add or build", lead: "A shop, an app, one good page or a whole website.", items: pick("online-store", "landing-page", "web-app", "redesign", "new-website", "wix-and-squarespace") },
];
/** What the menu opens with: the next step for someone whose website was just finished. The other groups are one link away. */
export const nextGroups = serviceGroups.slice(0, 3);
export const needs = serviceGroups.flatMap((g) => g.items);
/** The step that makes sense after each service, shown at the foot of its page. */
const after: Record<string, string> = {
  "business-email": "google-maps", "google-maps": "care", "moves-and-email": "care", repair: "care",
  "google-visibility": "booking-and-follow-up", "google-ads": "booking-and-follow-up", "instagram-and-facebook-ads": "email-and-leads",
  "social-media": "email-and-leads", "email-and-leads": "booking-and-follow-up", "booking-and-follow-up": "google-visibility", "ai-agents": "care",
  "online-store": "email-and-leads", "web-app": "care", "landing-page": "google-ads", redesign: "google-maps", "new-website": "business-email", "wix-and-squarespace": "business-email",
};
export const nextAfter = (slug: string) => needs.find((n) => n.slug === (after[slug] ?? "care"))!;
/** Same figures as Figures.tsx. */
export const rating = "5.0 on Fiverr, from 2,400+ reviews";
export const known = "If I made your website, I already know how it's set up. You don't have to explain it again.";
export const hello = "Hi Jehan. I run a [type of business] in [place]. My website is [address, or none yet]. I'd like more [calls, bookings, sales, free time], and I could spend about [amount] a month. What would you do first?";

// Small jobs that go with a website. Prices come from past orders and quotes.
export const extras: [string, string, string?][] = [
  ["Logo", "A simple, clean logo if you don't have one, in files you can use anywhere.", "$100"],
  ["Second language", "An automatic translation button for visitors who don't read English.", "$50"],
  ["Extra page", "A new page on a website you already have, matched to the rest.", "From $100"],
  ["Google Business Profile", "Set up so you can appear on Google Maps and collect reviews.", "$80"],
  ["Google reviews on your site", "Your real reviews, shown where people decide."],
  ["Newsletter sign-up", "Connected to Mailchimp or the tool you use."],
  ["Blog or news", "Easy to add to yourself, with categories."],
  ["Chat assistant", "Answers common questions from your own information."],
  ["Visitor numbers", "Google Analytics and Search Console, set up in your account."],
  ["Figma to website", "Already have a design? I build it to match."],
  ["Free guide download", "People leave their email and get your guide or e-book straight away."],
  ["Flyers and business cards", "Designed to match your website, ready to print or share."],
  ["Social media profiles", "Facebook and Instagram pages set up to match your business. Regular posts and videos are a separate monthly job."],
  ["Advice call", "Time to talk through your website or your plans on a call.", "From $80"],
  ["How-to video", "A recording that shows you how to edit your own site.", "$50"],
];

export type Audience = {
  slug: string;
  name: string;
  who: string; // examples, so people can spot themselves
  message: string; // a first message the visitor can copy
  title: string;
  lead: string;
  project: string;
  also: string[];
  asksTitle: string;
  asks: [string, string][];
  pages: [string, string][];
  next: [slug: string, title: string, why: string][]; // what helps once the website is live
  tip: string;
  review: string;
};

export const audiences: Audience[] = [
  {
    slug: "trades",
    name: "Trades and home services",
    who: "Roofers, landscapers, cleaners, builders, movers",
    message: "Hi Jehan. I run a [roofing, landscaping, cleaning] business in [place]. My website: [address, or none yet]. I want more people to call or ask for a quote. What would you suggest, and what would it cost?",
    title: "More calls for people who fix, build and install things",
    lead: "Your next customer has a problem at home and three names on their phone. Your website has about a minute to show you're real, nearby and good at this.",
    project: "panelparamedics",
    also: ["maxstone", "quality-value-roofing", "craftsmans-vault"],
    asksTitle: "What a homeowner checks before calling",
    asks: [
      ["Do they do my kind of job?", "One page for each service, named the way customers say it. \"Leaking roof\", not \"roofing solutions\"."],
      ["Do they come to my town?", "Your service area in plain sight, with the towns written out so people and Google can both read them."],
      ["Are they any good?", "Real photos of your own jobs, licences and insurance if you have them, and reviews near the button."],
      ["How do I reach them?", "Your number at the top of every page, tappable on a phone, and a short quote form for evenings."],
    ],
    pages: [["Home", "What you do, where you do it and how to get a quote"], ["Services", "A page for each main job"], ["Recent work", "Photos of finished jobs"], ["Areas", "The towns you cover"], ["Contact", "Phone, form and hours"]],
    next: [
      ["google-visibility", "Be there when they search", "Someone types “roofer near me”. Your Google profile, your reviews and your website should all give them the same clear answer."],
      ["booking-and-follow-up", "Reply while you're on the roof", "Every quote request gets an answer straight away, and a reminder goes out if they go quiet."],
      ["google-ads", "Fill the quiet weeks", "Adverts for the jobs you want, in the towns you cover. Switch them off when you're full."],
    ],
    tip: "Take photos on every job this week, before and after. Ordinary phone pictures of your real work beat perfect stock photos.",
    review: "johnny",
  },
  {
    slug: "wellness",
    name: "Spas, salons and clinics",
    who: "Spas, dentists, therapists, skincare, massage",
    message: "Hi Jehan. I run a [spa, salon, clinic] in [place]. My website: [address, or none yet]. I want people to see my treatments and book online. I take bookings with [app, phone or nothing yet]. What would you suggest, and what would it cost?",
    title: "A fuller diary, without living on the phone",
    lead: "People are choosing somewhere to be looked after. They want to know what will happen, what it costs and whether they'll feel comfortable. Then they want to book.",
    project: "blissthaispa",
    also: ["baltimore-smile-studio", "nature-connections"],
    asksTitle: "What a new client wants to know",
    asks: [
      ["Which treatment is right for me?", "A clear page for each one: what it is, how long it takes and who it suits."],
      ["What does it cost?", "Prices, or an honest starting price. Hiding it makes people leave quietly."],
      ["Who will be looking after me?", "Faces, names and training. This matters more here than almost anywhere."],
      ["Can I book now?", "Your booking system one tap away on every page, including late at night."],
    ],
    pages: [["Home", "The feeling, the main treatments and a way to book"], ["Treatments", "A page or section for each"], ["About", "You, your team and your space"], ["Gift cards", "If you sell them"], ["Visit", "Address, parking and hours"]],
    next: [
      ["booking-and-follow-up", "Let people book at midnight", "They choose a free time and get a reminder, so fewer people forget to turn up."],
      ["instagram-and-facebook-ads", "Show the treatment, not just the price", "A short video of your room and your work reaches people nearby who weren't searching yet."],
      ["email-and-leads", "Bring people back", "A friendly email when it's been a while. They already know you, so it's the easiest booking you'll get."],
    ],
    tip: "Already use a booking app? Keep it. Your website can link to it or show it on the page, so you don't have to change how you work.",
    review: "clay",
  },
  {
    slug: "professional-services",
    name: "Law, finance and consulting",
    who: "Lawyers, accountants, advisers, consultants, HR",
    message: "Hi Jehan. I run a [law firm, accounting practice, consultancy] in [place]. My website: [address, or none yet]. I want people to trust us and ask for a consultation. What would you suggest, and what would it cost?",
    title: "Be the one careful clients call first",
    lead: "Someone is about to trust you with their money, their company or their case. Before they call, they want to know who you are and whether you've handled this before.",
    project: "elite-court-martial-defense",
    also: ["lombardo-business-partners", "grow-accounting"],
    asksTitle: "What a careful client checks first",
    asks: [
      ["Do they handle my situation?", "A page for each service, described the way a client would say it, without the jargon."],
      ["Who would I be dealing with?", "Real photos, qualifications and a few human lines about each person."],
      ["Can I trust them?", "Memberships, licences, experience and client reviews you have permission to use."],
      ["What happens if I get in touch?", "One clear way to ask for a consultation, and a line about what happens next."],
    ],
    pages: [["Home", "Who you help and how to start"], ["Services", "A page for each main one"], ["About", "The people and their experience"], ["Questions", "What clients always ask, answered plainly"], ["Contact", "Phone, form and office"]],
    next: [
      ["google-visibility", "Answer the question before they call", "Useful pages and articles about the problems you solve help careful people find you and trust you."],
      ["google-ads", "Appear when it's urgent", "When someone needs advice this week, an advert can put you in front of them today."],
      ["ai-agents", "Sort enquiries before they reach you", "An assistant asks the first few questions, books a call and passes on anything serious. It never gives advice."],
    ],
    tip: "Write down the five questions every new client asks you. Your answers are the best pages your website could have.",
    review: "alaric",
  },
  {
    slug: "coaches-and-authors",
    name: "Coaches, authors and speakers",
    who: "Life and business coaches, writers, speakers, teachers",
    message: "Hi Jehan. I'm a [coach, author, speaker] and I help [who]. My website: [address, or none yet]. I want people to [book a call, buy my book, join my list]. What would you suggest, and what would it cost?",
    title: "More of the right people, when the business is you",
    lead: "When you are what people are buying, a template with your photo dropped in won't do. It should sound like you, and make the next step obvious.",
    project: "fashionablyfab",
    also: ["cognitrex", "teja-anand", "two-steps-ahead"],
    asksTitle: "What people want from your website",
    asks: [
      ["Who is this person?", "A strong photo and one honest sentence about who you help. Your life story can wait for the about page."],
      ["Do they understand my problem?", "Your ideas, in your words: a few good articles, a talk, or a chapter of the book."],
      ["Do other people trust them?", "Clients, press and events you've really worked with, shown with permission."],
      ["What do I do next?", "One main step. Book a call, buy the book or join the list, but not all three at once."],
    ],
    pages: [["Home", "Who you help and the main next step"], ["About", "Your story and a good photo"], ["Work with me", "Coaching, speaking or services"], ["Books or articles", "Easy to update yourself"], ["Contact", "For clients, press and events"]],
    next: [
      ["email-and-leads", "Build a list that's yours", "Followers can disappear with an app. An email list stays with you, and it's where launches happen."],
      ["social-media", "Keep showing up", "A month of posts and short videos planned ahead, made from things you've already said."],
      ["booking-and-follow-up", "Turn interest into a call", "A free guide, a few helpful emails, then an easy way to book."],
    ],
    tip: "One good portrait changes everything. If your budget only stretches to one extra, spend it on a photographer.",
    review: "kathy",
  },
  {
    slug: "property",
    name: "Property and real estate",
    who: "Apartments, agents, home designers, land",
    message: "Hi Jehan. I look after [one building, my listings, my design business] in [place]. My website: [address, or none yet]. I want people to [book a tour, ask about a property]. What would you suggest, and what would it cost?",
    title: "Get more people through the front door",
    lead: "Whether it's one building or a list of properties, people want to see the place, understand where it is and arrange a visit.",
    project: "neptune",
    also: ["ck-luxe-design", "landbeagle"],
    asksTitle: "What a buyer or renter looks for",
    asks: [
      ["What does it really look like?", "Large, honest photos that load quickly. Rooms first, then the building."],
      ["Where is it?", "A map, and what's nearby in words: the station, the school, the shops."],
      ["What's included?", "Parking, storage, laundry, pets. Answer it on the page and save yourself the emails."],
      ["When can I see it?", "A tour button that stays close by, and a form that reaches the right person."],
    ],
    pages: [["Home", "The property at its best"], ["Homes or listings", "What's available"], ["Features", "What's included"], ["Area", "What living there is like"], ["Book a tour", "One short form"]],
    next: [
      ["instagram-and-facebook-ads", "Put the place in front of people", "Good photos and a short walk through, shown to people in the area you choose."],
      ["booking-and-follow-up", "Fill the viewing diary", "People pick a time, get a reminder, and hear back if they miss it."],
      ["ai-agents", "Answer the same ten questions", "Parking, pets, deposit, move-in date. An assistant answers from your own information and passes on serious enquiries."],
    ],
    tip: "Start with one property and one page if that's all you need. It can grow into full listings with search later.",
    review: "ez",
  },
  {
    slug: "nonprofits",
    name: "Nonprofits and churches",
    who: "Charities, foundations, churches, community groups",
    message: "Hi Jehan. I help run [name], a [nonprofit, church, community group] in [place]. Our website: [address, or none yet]. We want people to [donate, volunteer, come to events]. What would you suggest, and what would it cost?",
    title: "Make it easy for people to help you",
    lead: "People who care about your cause want to see the work, know their gift is in good hands and find an easy way to join in.",
    project: "stories",
    also: ["being-egypt-cares"],
    asksTitle: "What a supporter wants to know",
    asks: [
      ["What do you actually do?", "One plain sentence and real photos of the work, before the mission statement."],
      ["Does it make a difference?", "A few honest numbers or one person's story, shared with their permission."],
      ["How do I give?", "A donate button on every page, connected to the service you already use."],
      ["Can I help in another way?", "Volunteering, events and partnerships, each with a simple next step."],
    ],
    pages: [["Home", "The cause, the work and how to help"], ["What we do", "Your programmes in plain words"], ["Get involved", "Volunteer, partner or attend"], ["News and events", "Easy for your team to update"], ["Donate", "Short, clear and safe"]],
    next: [
      ["email-and-leads", "Stay close to your supporters", "Thank people, show what their gift did, and tell them what's next. Without an email like that, people drift away."],
      ["social-media", "Show the work", "Regular posts and short videos of real days, ready even when everyone is busy."],
      ["care", "Keep the donate button working", "Updates, backups and checks every month, so nobody has to be the technical volunteer."],
    ],
    tip: "Ask one person you've helped if you can tell their story. It will do more than a page of statistics.",
    review: "keldan",
  },
];

export const nextSteps: Step[] = [
  { name: "Say hello", title: "Tell me what you want more of", body: "First customers, easier bookings, or more time. Answer six questions in the planner and send me the result, or write a few lines in your own words.", you: "Your website address and a rough monthly budget." },
  { name: "Choose", title: "We pick one or two things", body: "Not ten. I tell you what I'd do first, what can wait, what it costs and what you'd pay other companies, such as Google. Your order and payment go through Fiverr.", you: "Say yes, or ask for changes." },
  { name: "Set up", title: "It's all in your name", body: "Your Google profile, advert account, email list and booking calendar belong to you. I get access to do the work.", you: "Access to what you already have. I'll show you how." },
  { name: "Check", title: "You see it first", body: "Adverts, emails, posts and automatic replies come to you before anyone else sees them. If something doesn't sound like you, we change it.", you: "A quick look, and an honest answer." },
  { name: "Run", title: "You get on with your work", body: "I look after what we agreed and keep an eye on calls, forms and bookings, so we can tell what's helping.", you: "Reply to the people who get in touch." },
  { name: "Each month", title: "You see what changed", body: "A short report in plain English: what was done, what happened and what I'd do next. Then you decide whether to do more, less or something else.", you: "Ten minutes to read it." },
];
/** Having a website made. */
export const steps: Step[] = [
  { name: "Say hello", title: "Send me a few lines", body: "Tell me about the business and send your current website if you have one. I usually reply within the hour and ask anything I need to know in plain English.", you: "A few sentences. Rough is fine." },
  { name: "Agree the price", title: "You get one clear price", body: "I tell you what's included, what it costs and what you'll pay other companies, such as hosting. Your order and payment go through Fiverr.", you: "Say yes, or ask for changes." },
  { name: "First draft", title: "You see something real", body: "Usually within five days of getting what I need, you'll have a working draft to open on your own phone and computer.", you: "Your logo, photos and any text you have." },
  { name: "Changes", title: "We get it right", body: "Tell me what feels wrong, even if you can't explain why. I work through your list and send it back.", you: "One list of changes at a time helps most." },
  { name: "Launch", title: "It goes live", body: "I set up the domain, hosting, security certificate and email with you, then test the forms and check it on phones.", you: "Access to your domain and hosting. I'll show you how." },
  { name: "Afterwards", title: "You're not left alone", body: "You get 14 days of support for minor changes and full access to your site. After that, message me when you need something, or choose monthly care.", you: "Nothing, unless you want to." },
];

/** Ready-made request for private links. Client websites are never linked on the site itself. */
export const examplesMessage = "Hi Jehan. I run a [type of business] in [place]. Could you send me two or three live websites you've made for businesses like mine, so I can try them on my phone?";

export const nextFaqs: [string, string][] = [
  ["I've only just started. Is it too early for this?", "Too early for most of it, and I'll say so. In the beginning, a business email, a Google profile and telling people you know do more than adverts. The planner starts there."],
  ["It's just me. Will this give me more to do?", "It should give you less. I do the work and you approve it. If something needs you every day, I'll tell you before you choose it."],
  ["I already have a website. What should I do first?", "It depends on where people are getting lost. If few people find you, work on that. If they find you and you reply late, fix that first, because it's cheaper. The planner asks six questions and tells you where to start."],
  ["Someone else made my website. Can you still help?", "Usually, yes. Send me the address and I'll look at it. I'll tell you if anything needs fixing before you spend money on bringing people to it."],
  ["I can only spend about $100 a month. Is it worth starting?", "Yes, on one thing. Your own business email, a Google profile or basic monthly care all fit. It isn't enough for adverts, and I'd rather tell you that than take it."],
  ["How soon will I see a difference?", "Adverts can appear within days. Emails work when they're sent. Being found on Google and building a following usually take months."],
  ["Can you guarantee more customers?", "No, and be careful with anyone who does. You'll see what was done, what changed and what I'd do next, in plain English."],
  ["Do I have to pay every month?", "Not for everything. Booking, automatic replies and visitor numbers are set up once. Google, posts, emails and adverts only work if somebody keeps at them."],
  ["Who owns the accounts and lists?", "You do. They're in your name, and you give me access."],
  ["What if I still need a website?", "I make those too. One page starts from $250 and a business website from $500."],
  ["Can we talk first?", "Yes. Message me on Fiverr with a little about your business, and we can arrange a video call there if it helps."],
];
/** Questions about having a website made. */
export const faqs: [string, string][] = [
  ["Can I see websites you've made that are live?", "Yes. Tell me what kind of business you have, and I'll send you links to a few that are close to yours, so you can try them on your own phone."],
  ["How many changes can I ask for?", "As many as it takes to get what we agreed right. If you think of something new, such as an extra page, I'll tell you what it costs before I do it."],
  ["Who owns the website?", "You do. You get full access, and the domain and hosting are in your name."],
  ["Will there be monthly fees?", "Not to me, unless you choose monthly care. You pay for your domain and hosting directly: as a guide, about $10 a year and $10 a month. If a paid tool is needed, I'll tell you before we start."],
  ["Can I pay in stages?", "Yes, for bigger projects. We split the work into clear parts, each with its own price, and you see each part before the next one starts."],
  ["Can I change things myself afterwards?", "Yes. I build most sites with Elementor, which lets you click on words, prices and photos to change them."],
  ["I don't have my words or photos ready. Is that a problem?", "No. We can start from your current website or a few notes. I'll pick your best photos and use good stock images where there are gaps."],
  ["Will people find me on Google?", "Every site includes the basics: clear page titles, sensible structure and pages that load properly on phones. If you want ongoing help being found, I offer that monthly. Nobody can honestly promise a ranking."],
  ["Can we talk first?", "Yes. Message me on Fiverr with a little about your business, and we can arrange a video call there if it helps."],
];
