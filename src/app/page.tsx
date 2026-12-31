import type { Metadata } from "next";
import Link from "next/link";
import Film from "@/components/site/Film";
import Guide from "@/components/site/Guide";
import Tale from "@/components/site/Tale";
import Figures from "@/components/site/Figures";
import Voices from "@/components/site/Voices";
import { Asks, Fiverr, Monthly, Page, Piece, Portrait } from "@/components/site/ui";
import { audiences, nextFaqs } from "@/lib/content";
import { project } from "@/lib/projects";
import { story } from "@/lib/story";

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
            <h2 className="d2">What should you do first?</h2>
            <p className="t1 measure">You don&apos;t have to do everything. Answer six short questions and see what comes first, what can wait and what you can do for free.</p>
          </div>
          <Link href="/plan" className="btn">Make my plan</Link>
        </div>
      </section>

      <section className="band" id="guide">
        <div className="wrap">
          <h2 className="d2">What&apos;s getting in your way?</h2>
          <p className="t1 soft measure" style={{ marginTop: 22 }}>Pick the one that sounds like you. You&apos;ll see what helps, what it costs and a message ready to send.</p>
          <Guide />
          <div className="guide-who">
            <h3 className="t2">Or start with what you do</h3>
            <ul className="fields">
              {audiences.map((a) => <li key={a.slug}><Link href={`/for/${a.slug}`}><strong><span>{a.name}</span></strong><small>{a.who}</small></Link></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="band on-night" id="after">
        <div className="wrap split">
          <div className="stick">
            <h2 className="d2">One client. One step at a time.</h2>
            <p className="t1 soft measure" style={{ marginTop: 24 }}>A small practice came for a website. This is what happened after it went live.</p>
            <p style={{ marginTop: 24 }}><Link href="/case-study" className="link">Read the whole story</Link></p>
          </div>
          <div className="lines">
            {story.slice(1).map((s) => <div key={s.id}><p className="small soft">{s.when}</p><h3 className="d3">{s.name}</h3><p className="t1 soft">{s.result}</p></div>)}
          </div>
        </div>
      </section>

      <section className="band" id="work">
        <div className="wrap">
          <h2 className="d2">Websites I&apos;ve made for people like you.</h2>
          <div className="work-grid">
            {shown.map((slug) => <Piece key={slug} p={project(slug)} />)}
          </div>
          <p style={{ marginTop: 64 }}><Link href="/work" className="link t1">See all the work</Link></p>
        </div>
      </section>

      <section className="band on-panel" id="reviews">
        <div className="wrap">
          <h2 className="d2">Thinking of staying on?<br />Here&apos;s what clients say.</h2>
          <Voices />
          <div style={{ marginTop: "clamp(64px, 8vw, 128px)" }}><Figures /></div>
          <p className="row" style={{ marginTop: 40 }}><Link href="/reviews" className="link">Read all the reviews</Link></p>
        </div>
      </section>

      <Portrait title={<h2 className="d2">You message me.<br />I answer.</h2>}>
        <p className="t1" style={{ margin: "24px 0 16px" }}>No sales team and no ticket number. I read what you send, usually reply within the hour, and tell you honestly what I&apos;d do next and what can wait.</p>
        <p className="t1 soft">You don&apos;t need the right words or a finished plan. Send me a link and one sentence about what&apos;s bothering you.</p>
        <div className="row" style={{ marginTop: 32 }}><Fiverr>Tell me what&apos;s bothering you</Fiverr><Link href="/about" className="link">More about me</Link></div>
      </Portrait>

      <section className="band" id="pricing">
        <div className="wrap">
          <h2 className="d2">You know the price before we start.</h2>
          <p className="t1 soft measure" style={{ marginTop: 22 }}>Good first steps for a new business. The bigger monthly work can wait until it&apos;s worth paying for.</p>
          <Monthly />
          <p className="row" style={{ marginTop: 40 }}><Link href="/plan" className="link">See what fits your budget</Link><Link href="/pricing" className="link">All prices, including websites</Link></p>
        </div>
      </section>

      <div className="on-panel"><Asks title="What people ask me first" items={nextFaqs}><p style={{ marginTop: 24 }}><Link href="/answers" className="link">Read longer answers</Link></p></Asks></div>
    </Page>
  );
}
