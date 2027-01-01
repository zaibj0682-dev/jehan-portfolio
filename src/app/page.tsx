import type { Metadata } from "next";
import Link from "next/link";
import Film from "@/components/site/Film";
import Figures from "@/components/site/Figures";
import Icon from "@/components/site/Icon";
import { BigQuote, Page } from "@/components/site/ui";
import type { IconName } from "@/lib/icons";
import { story } from "@/lib/story";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** What someone with a finished website may want next. Repairs come last: a new website shouldn't open with what might break. */
const choices: [href: string, name: string, body: string, price: string, icon: IconName][] = [
  ["/plan?goal=trust", "Look like a real business", "Your own business email, a Google Maps listing and matching social pages.", "From $50", "mail"],
  ["/plan", "Get customers", "Answer six quick questions and see what to do first.", "Fits what you can spend", "search"],
  ["/services/repair", "Fix or change something", "Something looks wrong, stopped working or needs updating.", "From $50", "tool"],
];
const storyIcons: IconName[] = ["site", "pencil", "bars", "tap", "horn"];

export default function Home() {
  return (
    <Page title="Not sure? Just ask me." body="Tell me what's bothering you. I'll tell you what I'd do first and what it would cost. If I made your website, I already know how it's set up.">
      <Film />

      <section className="band" id="choose">
        <div className="wrap">
          <h2 className="d2">What do you need next?</h2>
          <ul className="choices">
            {choices.map(([href, name, body, price, icon]) => (
              <li key={name}><Link href={href}><Icon name={icon} size={60} /><strong><span>{name}</span></strong><span className="t1 soft">{body}</span><span className="t2">{price}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band home-story" id="story">
        <div className="wrap">
          <h2 className="d2">What one client did after the website.</h2>
          <p className="t1 soft measure" style={{ marginTop: 20 }}>A true story, told without the name. One step at a time, each one when it made sense.</p>
          <ol className="path-steps">
            {story.map((s, i) => (
              <li key={s.id} data-on>
                <Icon name={storyIcons[i]} size={52} />
                <div><p className="small soft">{s.when}</p><h3 className="t2">{s.name}</h3><p>{s.result}</p></div>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: 32 }}><Link href="/case-study" className="link t1">Read the whole story</Link></p>
        </div>
      </section>

      <BigQuote id="kathy">
        <div style={{ marginTop: "clamp(48px, 6vw, 96px)" }}><Figures /></div>
        <p style={{ marginTop: 32 }}><Link href="/reviews" className="link t1">Read all the reviews</Link></p>
      </BigQuote>
    </Page>
  );
}
