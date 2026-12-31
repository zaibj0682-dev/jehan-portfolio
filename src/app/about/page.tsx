import Figures from "@/components/site/Figures";
import { BigQuote, Fiverr, Onward, Page, Portrait } from "@/components/site/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/about", "About", "Jehan Zaib designs, builds and looks after websites for small businesses. Fiverr Pro and Top Rated, with 3,300+ projects delivered.");

const promises: [string, string][] = [
  ["I'll explain it in normal words", "If I use a term you don't know, stop me. Understanding your own website shouldn't take a course."],
  ["I'll tell you when I'm not the right person", "Some jobs need a specialist, such as video editing or running your social media. I'd rather say so than learn on your budget."],
  ["It belongs to you", "Your domain, hosting and website are in your name, with your own login. You can leave whenever you like."],
  ["I won't rush your changes", "It's your name on it. If something bothers you, say so, and we'll work on it."],
];

export default function About() {
  return (
    <Page>
      <Portrait title={<h1 className="d1">Hi, I&apos;m Jehan.</h1>}>
        <p className="t1" style={{ margin: "28px 0 32px" }}>I make websites for people who are good at something else.</p>
        <Fiverr />
      </Portrait>
      <section className="band">
        <div className="wrap split">
          <h2 className="d2">How I got here</h2>
          <div className="t1" style={{ display: "grid", gap: 22 }}>
            <p>I taught myself in a university dorm room, learning to code between lectures and building for real clients in the evenings.</p>
            <p>In 2020 I joined Fiverr. More than 3,300 projects later, I&apos;m Top Rated and part of Fiverr Pro, and I have a team behind me.</p>
            <p>What I learned is that most people aren&apos;t looking for clever technology. They want someone who listens, replies and finishes the job. So that&apos;s how I work.</p>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: "clamp(64px, 8vw, 130px)" }}><Figures /></div>
      </section>
      <section className="band on-panel">
        <div className="wrap split">
          <h2 className="d2 stick">What you can hold me to</h2>
          <div className="lines">{promises.map(([t, b]) => <div key={t}><h3 className="d3">{t}</h3><p className="t1 soft">{b}</p></div>)}</div>
        </div>
      </section>
      <BigQuote id="koota" />
      <Onward to={[
        ["/work", "See the work", "Websites I've made, and the stories behind them."],
        ["/how-it-works", "How it works", "What happens from your first message to launch day."],
      ]} />
    </Page>
  );
}
