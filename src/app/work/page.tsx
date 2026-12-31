import { Opening, Onward, Page } from "@/components/site/ui";
import WorkList from "@/components/site/WorkList";
import { meta } from "@/lib/meta";

export const metadata = meta("/work", "Websites I've made", "Websites for roofers, landscapers, dentists, spas, coaches, lawyers, accountants, nonprofits, property and online stores, designed and built by Jehan Zaib.");

export default function Work() {
  return (
    <Page>
      <Opening title="Websites I've made" lead="Roofers, dentists, spas, coaches, lawyers, nonprofits. Find the ones closest to yours. If you'd like to see one live, ask me and I'll send you the link." />
      <section style={{ paddingBottom: "clamp(80px, 10vw, 160px)" }}>
        <div className="wrap">
          <WorkList />
        </div>
      </section>
      <Onward to={[
        ["/pricing", "What one costs", "Prices for building it and for running it."],
        ["/#guide", "Help me choose", "Start with what's bothering you."],
      ]} />
    </Page>
  );
}
