import Link from "next/link";
import { Onward, Page } from "@/components/site/ui";
import { meta } from "@/lib/meta";

// The client is never named here, and neither is their trade, town or figures. Keep it that way unless they agree in writing.
const title = "From a first website to a growth plan";
const about = "A true client story, told without the name: a first website, a clearer second version, then search, articles and adverts, one step at a time.";
export const metadata = meta("/case-study", title, about);

const steps: { when: string; name: string; id: string; did: string; result: string }[] = [
  { when: "Summer 2025", name: "Get the first website live", id: "first-website", did: "We began with a video call instead of a long form. The owner showed me what they had, picked one of the homepage ideas I made, and got help with hosting at the same time.", result: "The website was live in under two weeks." },
  { when: "A year later", name: "Say it more clearly", id: "clearer", did: "The business had moved on and the website hadn't. We kept the look people knew and changed the menu, the service pages, the team pages and the words.", result: "The updated website was finished ten days after the order. They then asked for a page for a new service." },
  { when: "The month after", name: "Prepare before paying for ads", id: "prepare", did: "They were keen to start advertising. I asked them to wait until the pages were clear, the search basics were done and visits could be counted.", result: "The owner told me people were already interacting more, before the new adverts had started." },
  { when: "Autumn 2026", name: "Give people an easy first step", id: "first-step", did: "Not everyone is ready to book. The homepage now offers three choices: ask for help, choose a person, or call. A free guide gives everyone else a reason to stay in touch, and new articles go out on a schedule.", result: "Visitors have somewhere to go next, whether they're ready or still thinking." },
  { when: "Late 2026", name: "Start the adverts, carefully", id: "adverts", did: "We agreed the budget, the towns and the services before the new adverts ran. Each service has its own advert and its own page. The owner gets a report in plain words, and we adjust from there.", result: "People searching nearby started clicking through in the first days." },
];
const contents = [["#start", "Where they started"], ...steps.map((s) => [`#${s.id}`, s.name]), ["#plan", "What the monthly plan covers"], ["#not-yet", "What I won't claim yet"]];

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
            {steps.map((s) => (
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
