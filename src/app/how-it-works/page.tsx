import Link from "next/link";
import Icon from "@/components/site/Icon";
import { Asks, Fiverr, Opening, Onward, Page, Ticks } from "@/components/site/ui";
import { faqs, nextFaqs, nextSteps, steps, type Step } from "@/lib/content";
import type { IconName } from "@/lib/icons";
import { meta } from "@/lib/meta";

export const metadata = meta("/how-it-works", "How it works", "How monthly help works, from your first message to your first report, and what happens when you need a website made.");

const icons: Record<string, IconName> = { "Say hello": "chat", Choose: "compass", "Set up": "key", Check: "eye", Run: "loop", "Each month": "bars", "Agree the price": "tag", "First draft": "site", Changes: "pencil", Launch: "tap", Afterwards: "shield" };

const List = ({ items }: { items: Step[] }) => (
  <ol className="steps">
    {items.map((s) => (
      <li key={s.name}>
        <div className="step-name"><Icon name={icons[s.name]} /><p className="t2">{s.name}</p></div>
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
      <div className="on-panel"><Asks title="What people ask me first" items={nextFaqs} /></div>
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
        ["/roadmap", "New website checklist", "Five things to do first, then what to do as you grow."],
        ["/pricing", "What it costs", "Every price in one place, by the month or by the job."],
        ["/reviews", "What clients say", "In their own words, from Fiverr."],
      ]} />
    </Page>
  );
}
