import Link from "next/link";
import Package from "@/components/site/Package";
import { Asks, Fold, Opening, Monthly, Onward, Page, Prices } from "@/components/site/ui";
import { serviceGroups } from "@/lib/content";
import { meta } from "@/lib/meta";

export const metadata = meta("/pricing", "Prices", "What comes after your website and what it costs: business email from $50, Google Maps $80, monthly care from $100, and more ways to be found. New websites from $250.");

type Line = { name: string; href?: string; price: string; teaser: string };
const items = (id: string) => serviceGroups.find((g) => g.id === id)!.items;
const other: Line[] = [
  { name: "Large website", price: "From $900", teaser: "Nine to twelve pages, with your old content moved across. Most pay $900 to $1,800." },
  ...items("get-a-website").filter((s) => ["online-store", "web-app"].includes(s.slug)),
];
const Lines = ({ items }: { items: Line[] }) => (
  <div className="lines">
    {items.map((s) => (
      <div key={s.name}>
        <div className="row" style={{ justifyContent: "space-between" }}><h3 className="t2">{s.href ? <Link href={s.href}>{s.name}</Link> : s.name}</h3><p className="d3">{s.price}</p></div>
        <p className="soft" style={{ marginTop: 6 }}>{s.teaser}</p>
      </div>
    ))}
  </div>
);
const running: [string, string, string][] = [
  ["Your web address", "About $10 a year", "Paid to the company you register it with. It stays in your name."],
  ["Hosting", "About $10 a month", "Paid to the hosting company. This keeps your site online."],
  ["Paid tools", "Often nothing", "Some booking or store tools charge. I'll tell you before we start."],
];
const changes: [string, string][] = [
  ["More pages", "Each page needs its own words, photos and layout."],
  ["Things that need connecting", "Booking, payments, member logins or email lists."],
  ["Products", "A shop with ten items is quicker than one with five hundred."],
  ["Moving old content", "Bringing across years of blog posts takes time."],
];

export default function Pricing() {
  return (
    <Page title="Want an exact price?" body="Tell me what you do and what you'd like more of. I'll send you a figure, not a sales call.">
      <Opening title="What comes next, and what it costs" lead="Your website is finished, and you don't have to buy anything else from me. When you're ready for the next step, start small.">
        <Link href="/plan" className="btn">Make my plan</Link>
        <a href="#websites" className="link">I need another website</a>
      </Opening>
      <section className="band on-panel" id="monthly">
        <div className="wrap">
          <h2 className="d2">Start with these</h2>
          <p className="t1 soft measure" style={{ marginTop: 16 }}>Three small things to do once your website is live. Pick one. You don&apos;t need all three today.</p>
          <Monthly />
          <p className="t1 measure" style={{ marginTop: 40 }}><strong>Something not right on your new website?</strong> You have 14 days of support for small changes. After that, <Link href="/services/repair" className="in-link">repairs start at $50</Link>.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div className="stick"><h2 className="d2">When you want customers</h2><p className="t1 soft measure" style={{ marginTop: 16 }}>Choose one way to be found, not all of them.</p></div>
          <Lines items={items("get-customers")} />
        </div>
        <div className="wrap split" style={{ marginTop: "clamp(64px, 7vw, 112px)" }}>
          <div className="stick"><h2 className="d2">When you&apos;re short of time</h2><p className="t1 soft measure" style={{ marginTop: 16 }}>For when people are already getting in touch.</p></div>
          <Lines items={items("save-time")} />
        </div>
        <div className="wrap">
          <Fold title="Bills from other companies">
            <p className="soft measure fold-lead">You pay these to other companies, not to me. They&apos;re typical figures, and the exact ones depend on who you use.</p>
            <Lines items={running.map(([name, price, teaser]) => ({ name, price, teaser }))} />
          </Fold>
        </div>
      </section>
      <section className="band on-panel" id="websites">
        <div className="wrap">
          <h2 className="d2">Need another website?</h2>
          <Prices />
          <p className="soft measure" style={{ marginTop: 32 }}>&ldquo;Most pay&rdquo; is what clients with websites that size paid me in 2026. You get your exact figure before you order.</p>
          <Fold title="Bigger websites, stores and apps"><Lines items={other} /></Fold>
          <Fold title="Add extras and see the total" id="together">
            <p className="t1 soft measure">Choose what should be ready when your website goes live.</p>
            <Package />
          </Fold>
          <Fold title="What makes it cost more">
            <div className="lines">{changes.map(([t, b]) => <div key={t}><h3 className="t2">{t}</h3><p className="soft">{b}</p></div>)}</div>
          </Fold>
        </div>
      </section>
      <div>
        <Asks title="About paying" items={[
          ["What if I ask for something extra later?", "I tell you what it costs before I do it."],
          ["How do I pay?", "Through Fiverr. You place an order there, and the price is agreed before it starts."],
          ["My budget is smaller than this. Should I still message?", "Yes. Tell me what you have. Sometimes a smaller first version makes sense, and if I can't help properly, I'll say so."],
          ["How many changes are included?", "As many as it takes to get what we agreed right. Anything new gets its own price, and I tell you before I do it."],
          ["Can we do it in stages?", "Yes. Bigger projects are split into clear parts, each with its own price, so you see progress before the next one starts."],
        ]} />
      </div>
      <Onward to={[
        ["/how-it-works", "How it works", "What happens from your first message to your first report."],
        ["/reviews", "What clients say", "In their own words, from Fiverr."],
      ]} />
    </Page>
  );
}
