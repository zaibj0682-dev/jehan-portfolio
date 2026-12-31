import Planner from "@/components/site/Planner";
import { Onward, Opening, Page } from "@/components/site/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/plan", "Plan what comes after your website", "Answer six short questions and get a six month plan for your business: marketing, automation and AI, matched to what you can spend each month.");

const next: [string, string][] = [
  ["You send me the plan", "It copies itself. Paste it to me on Fiverr."],
  ["I check it against your website", "I tell you what I'd change, what you can do yourself and the exact price."],
  ["We start with one job", "You see it working before you decide on the next one."],
];

// On a slow connection the questions show before they work. This remembers a tap made in between, and Planner applies it.
const early = `document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".plan-options button");if(!b||window.planReady)return;var all=[].slice.call(b.parentNode.children);all.forEach(function(x){x.setAttribute("aria-pressed",x===b)});window.planTap=all.indexOf(b)})`;

export default function PlanPage() {
  return (
    <Page title="Rather just ask?" body="Tell me what's going on in the business. I'll tell you what I'd do first." message="Hi Jehan. My website is [address] and it's finished. The thing I'd most like to fix now is [one sentence]. I could spend about [amount] a month. What would you do first?">
      <Opening title="Your website is finished. What comes first?" lead="You can't do everything at once, and you don't need to. Answer six short questions and get a six month plan for where you are now and what you can spend." />
      <section className="plan-wrap"><script dangerouslySetInnerHTML={{ __html: early }} /><div className="wrap"><Planner /></div></section>
      <section className="band on-panel">
        <div className="wrap split">
          <h2 className="d2 stick">What happens next</h2>
          <ol className="lines">{next.map(([t, b]) => <li key={t}><h3 className="d3">{t}</h3><p className="t1 soft">{b}</p></li>)}</ol>
        </div>
      </section>
      <Onward to={[
        ["/roadmap", "The full roadmap", "Every stage from first customer to $1 million, explained."],
        ["/case-study", "See one that grew", "A client's story, one small step at a time."],
      ]} />
    </Page>
  );
}
