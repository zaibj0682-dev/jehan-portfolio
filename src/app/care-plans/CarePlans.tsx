import { Asks, BigQuote, Fiverr, Opening, Page, Ticks, Crumb, Onward } from "@/components/site/ui";
import { care } from "@/lib/content";

const plans = [
  {
    name: "Basic",
    price: "$100",
    summary: "Keeps your website updated, backed up and working.",
    features: [
      "WordPress, theme and plugin updates",
      "Website backups",
      "Basic security monitoring",
      "Contact form and website checks",
      "Minor text and image edits",
      "Monthly care report",
    ],
  },
  {
    name: "Premium",
    price: "$180",
    summary: "Everything in Basic, plus time for changes and a clear view of how you appear on Google.",
    features: [
      "Everything in Basic",
      "Up to 2 hours of changes and fixes each month",
      "Google Search Console setup",
      "Sitemap submission and indexing requests",
      "Weekly report: clicks, impressions, average position",
      "Tracking for your top 5 search keywords",
      "Help being found in Google search and AI answers, with SEO, AEO and GEO built into your website",
    ],
  },
];

const month = [
  { when: "Week 1", title: "Back up and update", body: "I take a backup first, then update WordPress, your theme and your plugins, and check that your pages still look right." },
  { when: "Week 2", title: "Test what earns you business", body: "I send test entries through your forms and check key links, buttons and checkout, if you have one." },
  { when: "Week 3", title: "Make your edits", body: "Send your changes in one list. New photos, updated wording, a fresh testimonial: I take care of them." },
  { when: "Week 4", title: "Send your report", body: "You get a plain-English summary of what was updated, tested, fixed and changed." },
];

const problems = [
  { title: "Enquiries that never arrive", body: "A contact form can look fine while its emails go missing. Regular test entries show it." },
  { title: "Links that go to the wrong page", body: "One business had its city service pages sending visitors to a general page instead." },
  { title: "Layouts that break after a change", body: "With a recent backup, a broken page can be restored instead of rebuilt." },
  { title: "Repeated login attacks", body: "Bots try to guess WordPress passwords. Security checks confirm they are being blocked." },
];

const reportStats = [
  { value: "9", label: "Updates installed" },
  { value: "4", label: "Backups taken" },
  { value: "3", label: "Forms tested" },
  { value: "2", label: "Edits completed" },
];

const reportLog = [
  "Updated WordPress and 8 plugins. All pages checked afterwards.",
  "Contact form tested. Email arrived in your inbox.",
  "Fixed one footer link that led to a missing page.",
  "Replaced the homepage photo and added a new testimonial.",
];

const reportSearch = [
  { label: "Clicks", value: "124" },
  { label: "Impressions", value: "3,480" },
  { label: "Average position", value: "14.2" },
];

const included = [
  "Changing text, prices or opening hours",
  "Swapping photos or logos",
  "Adding a testimonial or team member",
  "Fixing a broken link",
];

const extra = [
  "New pages or a redesign",
  "New features or integrations",
  "Writing content for you",
  "Hosting, domain and paid plugin licences",
];

const faqs: [string, string][] = [
  ["Do I need this if I rarely change my website?", "Yes, that is when it helps most. Updates, backups and security checks are needed even when your content stays the same, and they carry on while you are busy or travelling."],
  ["Can I pause or cancel?", "Yes. Message me on Fiverr before your next month starts. Keep in mind that updates, backups and checks stop while a plan is paused."],
  ["How quickly will you reply?", "I usually reply on Fiverr within about an hour. How long a fix takes depends on the problem, and I will tell you before I start."],
  ["Who owns my website?", "You do. Your domain, hosting and website stay in your name, and you keep your own login."],
  ["What if I need more than the plan covers?", "I will tell you the cost before doing any extra work. Smaller jobs are $50 per hour, and larger ones get a fixed quote."],
  ["How is this different from the 14 days of free support?", "Free support covers minor changes just after your project is finished. A care plan starts after that and looks after the website every month."],
  ["Do you look after websites you did not build?", "Yes, if they run on WordPress. Send me the link first so I can check its condition. For Shopify, Wix or Squarespace, message me and I will tell you what I can cover."],
];

