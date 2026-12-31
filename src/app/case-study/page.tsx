import Link from "next/link";
import { Onward, Page } from "@/components/site/ui";
import { story } from "@/lib/story";
import { meta } from "@/lib/meta";

// The client is never named here, and neither is their trade, town or figures. Keep it that way unless they agree in writing.
const title = "From a first website to a growth plan";
const about = "A true client story, told without the name: a first website, a clearer second version, then search, articles and adverts, one step at a time.";
export const metadata = meta("/case-study", title, about);

const contents = [["#start", "Where they started"], ...story.map((s) => [`#${s.id}`, s.name]), ["#plan", "What the monthly plan covers"], ["#not-yet", "What I won't claim yet"]];

export default function CaseStudy() {
  return (
    <Page title="Are you at one of these steps?" body="Tell me which one sounds like you. I'll say what I'd do first, and what can wait." message="Hi Jehan. I read the story about growing one step at a time. I run a [type of business] and my website is [address, or none yet]. I think I'm at the step where [what's happening now]. What would you do first?">
      <article>
        <header className="open art-open">
          <div className="wrap">
            <p className="small soft" style={{ margin: "0 0 14px" }}>A client story, shared without the name</p>
            <h1 className="d1">{title}</h1>
          </div>
        </header>
        <div className="art-short"><div className="wrap"><p className="small">In short</p><p className="d3">A small practice came to me with a new name and no website to match. Today it has a website that grows with its team, and one monthly plan for being found.</p></div></div>
        <div className="wrap art">
          <nav aria-label="In this story" className="art-nav">
            <p className="small soft">In this story</p>
            <ul>{contents.map(([href, name]) => <li key={href}><a href={href}>{name}</a></li>)}</ul>
          </nav>
          <div className="art-body">
            <h2 className="d3" id="start" style={{ marginTop: 0 }}>Where they started</h2>
            <p>They had a new business name, a brand guide and a domain. They were also worried about technical things going wrong, because an earlier host had lost some of their emails.</p>
            {story.map((s) => (
              <section key={s.id} className="story-step">
                <p className="small soft">{s.when}</p>
                <h2 className="d3" id={s.id}>{s.name}</h2>
                <p>{s.did}</p>
                <p><strong className="story-mark">What changed</strong> {s.result}</p>
              </section>
            ))}
            <h2 className="d3" id="plan">What the monthly plan covers</h2>
            <ul className="art-list">
              <li>Google Business Profile and local search</li>
              <li>Adverts, with a budget agreed first</li>
              <li>Articles published on a schedule</li>
              <li>New pages when someone joins the team</li>
              <li>Backups, updates and security checks</li>
              <li>A report that says what happened and what&apos;s next</li>
            </ul>
            <h2 className="d3" id="not-yet">What I won&apos;t claim yet</h2>
            <p>The adverts are still new. We can see people clicking through and using the appointment buttons, but a click isn&apos;t a booking. When we checked, some buttons weren&apos;t being counted, so we&apos;re correcting that before we judge the results.</p>
            <p className="art-note">I&apos;d rather tell you that than show you a big number I can&apos;t explain. <Link href="/roadmap#numbers">These are the three numbers I look at first.</Link></p>
          </div>
        </div>
      </article>
      <Onward to={[
        ["/roadmap", "Find your own step", "The road from first customer to $1 million, one stage at a time."],
        ["/services/google-visibility", "Being found on Google", "What I set up, and what it can and can't do."],
      ]} />
    </Page>
  );
}
