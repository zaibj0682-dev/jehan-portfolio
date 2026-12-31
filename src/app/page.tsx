import type { Metadata } from "next";
import Link from "next/link";
import Film from "@/components/site/Film";
import Guide from "@/components/site/Guide";
import Make from "@/components/site/Make";
import Tale from "@/components/site/Tale";
import Figures from "@/components/site/Figures";
import Voices from "@/components/site/Voices";
import { Asks, Fiverr, Page, Piece, Portrait, Prices } from "@/components/site/ui";
import { audiences, faqs } from "@/lib/content";
import { project } from "@/lib/projects";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const shown = ["maxstone", "blissthaispa", "fashionablyfab", "elite-court-martial-defense"];

export default function Home() {
  return (
    <Page>
      <Film />
      <Tale />

      <section className="road-ready">
        <div className="wrap">
          <div>
            <h2 className="d2">Already have your website?</h2>
            <p className="t1 measure">Answer six short questions and get a six month plan to bring people in, answer them faster and win them back. It fits what you can spend.</p>
          </div>
          <Link href="/plan" className="btn">Make my plan</Link>
        </div>
      </section>

      <section className="band" id="guide">
        <div className="wrap">
          <h2 className="d2">What&apos;s stopping your website from bringing you work?</h2>
          <p className="t1 soft measure" style={{ marginTop: 22 }}>Pick the one that sounds like you. You&apos;ll get the fix, the price and a message ready to send.</p>
          <Guide />
          <div className="guide-who">
            <h3 className="t2">Or start with what you do</h3>
            <ul className="fields">
              {audiences.map((a) => <li key={a.slug}><Link href={`/for/${a.slug}`}><strong><span>{a.name}</span></strong><small>{a.who}</small></Link></li>)}
            </ul>
          </div>
        </div>
      </section>

      <Make />

      <section className="band" id="work">
        <div className="wrap">
          <h2 className="d2">Now meet the people who already did it.</h2>
          <div className="work-grid">
            {shown.map((slug) => <Piece key={slug} p={project(slug)} />)}
          </div>
          <p style={{ marginTop: 64 }}><Link href="/work" className="link t1">See all the work</Link></p>
        </div>
      </section>

      <section className="band on-panel" id="reviews">
        <div className="wrap">
          <h2 className="d2">What worries you?<br />Here&apos;s what clients say.</h2>
          <Voices />
          <div style={{ marginTop: "clamp(64px, 8vw, 128px)" }}><Figures /></div>
          <p className="row" style={{ marginTop: 40 }}><Link href="/reviews" className="link">Read all the reviews</Link><Link href="/case-study" className="link">Follow one client&apos;s story</Link></p>
        </div>
      </section>

      <Portrait title={<h2 className="d2">You message me.<br />I answer.</h2>}>
        <p className="t1" style={{ margin: "24px 0 16px" }}>No sales team and no ticket number. I read what you send, usually reply within the hour, and tell you honestly what your website needs and what it doesn&apos;t.</p>
        <p className="t1 soft">You don&apos;t need the right words or a finished plan. Send me a link and one sentence about what&apos;s bothering you.</p>
        <div className="row" style={{ marginTop: 32 }}><Fiverr>Tell me what&apos;s bothering you</Fiverr><Link href="/about" className="link">More about me</Link></div>
      </Portrait>

      <section className="band" id="pricing">
        <div className="wrap">
          <h2 className="d2">You know the price before we start.</h2>
          <Prices />
          <p className="row" style={{ marginTop: 40 }}><Link href="/pricing#together" className="link">Put your own package together</Link><Link href="/pricing" className="link">What it costs to build and to run</Link></p>
        </div>
      </section>

      <div className="on-panel"><Asks title="What people ask me first" items={faqs}><p style={{ marginTop: 24 }}><Link href="/answers" className="link">Read longer answers</Link></p></Asks></div>
    </Page>
  );
}