export default function CarePlans() {
  return (
    <Page message={care.message} title="Not sure which plan you need?" body="Send me your website link. I'll take a look and tell you which plan fits, or if you don't need one yet.">
      <Crumb up="/services" label="Services" here="Monthly care" />
      <Opening icon="shield" title="Your website, looked after every month" lead="WordPress care from $100 a month. I handle the updates, backups, checks and small edits, then show you exactly what was done.">
        <Fiverr>Ask about a care plan</Fiverr>
        <a href="#plans" className="link">Compare plans</a>
      </Opening>

      <section className="band" style={{ background: "#e6f32b" }}>
        <div className="wrap split">
          <div>
            <h2 className="d2">You&apos;ll see what you paid for</h2>
            <p className="t1 measure" style={{ marginTop: 24 }}>Good maintenance is easy to miss, because nothing goes wrong. So every month you get a report in plain English.</p>
          </div>
          <div className="report">
            <div className="row" style={{ justifyContent: "space-between", marginBottom: 28 }}>
              <h3 className="d3">Monthly care report</h3>
              <span className="small soft">Sample with example numbers</span>
            </div>
            <dl className="facts" style={{ marginBottom: 28 }}>
              {reportStats.map((s) => (
                <div key={s.label} style={{ display: "flex", flexDirection: "column-reverse" }}>
                  <dt>{s.label}</dt>
                  <dd className="price-figure">{s.value}</dd>
                </div>
              ))}
            </dl>
            <Ticks items={reportLog} />
            <p className="small soft" style={{ margin: "28px 0 8px" }}>Google Search, included with Premium</p>
            <dl className="row">
              {reportSearch.map((s) => <div key={s.label} className="row" style={{ gap: 8 }}><dt className="soft">{s.label}</dt><dd style={{ fontWeight: 600 }}>{s.value}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="band" id="plans">
        <div className="wrap">
          <h2 className="d2">Two plans</h2>
          <div className="prices prices-2">
            {plans.map((p) => (
              <div key={p.name} className="price">
                <h3 className="t2">{p.name}</h3>
                <p className="price-figure">{p.price}<span className="t1"> a month</span></p>
                <p className="soft measure">{p.summary}</p>
                <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <Fiverr>Ask about {p.name}</Fiverr>
              </div>
            ))}
          </div>
          <div className="split" style={{ marginTop: "clamp(56px, 7vw, 110px)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))" }}>
            <div><h3 className="d3" style={{ marginBottom: 20 }}>What counts as a minor edit</h3><Ticks items={included} /></div>
            <div>
              <h3 className="d3" style={{ marginBottom: 20 }}>What costs extra</h3>
              <ul className="lines">{extra.map((e) => <li key={e} style={{ padding: "15px 0", fontSize: 18 }}>{e}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band on-night">
        <div className="wrap split">
          <div className="stick">
            <h2 className="d2">A typical month</h2>
            <p className="t1 soft measure" style={{ marginTop: 24 }}>Something urgent? Message me straight away. You don&apos;t need to wait for the right week.</p>
          </div>
          <ol className="lines">
            {month.map((m) => <li key={m.when}><p className="small soft">{m.when}</p><h3 className="d3">{m.title}</h3><p className="soft">{m.body}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div className="stick">
            <h2 className="d2">Small problems, found early</h2>
            <p className="t1 soft measure" style={{ marginTop: 24 }}>These come from real client websites. Checks can&apos;t stop every problem, but they help catch it before your customers do.</p>
          </div>
          <div className="lines">{problems.map((p) => <div key={p.title}><h3 className="d3">{p.title}</h3><p className="soft">{p.body}</p></div>)}</div>
        </div>
      </section>

      <BigQuote id="jenn" />
      <Asks title="Common questions" items={faqs} />
      <Onward to={[["/plan", "Ready for more than care?", "Answer six questions and see what to do first with your budget."], ["/services/repair", "Something broken right now?", "Get it fixed first, then keep it that way."], ["/services/google-visibility", "A good next step: Get found on Google", "Monthly work so more people nearby can find you."],]} />
    </Page>
  );
}
