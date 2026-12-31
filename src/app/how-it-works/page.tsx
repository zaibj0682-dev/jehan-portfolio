import { Fiverr, Opening, Onward, Page, Ticks } from "@/components/site/ui";
import { steps } from "@/lib/content";
import { meta } from "@/lib/meta";

export const metadata = meta("/how-it-works", "How it works", "What happens from your first message to launch day, what you need to send, and what happens afterwards.");

export default function HowItWorks() {
  return (
    <Page>
      <Opening title="From first message to finished website" lead="You bring what you know about your business. I take care of the technical side and tell you what's happening at every step."><Fiverr>Start with a message</Fiverr></Opening>
      <section style={{ paddingBottom: "clamp(80px, 10vw, 160px)" }}>
        <div className="wrap">
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.name}>
                <p className="t2">{s.name}</p>
                <div><h2 className="d2">{s.title}</h2><p className="t1 soft measure" style={{ marginTop: 16 }}>{s.body}</p></div>
                <div><p className="small soft">What I need from you</p><p className="t2">{s.you}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="band on-night">
        <div className="wrap split">
          <div>
            <h2 className="d2">Useful to have, fine if you don&apos;t</h2>
            <p className="t1 soft measure" style={{ marginTop: 24 }}>Missing something? Start anyway. Most people do.</p>
          </div>
          <Ticks items={["Your logo, in the largest size you have", "Photos of your work, your place or yourself", "A list of what you sell or do", "Two or three websites you like, from any business", "Who your domain is registered with"]} />
        </div>
      </section>
      <Onward to={[
        ["/roadmap", "After your website is live", "The road from first customer to $1 million, one stage at a time."],
        ["/pricing", "What it costs", "Prices for building it and for running it."],
        ["/reviews", "What clients say", "In their own words, from Fiverr."],
      ]} />
    </Page>
  );
}
