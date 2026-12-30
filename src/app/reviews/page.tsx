import { Figures, Opening, Onward, Page } from "@/components/site/ui";
import { FIVERR, reviews } from "@/lib/content";
import { meta } from "@/lib/meta";

export const metadata = meta("/reviews", "Client reviews", "What clients say on Fiverr about working with Jehan Zaib: patience, speed, clear explanations and help after launch.");

const groups: [string, string[]][] = [
  ["For people who aren't technical", ["kathy", "unit", "bowser"]],
  ["For people who like it just right", ["vitalis", "alaric", "unipro", "ez"]],
  ["When it has to look professional", ["johnny", "jimetling", "clay"]],
  ["When something has gone wrong", ["jessica", "jfalcao"]],
  ["After the job is done", ["jenn", "keldan", "kutner", "koota"]],
];

export default function Reviews() {
  return (
    <Page>
      <Opening title="What people say when it's finished" lead="These are clients' own words from public Fiverr reviews, sorted by the worry you might have right now.">
        <a href={FIVERR} target="_blank" rel="noopener noreferrer" className="link">Read all of them on Fiverr</a>
      </Opening>
      <div className="wrap"><Figures /></div>
      <section className="band">
        <div className="wrap" style={{ display: "grid", gap: "clamp(72px, 9vw, 150px)" }}>
          {groups.map(([title, ids]) => (
            <div key={title}>
              <h2 className="d2" style={{ marginBottom: 32 }}>{title}</h2>
              <div className="quotes">
                {ids.map((id) => (
                  <figure key={id}>
                    <blockquote>{reviews[id].text}</blockquote>
                    <figcaption className="small soft">{reviews[id].by}, {reviews[id].from}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
          <p className="small soft">Excerpts from reviews left between October and December 2026.</p>
        </div>
      </section>
      <Onward to={[
        ["/work", "See the work", "Websites I've made, and the stories behind them."],
        ["/about", "Who you'll be talking to", "One person, from first message to launch."],
      ]} />
    </Page>
  );
}
