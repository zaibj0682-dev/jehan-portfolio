import Link from "next/link";
import { Opening, Onward, Page } from "@/components/site/ui";
import { Road, RoadAgents, RoadMaths, RoadNumbers, RoadStart, RoadStarter, RoadWays } from "@/components/site/Road";
import { meta } from "@/lib/meta";
import { hiring, times } from "@/lib/roadmap";

export const metadata = meta("/roadmap", "Your website is live. What's next?", "A plain roadmap for small business owners, from a new website to $1 million in sales: what to do at each stage, which marketing suits you, and what to check before you pay anyone.");

export default function Roadmap() {
  return (
    <Page title="Not sure where you are?" body="Tell me what's going on and I'll tell you what I'd do first, even if it's something you can do yourself." starter={<RoadStarter />}>
      <Opening title="Your website is live. Now what?" lead="A website on its own doesn't build a business. Here's the road from your first customer to $1 million in sales, one stage at a time. Do what you can yourself, and skip what you don't need yet.">
        <RoadStart />
      </Opening>
      <section className="road-wrap"><div className="wrap"><Road /></div></section>
      <section className="band on-panel" id="ways">
        <div className="wrap">
          <h2 className="d2">Six ways to be found.<br />You need two.</h2>
          <RoadWays />
        </div>
      </section>
      <section className="band" id="numbers">
        <div className="wrap">
          <h2 className="d2">Three numbers tell you<br />what to fix next.</h2>
          <p className="t1 measure road-under">Analytics can show you two hundred things. Start with these. Put in your own numbers for last month, or a guess.</p>
          <RoadNumbers />
          <p className="small soft measure road-under">These cut-offs are rough guides, not rules. Don&apos;t have the numbers yet? I set up Google Analytics and Search Console in your own account.</p>
        </div>
      </section>
      <section className="band on-night" id="agents">
        <div className="wrap">
          <h2 className="d2">When you can&apos;t answer,<br />an agent can.</h2>
          <p className="t1 soft measure road-under">An AI agent is an assistant with one job. Most businesses don&apos;t need one on day one. It helps once people are already contacting you and you&apos;re missing some of them.</p>
          <RoadAgents />
          <div className="agents-rule">
            <p className="t1"><strong>Three rules before you switch one on.</strong> It says it&apos;s an AI. It never invents a price or a promise. It always offers a person.</p>
            <Link href="/services/ai-agents" className="btn">How I set one up</Link>
          </div>
        </div>
      </section>
      <section className="road-ready">
        <div className="wrap">
          <div>
            <h2 className="d2">Already busy? Don&apos;t wait for stage five.</h2>
            <p className="t1 measure">If people already call and message you, analytics, AI answers and an agent can start together. Choose what you need and see what it comes to.</p>
          </div>
          <Link href="/pricing#together" className="btn">Put it together</Link>
        </div>
      </section>
      <section className="band" id="maths">
        <div className="wrap">
          <h2 className="d2">What a million is made of</h2>
          <p className="t1 measure road-under">Only three things: how many people buy, what they pay and how often they come back. Move them and see which one you&apos;d rather work on.</p>
          <RoadMaths />
          <p className="small soft measure road-under">This is a map, not a promise. The stages are rough markers, every business is different, and plenty of good ones are happy long before a million. For tax and legal questions, ask a local accountant or lawyer.</p>
        </div>
      </section>
      <section className="band on-panel" id="hiring">
        <div className="wrap">
          <h2 className="d2">Before you pay anyone.<br />Me included.</h2>
          <p className="t1 soft measure road-under">Six questions to ask a freelancer or an agency, and how to read the answer.</p>
          <div className="hire">
            {hiring.map(([ask, good, bad]) => (
              <div key={ask}>
                <h3 className="d3">{ask}</h3>
                <p><strong>Good sign</strong>{good}</p>
                <p className="soft"><strong>Walk away</strong>{bad}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <h2 className="d2 stick">How long things really take</h2>
          <dl className="road-times">
            {times.map(([job, time]) => <div key={job}><dt className="t2">{job}</dt><dd className="soft">{time}</dd></div>)}
          </dl>
        </div>
      </section>
      <Onward to={[
        ["/services", "All services", "What I can do at each stage, with prices."],
        ["/care-plans", "Monthly care", "Someone to look after the website while you grow."],
      ]} />
    </Page>
  );
}
