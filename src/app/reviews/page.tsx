import Figures from "@/components/site/Figures";
import Voices from "@/components/site/Voices";
import { Opening, Onward, Page } from "@/components/site/ui";
import { FIVERR, reviews } from "@/lib/content";
import { meta } from "@/lib/meta";

export const metadata = meta("/reviews", "Client reviews", "What clients say on Fiverr about working with Jehan Zaib: patience, speed, clear explanations and help after launch.");

export default function Reviews() {
  return (
    <Page>
      <Opening title="What worries you?" lead="Pick the closest one, and read what clients say about it. These are their own words, from public Fiverr reviews.">
        <a href={FIVERR} target="_blank" rel="noopener noreferrer" className="link">Read all of them on Fiverr</a>
      </Opening>
      <section className="on-panel" style={{ paddingBlock: "clamp(40px, 5vw, 88px)" }}>
        <div className="wrap"><Voices /></div>
      </section>
      <div className="wrap" style={{ paddingTop: "clamp(72px, 9vw, 150px)" }}><Figures /></div>
      <section className="band">
        <div className="wrap">
          <h2 className="d2" style={{ marginBottom: 40 }}>All on one page</h2>
          <div className="quotes">
            {Object.values(reviews).map((r) => (
              <figure key={r.by}>
                <blockquote>{r.text}</blockquote>
                <figcaption className="small soft">{r.by}, {r.from}</figcaption>
              </figure>
            ))}
          </div>
          <p className="small soft" style={{ marginTop: 40 }}>Excerpts from reviews left between October and December 2026.</p>
        </div>
      </section>
      <Onward to={[
        ["/case-study", "One client's story", "What happened after their website went live."],
        ["/about", "Who you'll be talking to", "One person, from the first message onwards."],
      ]} />
    </Page>
  );
}
