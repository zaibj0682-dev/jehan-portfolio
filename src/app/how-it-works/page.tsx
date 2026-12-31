import Link from "next/link";
import { Asks, Fiverr, Opening, Onward, Page, Ticks } from "@/components/site/ui";
import { faqs, nextSteps, steps, type Step } from "@/lib/content";
import { meta } from "@/lib/meta";

export const metadata = meta("/how-it-works", "How it works", "How monthly help works, from your first message to your first report, and what happens when you need a website made.");

const List = ({ items }: { items: Step[] }) => (
  <ol className="steps">
    {items.map((s) => (
      <li key={s.name}>
        <p className="t2">{s.name}</p>
        <div><h3 className="d2">{s.title}</h3><p className="t1 soft measure" style={{ marginTop: 16 }}>{s.body}</p></div>
        <div><p className="small soft">What I need from you</p><p className="t2">{s.you}</p></div>
      </li>
    ))}
  </ol>
);

export default function HowItWorks() {
  return (
    <Page>
      <Opening title="Start small. Keep what works." lead="You know your business. I take care of the rest, one or two jobs at a time, and show you what changed."><Link href="/plan" className="btn">Make my plan</Link><a href="#website" className="link">I need a website first</a></Opening>
      <section style={{ paddingBottom: "clamp(80px, 10vw, 160px)" }}>
        <div className="wrap">
          <List items={nextSteps} />
        </div>
      </section>
      <section className="band on-night">
        <div className="wrap split">
          <div>
            <h2 className="d2">Useful to have, fine if you don&apos;t</h2>
            <p className="t1 soft measure" style={{ marginTop: 24 }}>Missing something? Start anyway. Most people do.</p>
          </div>
          <Ticks items={["The login for your Google Business Profile, if you have one", "Your past customers' email addresses, if they agreed to hear from you", "Photos and short clips from your phone", "The three jobs or products you'd most like to sell", "A rough idea of what one new customer is worth to you"]} />
        </div>
      </section>
      <section className="band" id="website">
        <div className="wrap">
          <h2 className="d1">Need a website first?</h2>
          <p className="t1 soft measure" style={{ margin: "24px 0 clamp(40px, 5vw, 80px)" }}>Then we begin here. The rest can wait until it&apos;s live.</p>
          <List items={steps} />
          <p className="row" style={{ marginTop: 40 }}><Fiverr>Tell me about your website</Fiverr><Link href="/pricing#websites" className="link">What a website costs</Link></p>
        </div>
      </section>
      <div className="on-panel"><Asks title="About getting a website" items={faqs} /></div>
      <Onward to={[
        ["/roadmap", "After your website is live", "The road from first customer to $1 million, one stage at a time."],
        ["/pricing", "What it costs", "Every price in one place, by the month or by the job."],
        ["/reviews", "What clients say", "In their own words, from Fiverr."],
      ]} />
    </Page>
  );
}
