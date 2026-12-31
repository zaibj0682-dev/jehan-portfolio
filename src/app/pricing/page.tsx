import Link from "next/link";
import Package from "@/components/site/Package";
import { Asks, Opening, Onward, Page, Prices } from "@/components/site/ui";
import { services } from "@/lib/content";
import { meta } from "@/lib/meta";

export const metadata = meta("/pricing", "Website prices", "One page from $250, business websites from $500, stores from $650, fixes from $50 and care from $100 a month. What changes the price and what it costs to run.");

const other = services.filter((s) => ["online-store", "google-visibility", "google-ads", "instagram-and-facebook-ads", "social-media", "email-and-leads", "booking-and-follow-up", "ai-agents", "web-app", "repair", "moves-and-email"].includes(s.slug));
const running: [string, string, string][] = [
  ["Your web address", "About $10 a year", "Paid to the company you register it with. It stays in your name."],
  ["Hosting", "About $10 a month", "Paid to the hosting company. This keeps your site online."],
  ["Paid tools", "Often nothing", "Some booking or store tools charge. I'll tell you before we start."],
  ["Care plan", "From $100 a month", "Optional. Updates, backups, checks and small edits done for you."],
  ["Small fixes", "From $50", "When you need something now and then."],
];
const changes: [string, string][] = [
  ["More pages", "Each page needs its own words, photos and layout."],
  ["Things that need connecting", "Booking, payments, member logins or email lists."],
  ["Products", "A shop with ten items is quicker than one with five hundred."],
  ["Moving old content", "Bringing across years of blog posts takes time."],
];

export default function Pricing() {
  return (
    <Page title="Want an exact price?" body="Tell me what you do and roughly what you need. I'll send you a figure, not a sales call.">
      <Opening title="What it costs" lead="One price, agreed before I start. If you ask for something extra later, I tell you what it costs before I do it." />
      <section style={{ paddingBottom: "clamp(80px, 10vw, 160px)" }}><div className="wrap" style={{ marginTop: "-40px" }}><Prices /><p className="t1 measure" style={{ marginTop: 40 }}>&ldquo;Most pay&rdquo; is what clients with websites that size paid me in 2026. You get your exact figure before you order.</p></div></section>
      <section className="band pack-band" id="together">
        <div className="wrap">
          <h2 className="d2">Start with everything<br />you need. Nothing you don&apos;t.</h2>
          <p className="t1 soft measure road-under">Choose what should be ready when your website goes live. You&apos;ll see what you get, why it matters and what it comes to.</p>
          <Package />
        </div>
      </section>
      <section className="band on-panel">
        <div className="wrap split">
          <h2 className="d2 stick">Everything else</h2>
          <div className="lines">
            {other.map((s) => (
              <div key={s.slug}>
                <div className="row" style={{ justifyContent: "space-between" }}><h3 className="t2"><Link href={`/services/${s.slug}`}>{s.name}</Link></h3><p className="d3">{s.price}</p></div>
                <p className="soft" style={{ marginTop: 6 }}>{s.teaser}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band on-night">
        <div className="wrap split">
          <div className="stick">
            <h2 className="d2">What it costs to run</h2>
            <p className="t1 soft measure" style={{ marginTop: 24 }}>Nobody should find this out after launch. These are typical figures. The exact ones depend on who you choose.</p>
          </div>
          <div className="lines">
            {running.map(([n, c, t]) => (
              <div key={n}>
                <div className="row" style={{ justifyContent: "space-between" }}><h3 className="t2">{n}</h3><p className="d3">{c}</p></div>
                <p className="soft" style={{ marginTop: 6 }}>{t}</p>
              </div>
            ))}
            <p><Link href="/care-plans" className="link">See care plans</Link></p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <h2 className="d2 stick">What makes it cost more</h2>
          <div className="lines">{changes.map(([t, b]) => <div key={t}><h3 className="d3">{t}</h3><p className="t1 soft">{b}</p></div>)}</div>
        </div>
      </section>
      <div className="on-panel">
        <Asks title="About paying" items={[
          ["How do I pay?", "Through Fiverr. You place an order there, and the price is agreed before it starts."],
          ["My budget is smaller than this. Should I still message?", "Yes. Tell me what you have. Sometimes a smaller first version makes sense, and if I can't help properly, I'll say so."],
          ["How many changes are included?", "As many as it takes to get what we agreed right. Anything new gets its own price, and I tell you before I do it."],
          ["Can we do it in stages?", "Yes. Bigger projects are split into clear parts, each with its own price, so you see progress before the next one starts."],
        ]} />
      </div>
      <Onward to={[
        ["/how-it-works", "How it works", "What happens from your first message to launch day."],
        ["/reviews", "What clients say", "In their own words, from Fiverr."],
      ]} />
    </Page>
  );
}
