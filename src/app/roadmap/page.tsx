import Link from "next/link";
import { Fold, Opening, Page } from "@/components/site/ui";
import { RoadFirst, RoadLater, RoadNumbers, RoadStart, RoadWays } from "@/components/site/Road";
import { meta } from "@/lib/meta";
import { hiring, times } from "@/lib/roadmap";

export const metadata = meta("/roadmap", "New website checklist", "Your website is live. Five things to do first, and a free checklist for getting your first customers and growing from there.");

export default function Roadmap() {
  return (
    <Page title="What should you do next?" body="Answer six quick questions. You'll get a plan for six months that fits what you can spend." starter={<p className="road-go"><Link href="/plan" className="btn">Make my plan</Link></p>}>
      <Opening title="Your website is live. Do these five things first." lead="You can do them yourself. Tick them off as you go, and this page will remember on this device.">
        <RoadStart />
      </Opening>
      <section className="road-wrap"><div className="wrap"><RoadFirst /></div></section>
      <section className="band on-panel">
        <div className="wrap">
          <h2 className="d2">When those are done</h2>
          <p className="t1 soft measure road-under">Open the next one when you&apos;re ready. There&apos;s no rush.</p>
          <RoadLater />
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="d2">Good to know</h2>
          <Fold title="Ways to be found" id="ways"><RoadWays /></Fold>
          <Fold title="Three numbers to look at" id="numbers">
            <p className="t1 soft measure">Put in your own numbers for last month, or a guess. You&apos;ll see what to work on.</p>
            <RoadNumbers />
            <p className="small soft measure road-under">These are rough guides, not rules. Don&apos;t have the numbers yet? I can set up Google Analytics in your own account.</p>
          </Fold>
          <Fold title="What to ask before you pay anyone" id="hiring">
            <p className="t1 soft measure">Me included.</p>
            <div className="hire">
              {hiring.map(([ask, good, bad]) => (
                <div key={ask}>
                  <h3 className="t2">{ask}</h3>
                  <p><strong>Good sign</strong>{good}</p>
                  <p className="soft"><strong>Walk away</strong>{bad}</p>
                </div>
              ))}
            </div>
          </Fold>
          <Fold title="How long things take" id="times">
            <dl className="road-times">
              {times.map(([job, time]) => <div key={job}><dt className="t2">{job}</dt><dd className="soft">{time}</dd></div>)}
            </dl>
          </Fold>
        </div>
      </section>
    </Page>
  );
}
