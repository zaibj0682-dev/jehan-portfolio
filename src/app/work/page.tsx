import { LiveExamples, Opening, Onward, Page } from "@/components/site/ui";
import Make from "@/components/site/Make";
import WorkList from "@/components/site/WorkList";
import { meta } from "@/lib/meta";

export const metadata = meta("/work", "Websites I've made", "Websites for roofers, landscapers, dentists, spas, coaches, lawyers, accountants, nonprofits, property and online stores, designed and built by Jehan Zaib.");

export default function Work() {
  return (
    <Page>
      <Opening title="Websites I've made" lead="Roofers, dentists, spas, coaches, lawyers, nonprofits. Find the ones closest to yours." />
      <section style={{ paddingBottom: "clamp(80px, 10vw, 160px)" }}>
        <div className="wrap">
          <LiveExamples />
          <WorkList />
        </div>
      </section>
      <Make />
      <Onward to={[
        ["/case-study", "One client's story", "From a first website to a growth plan, one step at a time."],
        ["/pricing#websites", "What one costs", "Four sizes, with what most people pay."],
        ["/plan", "Already have yours?", "Six questions, and a plan for what comes next."],
      ]} />
    </Page>
  );
}
